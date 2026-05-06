/** Think about the from = 'italics' problem that you faced and fix that
We removed a condition which would normally convert a italics symbol into a text
refer the other types to get a better understanding
**/
( function() {

	var reg_sinks = {
		// 'text': /[a-zA-Z]/i,
		'line_break': /(\n|\r\n|\r)/,
		'special': /[{}*$#\-_~!`()\\\[\]\.|"><]/,
		'spl_except_forw_slsh': /[*_~!`]|^www|^ht' + 'tps:|^ht' + 'tp:/,
		'space': /[ ]/,
		'number': /\d/
	};

	var curNumOfLeadingSpaces = 0;
	var lastNumOfLeadingSpaces = 0;

	var typeMap = {
		'b': 'bold',
		'i': 'italics',
		'u': 'underline',
		's': 'strike',
		'div': 'para',
		'table': 'table',
		'thead': 'thead',
		'tbody': 'tbody',
		'tr': 'tr',
		'td': 'td',
		'th': 'th',
		'img': 'image',
		'a': 'hyperlink',
		'ul': 'ul',
		'ol': 'ol',
		'li': 'li',
		'mark': 'mark',
		'code': 'code',
		'blockquote': 'blockquote',
		'h1': 'h1',
		'h2': 'h2',
		'h3': 'h3',
		'h4': 'h4',
		'h5': 'h5'
	};

	function flushBuf( buf ) {
		var ret = buf.flush();

		if( ret ) {
			return new token( ret, 'text' );	
		}
	}

	function token( value, type ) {
		var obj = {
			value: value,
			type: type
		};

		this.get = function( name ) {
			return obj[ name ] || '';
		}

		return this;
	}

	function buffer() {
		var buffer = [];

		this.push = function( char ) {
			buffer.push( char );
		}

		this.flush = function() {
			var temp = buffer;

			buffer = [];

			return temp.join( "" );
		}
	}

	function tokenList() {
		var tokens = [],
		pointer = 0;

		this.push = function( token ) {
			if( token ) {
				tokens.push( token );
			}
		}

		this.peek = function() {
			return tokens[ pointer ] || new token();
		}

		this.peekback = function() {
			return tokens[ pointer - 1 ] || new token();
		}

		this.peekbacktwice = function() {
			return tokens[ pointer - 2 ] || new token();
		}

		this.eat = function() {
			return tokens[ pointer++ ] || new token();
		}

		this.pointer = function( num ) {
			return !isNaN( num ) ? ( pointer = num ) : pointer;
		}

		this.moveback = function() {
			pointer--;
		}

		/* probably not this guy */		
		this.flush = function() {
			pointer = 0;
			tokens = [];
		}

		this.size = function() {
			return tokens.length;
		}

		this.getTokens = function() {	//for debugging
			return tokens;
		}
	}

	function stack() {
		var stack = [];

		this.push = function( val ) {
			stack.push( val );

			return val;
		}

		this.pop = function() {
			stack.pop();
		}

		this.callStackContains = function( val ) {
			return !!~stack.indexOf( val );
		}

		this.isEmpty = function() {
			return stack.length === 0;
		}
	}

	function isSpace( char ) {
		return reg_sinks.space.test( char );
	}

	function isLineBreak( char ) {
		return reg_sinks.line_break.test( char );
	}

	// function isText( char ) {
	// 	return reg_sinks.text.test( char );
	// }

	function isSpecial( char ) {
		return char.match( reg_sinks.special );
	}

	function lex( text ) {
		var i = 0, length = text.length,
		buf = new buffer(), char, ret, _special, 
		list = new tokenList();

		for( ; i < length; i++ ) {
			char = text.charAt( i );

			if( isLineBreak( char ) ) {
				list.push( flushBuf( buf ) );
				list.push( new token( char, 'line_break' ) );
			}
			else if( ( _special = isSpecial( char ) ) ) {
				list.push( flushBuf( buf ) );
				list.push( new token( char, 'special' + _special[ 0 ] ) );
			}
			else if( isSpace( char ) ) {
				list.push( flushBuf( buf ) );
				list.push( new token( char, 'space' ) );
			} 
			else {
				buf.push( char );
			}
		}

		list.push( flushBuf( buf ) );

		return list;
	}


	// Node can either be a text or a node
	function getText( node ) {
		var text;

		if( typeof node !== 'string' ) {
			text = $L._lyteHTMLToText( node );
		}
		else {
			text = node;
		}

		return text;
	}

	/* The buildConfig is used to create a closure variable(an interface) which can be used to access the individual properties */
	/* 
	For now we are returning all attributes in a config but there can be a case where one of the attributes is a tagname instead of an
	attribute 
	*/
	function buildConfig( totalConfiguration ) {
		var attributes = [ 
						'bold', 'italics', 'strike', 'underline', 'blockquote', 'mark',
						'para',  
						'hyperlink', 'image', 
						'header', 'h1', 'h2', 'h3', 'h4', 'h5',
						'ol', 'ul', 'li',
						'table', 'thead', 'tbody', 'tr', 'th', 'td', 'code', 'break' ],

		configs = {};

		totalConfiguration = totalConfiguration || {};

		attributes.forEach( function( item ) {
			configs[ item ] = new config( totalConfiguration[ item ] );
		} );

		return {
			getAllAttributes: function( configName ) {
				return configs[ configName ].getAllAttributes();
			},

			getAttribute: function( configName, attributeName ) {
				return configs[ configName ].getAttribute( attributeName ) || '';
			}
		};
	}

	function config( config ) {
		var configStore = config || {};

		this.getAttribute = function( name ) {
			return configStore[ name ];
		}

		this.getAllAttributes = function() {
			return configStore;
		}

		return this;
	}

	function _rDP( list, totalConfiguration ) {
		var cs = new stack(),
		userConfig = buildConfig( totalConfiguration ),
		isTableCell, onBeforeAppend = ( totalConfiguration || {} ).onBeforeAppend;

		function join( high, low ) {
			var obj = {};

			$L.extend( obj, low );
			$L.extend( obj, high );

			return obj;
		}

		function addAllAttributes( node, configName ) {
			var attributes, key,
			domObj = $L( node );

			if( !!~[ 'h1', 'h2', 'h3', 'h4', 'h5' ].indexOf( configName ) ) {
				attributes = join( userConfig.getAllAttributes( configName ), userConfig.getAllAttributes( 'header' ) );
			}
			else {
				attributes = userConfig.getAllAttributes( configName );
			}

			for( key in attributes ) {
				if( key !== 'ltPropPreventSecurityPrefix' && key !== 'styleAttributes' ){
					domObj.attr( key, attributes[ key ] );
				}
			}
		}

		function checkForSecurityPrefix( ) {
			var shouldPrevent = userConfig.getAttribute( 'hyperlink', 'ltPropPreventSecurityPrefix' );

			return shouldPrevent === true;
		}

		function checkForBreakTag( ) {
			var shouldAllow = userConfig.getAttribute( 'break', 'allowBrTags' );

			return shouldAllow == true;
		}

		function shouldAllowSpecialCodeBlocks() {
			return totalConfiguration && totalConfiguration.allowSpecialCodeBlocks === true;
		}

		function shouldAllowTextColoring() {
			return totalConfiguration && totalConfiguration.allowTextColoring === true;
		}

		var capture = function() {
			return list.pointer();
		}

		var backtrack = function( val ) {
			list.pointer( val );
		}

		var isEmpty = function( frag ) {
			if( typeof frag === 'boolean' ) {
				return true;
			}

			// Added a fix for IE where you have to trim the textContent or else its flags empty fragments as non empty
			return !frag.querySelector( '*' ) && !frag.textContent.trim();
		}

		var buildHeader = function() {
			var count = 0, header;

			count = findHeaders();

			if( count <= 5 
				&& (
					( !shouldConsiderWhiteSpace() && !isWhiteSpace() ) 
					|| ( shouldConsiderWhiteSpace() && isWhiteSpace( list.eat() ) )
				)
				&& hasTextualCharacter() 
			) {

				header = document.createElement( 'h' + count );
				addAllAttributes( header, 'h' + count );
				para( header );

				return header;
			}
		}

		var shouldConsiderWhiteSpace = function() {
			return !userConfig.getAttribute( 'header', 'ignoreWhiteSpaceJoiner' );
		}

		var hasTextualCharacter = function() {
			var mem = capture();

			while( !endOfLine() ) {
				if( !isWhiteSpace() ) {
					backtrack( mem );

					return true;
				}

				list.eat();
			}

			backtrack( mem );

			return false;
		} 

		var findHeaders = function() {
			var count = 0;

			while( list.peek().get( 'type' ) === 'special#' ) {
				count++;
				list.eat();
			}

			return count;
		}

		var buildQuote = function() {
			var quote;

			if( hasTextualCharacter() ) {
				quote = document.createElement( 'blockquote' );
				addAllAttributes( quote, 'blockquote' );
				para( quote );

				return quote;
			}
			
		}

		var isBlockquoteStart = function () {
			var mem = capture();

			consumeLeadingWhiteSpaces();

			if (list.peek().get('type') === 'special>') {
				backtrack(mem);
				return true;
			}

			backtrack(mem);
			return false;
		}

		var buildBlockquote = function () {
			var innerLines = [];

			// Collect all consecutive blockquote lines
			while (list.peek().get('type') !== '') {
				var mem = capture();

				consumeLeadingWhiteSpaces();

				if (list.peek().get('type') === 'special>') {
					list.eat(); // eat >

					// eat optional space after >
					if (isWhiteSpace()) {
						list.eat();
					}

					// Collect the rest of the line as text
					var lineText = '';
					while (!endOfLine()) {
						lineText += list.eat().get('value');
					}

					innerLines.push(lineText);

					// Eat the line_break
					if (list.peek().get('type') === 'line_break') {
						list.eat();
					}
				}
				else {
					backtrack(mem);
					break;
				}
			}

			if (innerLines.length === 0) {
				return false;
			}

			// Group lines by blank lines into paragraph groups
			var groups = [], currentGroup = [];

			for (var i = 0; i < innerLines.length; i++) {
				if (innerLines[i].trim() === '') {
					if (currentGroup.length > 0) {
						groups.push(currentGroup);
						currentGroup = [];
					}
				} else {
					currentGroup.push(innerLines[i]);
				}
			}
			if (currentGroup.length > 0) {
				groups.push(currentGroup);
			}

			var quote = document.createElement('blockquote');
			addAllAttributes(quote, 'blockquote');

			var trimTrailingSpaces = function (l) { return l.replace(/\s{2,}$/, ''); };

			var isListLine = function (line) {
				var trimmed = line.replace(/^\s+/, '');
				return !!trimmed.match(/^[-*+] /) || !!trimmed.match(/^\d+[\.\)] /);
			};

			// Split groups further at text→list and list→text boundaries
			var splitGroups = [];
			for (var g = 0; g < groups.length; g++) {
				var group = groups[g];
				var subGroup = [group[0]];
				var subIslist = isListLine(group[0]);

				for (var si = 1; si < group.length; si++) {
					var lineIsList = isListLine(group[si]);
					if (lineIsList !== subIslist) {
						splitGroups.push(subGroup);
						subGroup = [group[si]];
						subIslist = lineIsList;
					} else {
						subGroup.push(group[si]);
					}
				}
				splitGroups.push(subGroup);
			}

			for (var g = 0; g < splitGroups.length; g++) {
				var group = splitGroups[g];
				var firstLine = group[0].replace(/^\s+/, '');

				// Check if this group is a list
				if (firstLine.match(/^[-*+] /) || firstLine.match(/^\d+[\.\)] /)) {
					// var listText = group.map(function (l) { return l.replace(/\s{2,}$/, ''); }).join('\n');
					var listText = group.map(trimTrailingSpaces).join('\n');
					var listTokens = lex(listText);
					var listDom = _rDP(listTokens, totalConfiguration);
					listTokens.flush();

					while (listDom.firstChild) {
						var child = listDom.firstChild;
						// Skip empty wrapper divs
						if (child.nodeType === 1 && !child.textContent.trim() && !child.querySelector('*')) {
							listDom.removeChild(child);
							continue;
						}
						// Unwrap the <div> wrapper if it only contains a list
						if (child.childNodes.length === 1 && child.firstChild.nodeType === 1
							&& (child.firstChild.tagName === 'UL' || child.firstChild.tagName === 'OL')) {
							quote.appendChild(child.firstChild);
						} else {
							quote.appendChild(child);
						}
					}
				}
				else {
					// Text paragraph: parse each line inline and join with <br>
					var p = document.createElement('p');

					for (var l = 0; l < group.length; l++) {
						var line = group[l].replace(/\s{2,}$/, '');
						var lineTokens = lex(line);
						var lineDom = _rDP(lineTokens, totalConfiguration);
						lineTokens.flush();

						// Copy inline content from the parsed result
						if (lineDom.firstChild) {
							while (lineDom.firstChild.firstChild) {
								p.appendChild(lineDom.firstChild.firstChild);
							}
						}

						if (l < group.length - 1) {
							p.appendChild(document.createElement('br'));
						}
					}

					quote.appendChild(p);
				}
			}

			return quote;
		}

		var htmlBlockTags = ['details', 'div', 'pre', 'table', 'p', 'blockquote', 'section', 'article', 'aside', 'nav', 'header', 'footer', 'figure', 'figcaption', 'main', 'dl', 'dt', 'dd', 'fieldset', 'form', 'address'];

		var isHtmlBlockStart = function () {
			var mem = capture();

			consumeLeadingWhiteSpaces();

			if (list.peek().get('type') === 'special<') {
				list.eat(); // eat <

				var nextToken = list.peek();
				if (nextToken.get('type') === 'text') {
					var tagName = nextToken.get('value').toLowerCase();
					// Check if it starts with a known block tag name
					for (var i = 0; i < htmlBlockTags.length; i++) {
						if (tagName === htmlBlockTags[i] || tagName.indexOf(htmlBlockTags[i]) === 0) {
							backtrack(mem);
							return true;
						}
					}
				}
			}

			backtrack(mem);
			return false;
		}

		var buildHtmlBlock = function () {
			// Collect all tokens on first line to determine the opening tag
			consumeLeadingWhiteSpaces();
			list.eat(); // eat <

			var tagName = '';
			var firstToken = list.peek();
			if (firstToken.get('type') === 'text') {
				tagName = firstToken.get('value').toLowerCase();
			}

			// Collect the entire raw text of the HTML block until the matching closing tag
			// First, collect the rest of the opening tag line
			var rawLines = [];
			var currentLine = '<';

			while (!endOfLine()) {
				currentLine += list.eat().get('value');
			}
			rawLines.push(currentLine);

			// Eat line break
			if (list.peek().get('type') === 'line_break') {
				list.eat();
			}

			var closingTag = '</' + tagName + '>';
			var depth = 1;

			// Collect lines until we find the matching closing tag
			while (list.peek().get('type') !== '' && depth > 0) {
				currentLine = '';
				while (!endOfLine()) {
					currentLine += list.eat().get('value');
				}

				// Track nesting depth
				var openPattern = '<' + tagName;
				var closePattern = '</' + tagName + '>';
				var tempLine = currentLine.toLowerCase();
				var searchPos = 0;

				while (searchPos < tempLine.length) {
					var openIdx = tempLine.indexOf(openPattern, searchPos);
					var closeIdx = tempLine.indexOf(closePattern, searchPos);

					if (openIdx === -1 && closeIdx === -1) { break; }

					if (openIdx !== -1 && (closeIdx === -1 || openIdx < closeIdx)) {
						// Check it's a real open tag (followed by > or space or /)
						var charAfter = tempLine.charAt(openIdx + openPattern.length);
						if (charAfter === '>' || charAfter === ' ' || charAfter === '/' || charAfter === '') {
							depth++;
						}
						searchPos = openIdx + openPattern.length;
					} else {
						depth--;
						searchPos = closeIdx + closePattern.length;
						if (depth === 0) { break; }
					}
				}

				rawLines.push(currentLine);

				// Eat line break
				if (list.peek().get('type') === 'line_break') {
					list.eat();
				}
			}

			// Join raw lines
			var rawHtml = rawLines.join('\n');

			// Parse the HTML block
			// Extract the opening tag, inner content, and closing tag
			var openTagEnd = rawHtml.indexOf('>');
			if (openTagEnd === -1) {
				// Malformed, return as text
				var textDiv = document.createElement('div');
				textDiv.appendChild(document.createTextNode(rawHtml));
				return textDiv;
			}

			var openTag = rawHtml.substring(0, openTagEnd + 1);
			var closeTagStart = rawHtml.lastIndexOf(closingTag);
			var innerContent = '';

			if (closeTagStart !== -1) {
				innerContent = rawHtml.substring(openTagEnd + 1, closeTagStart);
			} else {
				innerContent = rawHtml.substring(openTagEnd + 1);
			}

			// Create the outer element
			var container = document.createElement(tagName);

			// Copy attributes from the opening tag
			var attrMatch = openTag.match(/\s+([a-zA-Z\-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'))?/g);
			if (attrMatch) {
				for (var a = 0; a < attrMatch.length; a++) {
					var attrParts = attrMatch[a].trim().match(/([a-zA-Z\-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'))?/);
					if (attrParts) {
						var attrName = attrParts[1];
						var attrVal = attrParts[2] !== undefined ? attrParts[2] : (attrParts[3] !== undefined ? attrParts[3] : '');
						container.setAttribute(attrName, attrVal);
					}
				}
			}

			// Process inner content
			innerContent = innerContent.replace(/^\n+/, '').replace(/\n+$/, '');

			if (innerContent) {
				// Check if inner content starts with a known HTML tag (like <summary>)
				var innerLines = innerContent.split('\n');
				var i = 0;

				while (i < innerLines.length) {
					var trimmedLine = innerLines[i].trim();

					// Check for inline HTML tags like <summary>
					var inlineTagMatch = trimmedLine.match(/^<([a-zA-Z]+)(\s[^>]*)?>(.*)$/);

					if (inlineTagMatch) {
						var innerTagName = inlineTagMatch[1].toLowerCase();
						var innerTagAttrs = inlineTagMatch[2] || '';
						var restOfLine = inlineTagMatch[3];

						// Find matching closing tag
						var innerCloseTag = '</' + innerTagName + '>';
						var innerCloseIdx = restOfLine.indexOf(innerCloseTag);
						var innerRawContent = '';

						if (innerCloseIdx !== -1) {
							// Same line close
							innerRawContent = restOfLine.substring(0, innerCloseIdx);
							i++;
						} else {
							// Multi-line inner tag
							innerRawContent = restOfLine;
							i++;
							while (i < innerLines.length) {
								var innerLine = innerLines[i];
								var closePos = innerLine.indexOf(innerCloseTag);
								if (closePos !== -1) {
									innerRawContent += '\n' + innerLine.substring(0, closePos);
									i++;
									break;
								}
								innerRawContent += '\n' + innerLine;
								i++;
							}
						}

						// Parse the inner content as markdown
						var innerElem = document.createElement(innerTagName);

						// Copy attributes
						if (innerTagAttrs.trim()) {
							var innerAttrMatch = innerTagAttrs.match(/\s*([a-zA-Z\-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'))?/g);
							if (innerAttrMatch) {
								for (var ia = 0; ia < innerAttrMatch.length; ia++) {
									var iaParts = innerAttrMatch[ia].trim().match(/([a-zA-Z\-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'))?/);
									if (iaParts && iaParts[1]) {
										innerElem.setAttribute(iaParts[1], iaParts[2] !== undefined ? iaParts[2] : (iaParts[3] !== undefined ? iaParts[3] : ''));
									}
								}
							}
						}

						if (innerRawContent.trim()) {
							// Check if inner content contains HTML tags
							if (innerRawContent.trim().match(/^<[a-zA-Z]/)) {
								innerElem.innerHTML = innerRawContent.trim();
							} else {
								var innerTokens = lex(innerRawContent.trim());
								var innerDom = _rDP(innerTokens, totalConfiguration);
								innerTokens.flush();

								while (innerDom.firstChild) {
									// Unwrap wrapper divs
									var child = innerDom.firstChild;
									if (child.nodeType === 1 && child.tagName === 'DIV' && child.childNodes.length > 0) {
										while (child.firstChild) {
											innerElem.appendChild(child.firstChild);
										}
										innerDom.removeChild(child);
									} else {
										innerElem.appendChild(child);
									}
								}
							}
						}

						container.appendChild(innerElem);
					}
					else if (trimmedLine === '') {
						// Skip empty lines
						i++;
					}
					else {
						// Collect remaining non-HTML lines as markdown content
						var mdLines = [];
						while (i < innerLines.length) {
							var checkLine = innerLines[i].trim();
							if (checkLine.match(/^<\/[a-zA-Z]+>$/)) {
								// Skip stray closing tags
								i++;
								continue;
							}
							mdLines.push(innerLines[i]);
							i++;
						}

						if (mdLines.length > 0) {
							var mdText = mdLines.join('\n');
							var mdTokens = lex(mdText);
							var mdDom = _rDP(mdTokens, totalConfiguration);
							mdTokens.flush();

							while (mdDom.firstChild) {
								var mdChild = mdDom.firstChild;
								// Unwrap div wrappers for lists
								if (mdChild.nodeType === 1 && mdChild.tagName === 'DIV') {
									if (mdChild.childNodes.length === 1 && mdChild.firstChild.nodeType === 1
										&& (mdChild.firstChild.tagName === 'UL' || mdChild.firstChild.tagName === 'OL')) {
										container.appendChild(mdChild.firstChild);
									} else if (mdChild.childNodes.length > 0) {
										while (mdChild.firstChild) {
											container.appendChild(mdChild.firstChild);
										}
										mdDom.removeChild(mdChild);
									} else {
										mdDom.removeChild(mdChild);
									}
								} else {
									container.appendChild(mdChild);
								}
							}
						}
					}
				}
			}

			return container;
		}

		var getType = function( tag ) {
			return typeMap[ tag ];
		}

		var getElementToAppend = function( element ) {
			var tag = element.tagName.toLowerCase(),
			type = getType( tag ), ret;

			if( onBeforeAppend ) {
				ret = onBeforeAppend.call( window, element, type );
			}

			return ret ? ret : element;
		}

		var appendElement = function( parent, child ) {
			if( !parent || !child ) {
				return ;
			}

			var nodeType = child.nodeType;

			if( nodeType === 1 ) {
				child = getElementToAppend( child );	
			}
			
			parent.appendChild( child );
		}

		var buildMarkdown = function() {
			var div = document.createElement( 'div' ), ret;

			while( list.peek().get( 'type' ) !== '' ) {
				ret = buildBasedOnFirstCharacter() || document.createDocumentFragment();

				appendElement( div, ret );

				// Eating the last line line_break in para
				if( !checkForBreakTag() ){
					if( list.peek().get( 'type' ) === 'line_break' ) {
						list.eat();
					}
				}
				else{
					var flag = false;
					while( list.peek().get( 'type' ) === 'line_break' ) {
						if( !flag ){
							flag = true;
						}
						else{
							appendElement( div, document.createElement( 'br' ) );
						}
						list.eat();
					}
				}

			}

			return div;
		}

		var buildBasedOnFirstCharacter = function() {
			var p = document.createElement( 'div' ), 
			children, mem, header, quote, table, ret, token;

			addAllAttributes( p, 'para' );
			mem = capture();

			if( isStartOfHeader() ) {
				mem = capture();
				ret = buildHeader();

				if( ret ) {
					appendElement( p, ret );
				}
				else {
					backtrack( mem );
					para( p );
				}
			}

			else if (isBlockquoteStart()) {
				ret = buildBlockquote();

				if (ret) {
					appendElement(p, ret);
				}
				else {
					backtrack(mem);
					para(p);
				}
			}

			else if( isQuoteStart() ) {
				token = list.eat();
				token_aft = list.peek();
				mem = capture();
				ret = getImage();

				if( ret ) {
					appendElement( p, ret );

					// Image should use para
					para( p );
				}
				else {
					backtrack( mem );
					ret = buildQuote();

					if( ret ) {
						// This guy doesn't need para
						appendElement( p, ret );
					}
					else {
						backtrack( mem );
						consumeCharacter( p, token, token_aft );
						para( p );
					}
				}
			}

			else if (isHorizontalRule()) {
				appendElement(p, buildHorizontalRule());
			}

			else if( isOrderedListStart() ) {
				// Need to fix this
				appendElement( p, buildOrderedList() );
				curNumOfLeadingSpaces = 0;
				lastNumOfLeadingSpaces = 0;
			}

			else if( isUnorderedListStart() ) {
				// Need to fix this
				appendElement( p, buildUnorderedList() );
				curNumOfLeadingSpaces = 0;
				lastNumOfLeadingSpaces = 0;
			}

			else if( isTableStart() ) {
				table = buildTable();

				if( table ) {
					appendElement( p, table );
					list.moveback();
				}
				else {
					backtrack( mem );
					para( p );
				}
			}
			else if (isHtmlBlockStart()) {
				ret = buildHtmlBlock();

				if (ret) {
					appendElement(p, ret);
				}
				else {
					backtrack(mem);
					para(p);
				}
			}
			else {
				backtrack( mem );
				para( p );
			}

			return p;

		}

		var isStartOfHeader = function() {
			var mem = capture();

			consumeLeadingWhiteSpaces();

			if( list.peek().get( 'type' ) === 'special#' ) {
				return true;
			}
			else {
				backtrack( mem );

				return false;
			}
		}

		var isQuoteStart = function() {
			var mem = capture();

			consumeLeadingWhiteSpaces();

			if( isImageStart() ) {
				return true;
			}
			else {
				backtrack( mem );

				return false;
			}
		}

		var consumeLeadingWhiteSpaces = function() {
			var num = 0;

			while( isWhiteSpace() ) {
				num++;
				list.eat();
			}
			return num;
		}

		var isHorizontalRule = function () {
			var mem = capture(), count = 0, ruleType;

			consumeLeadingWhiteSpaces();

			ruleType = list.peek().get('type');

			if (ruleType !== 'special-' && ruleType !== 'special*' && ruleType !== 'special_') {
				backtrack(mem);
				return false;
			}

			while (list.peek().get('type') === ruleType || isWhiteSpace()) {
				if (list.peek().get('type') === ruleType) {
					count++;
				}
				list.eat();
			}

			if (count >= 3 && endOfLine()) {
				return true;
			}

			backtrack(mem);
			return false;
		}

		var buildHorizontalRule = function () {
			while (!endOfLine()) { list.eat(); }
			return document.createElement('hr');
		}

		var isTableStart = function() {
			var mem = capture(), token,
			type;

			consumeLeadingWhiteSpaces();

			token = list.peek(),
			type = token.get( 'type' )

			if( type === 'special|' ) {
				return true;
			}
			else {
				backtrack( mem );

				return false;
			}
		}

		var buildTable = function() {
			var table = document.createElement( 'table' ),
			tableHeader = getTableHeader(),
				tableRow, alignments, tableBody;

			if( !tableHeader ) {
				return false;
			}

			alignments = consumeHeaderFooter(tableHeader.column_count);

			if (!alignments) {
				return false;
			}

			applyAlignments(tableHeader.header, alignments);
			appendElement( table, tableHeader.header );
			tableBody = buildTableBody(tableHeader.column_count, alignments);

			if (!tableBody) {
				return false;
			}

			appendElement(table, tableBody);
			addAllAttributes( table, 'table' );

			return table;
		}

		var applyAlignments = function (thead, alignments) {
			var row = thead.querySelector('tr');
			if (!row) { return; }
			var cells = row.children;
			for (var i = 0; i < cells.length; i++) {
				if (alignments[i]) {
					cells[i].setAttribute('style', 'text-align: ' + alignments[i] + ';');
				}
			}
		}

		var buildTableBody = function (column_count, alignments) {
			var tableRow, body = document.createElement( 'tbody' );

			while( isValidRow( buildLine() ) ) {
				tableRow = getTableRow(column_count, alignments);

				if( !tableRow ) {
					return false;
				}

				appendElement( body, tableRow );
			}

			if( body.children.length === 0 ) {
				return false;
			}

			addAllAttributes( body, 'tbody' );

			return body;
		}

		var buildLine = function() {
			var mem = capture(),
			res = '';

			while( !endOfLine() ) {
				res = res + list.eat().get( 'value' );
			}

			backtrack( mem );

			return res;
		}

		var isValidRow = function( res ) {
			return !!~res.indexOf( '|' )
		}

		var getTableRow = function (column_count, alignments) {
			var row = document.createElement( 'tr' ), cell,
			mem = capture(), currentColumnCount = 0;

			consumeLeadingWhiteSpaces();

			while( list.eat().get( 'type' ) === 'special|' ) {
				cell = buildCell();

				if( cell ) {
					if (alignments && alignments[currentColumnCount]) {
						cell.setAttribute('style', 'text-align: ' + alignments[currentColumnCount] + ';');
					}
					currentColumnCount++;
					appendElement( row, cell );
				}
			}

			if( currentColumnCount < column_count ) {
				addRemainingColumns(row, currentColumnCount, column_count, alignments);
			}

			if( currentColumnCount > column_count ) {
				return false;
			}

			addAllAttributes( row, 'tr' );

			return row;

		}

		var addRemainingColumns = function (row, cur, max, alignments) {
			var cell;

			for( var i = cur; i < max; i++ ) {
				cell = document.createElement( 'td' );
				if (alignments && alignments[i]) {
					cell.setAttribute('style', 'text-align: ' + alignments[i] + ';');
				}
				appendElement( row, cell );
				addAllAttributes( cell, 'td' );
			}
		}

		var buildCell = function() {
			var frag = document.createDocumentFragment(),
			cell = document.createElement( 'td' );

			isTableCell = true;
			para( frag );
			isTableCell = false;
			trimFragment( frag );

			if( isEmpty( frag ) ) {
				return false;
			}

			cell.appendChild( frag );
			addAllAttributes( cell, 'td' );

			return cell;
		}

		var trimFragment = function( frag ) {
			trimLeadingSpaces( frag );
			trimTrailingSpaces( frag );
		}

		var trimLeadingSpaces = function( frag ) {
			var firstNode = frag.childNodes[ 0 ], 
			value, rLeadingSpace = /^\s+/g;

			if( firstNode 
				&& firstNode.nodeType === 3 
			) {
				value = firstNode.nodeValue;
				value = value.replace( rLeadingSpace, '' );
				firstNode.nodeValue = value;
			}
		}

		var trimTrailingSpaces = function( frag ) {
			var length = frag.childNodes.length,
			lastNode = frag.childNodes[ length - 1 ],
			value, rTrailingSpace = /\s+$/g;

			if( lastNode 
				&& lastNode.nodeType === 3 
			) {
				value = lastNode.nodeValue;
				value = value.replace( rTrailingSpace, '' );
				lastNode.nodeValue = value;
			}
		}

		var consumeHeaderFooter = function( column_count ) {
			var columnCount = 0, type, alignments = [];

			consumeLeadingWhiteSpaces();

			// Expect initial |
			if (!endOfLine() && list.peek().get('type') === 'special|') {
				list.eat();
			} else {
				return false;
			}

			while( !endOfLine() ) {
				var hasLeadingColon = false, hasTrailingColon = false, dashCount = 0;

				// Skip spaces
				while (!endOfLine() && list.peek().get('type') === 'space') {
					list.eat();
				}

				if (endOfLine()) { break; }

				// Check for leading colon
				if (list.peek().get('type') === 'text' && list.peek().get('value') === ':') {
					hasLeadingColon = true;
					list.eat();
				}

				// Consume dashes
				while (!endOfLine() && list.peek().get('type') === 'special-') {
					dashCount++;
					list.eat();
				}

				if (dashCount === 0) {
					// No dashes found — might be trailing pipe only
					break;
				}

				// Check for trailing colon
				if (!endOfLine() && list.peek().get('type') === 'text' && list.peek().get('value') === ':') {
					hasTrailingColon = true;
					list.eat();
				}

				// Skip trailing spaces
				while (!endOfLine() && list.peek().get('type') === 'space') {
					list.eat();
				}

				// Determine alignment
				var align = '';
				if (hasLeadingColon && hasTrailingColon) {
					align = 'center';
				} else if (hasTrailingColon) {
					align = 'right';
				} else if (hasLeadingColon) {
					align = 'left';
				}

				alignments.push(align);
				columnCount++;

				// Expect | or end of line
				if (!endOfLine() && list.peek().get('type') === 'special|') {
					list.eat();
				} else if (!endOfLine()) {
					return false;
				}
			}

			consumeTrailingCharacters();

			if (columnCount === column_count) {
				return alignments;
			}

			return false;
		}

		var getTableHeader = function() {
			var header = document.createElement( 'thead' ),
			row = document.createElement( 'tr' ),
			column_count, head, hasNonTrailingCharacters;

			while( list.peek().get( 'type' ) === 'special|' ) {
				list.eat();
				head = buildHead();

				if( head ) {
					appendElement( row, head );
				}
			}

			column_count = row.children.length;

			if( column_count === 0 ) {
				return false;
			}
			
			appendElement( header, row );			
			hasNonTrailingCharacters = consumeTrailingCharacters();
			
			if( hasNonTrailingCharacters ) {
				return false;
			}

			addAllAttributes( header, 'thead' );
			addAllAttributes( row, 'tr' );

			return {
				column_count: column_count,
				header: header
			}
		}

		var buildHead = function() {
			var frag = document.createDocumentFragment(),
			headerCell = document.createElement( 'th' );

			isTableCell = true;
			para( frag );
			isTableCell = false;
			trimFragment( frag );

			if( isEmpty( frag ) ) {
				return false;
			}

			headerCell.appendChild( frag );
			addAllAttributes( headerCell, 'th' );

			return headerCell;
		}

		var endOfCell = function() {
			return list.peek().get( 'type' ) === 'special|' 
				|| list.peek().get( 'type' ) === 'line_break' 
				|| list.peek().get( 'type' ) === ''
		}

		var consumeTrailingCharacters = function() {
			while( !endOfLine() ) {
				if( !trailingCharacter() ) {
					return false;
				}

				list.eat();
			}

			list.eat();
		}

		var trailingCharacter = function() {
			return list.peek().get( 'type' ) === 'line_break' 
				|| list.peek().get( 'type' ) === '' 
				|| isWhiteSpace()
		}

		var endOfLine = function() {
			return list.peek().get( 'type' ) === 'line_break' || list.peek().get( 'type' ) === ''
		}

		var buildOrderedList = function( subLevel ) {
			var parent = document.createElement( 'ol' );
			var mem, type;

			do {
				if( subLevel && ( curNumOfLeadingSpaces - subLevel < 0 ) ){
					backtrack(mem);
					addAllAttributes( parent, 'ol' );
					return parent;
				}
				var subParent = $L(parent).find('li').eq(-1) ;

				if( ( curNumOfLeadingSpaces - lastNumOfLeadingSpaces > 1 ) && subParent.length > 0 ){
					appendElement( subParent[0], buildRespectiveList(  type ) );
				}
				else{
					appendElement( parent, buildListItem() );
					consumeTrailingCharacters();
				}

				mem = capture();

			}while( type = isStartOfList() );

			addAllAttributes( parent, 'ol' );

			return parent;
		}

		var buildUnorderedList = function( subLevel ) {
			var parent = document.createElement( 'ul' );
			var mem, type;
			do {
				if( subLevel && ( curNumOfLeadingSpaces - subLevel < 0 ) ){
					backtrack(mem);
					addAllAttributes( parent, 'ul' );
					return parent;
				}
				var subParent = $L(parent).find('li').eq(-1) ;

				if( ( curNumOfLeadingSpaces - lastNumOfLeadingSpaces > 1 ) && subParent.length > 0 ){
					appendElement( subParent[0], buildRespectiveList( type ) );
				}
				else{
					appendElement( parent, buildListItem() );
					consumeTrailingCharacters();
				}

				mem = capture();
			
			}while( type = isStartOfList() );

			addAllAttributes( parent, 'ul' );

			return parent;
		}

		var buildRespectiveList = function( type ) {

			if( type === 'ord' ){
				return buildOrderedList( curNumOfLeadingSpaces );
			}
			else if( type === 'unord' ){
				return buildUnorderedList( curNumOfLeadingSpaces );
			}
			else{
				return null;
			}
		}

		var buildListItem = function () {
			var item = document.createElement('li'),
				frag = document.createDocumentFragment(),
				memTask = capture(),
				isTaskItem = false,
				isChecked = false;

			// Detect task list syntax: [ ] or [x] / [X]
			if (list.peek().get('type') === 'special[') {
				list.eat(); // eat [
				var middle = list.peek();

				if (middle.get('type') === 'space') {
					list.eat(); // eat space
					if (list.peek().get('type') === 'special]') {
						list.eat(); // eat ]
						isTaskItem = true;
						isChecked = false;
					} else {
						backtrack(memTask);
					}
				} else if (middle.get('value').toLowerCase() === 'x') {
					list.eat(); // eat x
					if (list.peek().get('type') === 'special]') {
						list.eat(); // eat ]
						isTaskItem = true;
						isChecked = true;
					} else {
						backtrack(memTask);
					}
				} else {
					backtrack(memTask);
				}
			}

			// Consume optional space after ]
			if (isTaskItem && isWhiteSpace()) {
				list.eat();
			}

			para(frag);

			if (isTaskItem) {
				var checkbox = document.createElement('input');
				checkbox.type = 'checkbox';
				checkbox.disabled = true;
				if (isChecked) {
					checkbox.checked = true;
				}
				item.appendChild(checkbox);
				item.appendChild(document.createTextNode(' '));
				item.className = 'lyteTaskListItem';
			}

			item.appendChild(frag);

			return item;
		}

		var isStartOfList = function() {
			var mem = capture(), res;
			
			if( isOrderedListStart() ){
				res = 'ord';
			}
			else if( backtrack( mem ), isUnorderedListStart() ){
				res = 'unord';
			}
			else{
				res = false;
				backtrack( mem );
			}

			return res;
		}

		var isOrderedListStart = function() {
			var mem = capture(), 
			token, value, type, isValidStart;

			var tempCurNum = consumeLeadingWhiteSpaces();

			token = list.eat();
			value = token.get( 'value' );
			type = token.get( 'type' );

			if( type === 'text' && !isNaN( value ) ) {
				isValidStart = list.eat().get( 'type' ) === 'special.' && list.eat().get( 'type' ) === 'space';
			}

			if( !isValidStart ) {
				backtrack( mem );
			}
			else {
				lastNumOfLeadingSpaces = curNumOfLeadingSpaces;
				curNumOfLeadingSpaces = tempCurNum;
			}

			return isValidStart;
		}

		var isUnorderedListStart = function() {
			var mem = capture(), 
			token, value, type, isValidStart;

			var tempCurNum = consumeLeadingWhiteSpaces();

			token = list.eat();
			value = token.get( 'value' );
			type = token.get( 'type' );

			if( type === 'special*' || type === 'special-' ) {
				isValidStart = list.eat().get( 'type' ) === 'space';
			}

			if( !isValidStart ) {
				backtrack( mem );
			}
			else{
				lastNumOfLeadingSpaces = curNumOfLeadingSpaces;
				curNumOfLeadingSpaces = tempCurNum;
			}

			return isValidStart;
		}

		var getEmphasisOrConsumeCharacter = function() {
			var value = list.peek().get( 'value' ), 

			// It can have text because bold, italics, strike and underline call it as well
			type = list.peek().get( 'type' ), frag, ret, mem;

			switch( value ) {
				case '*':
					// Check for ** (double asterisk = strong)
					if (isDoubleAsterisk()) {
						if (cs.callStackContains('strong')) {
							return true;
						}
						else if ((mem = capture(), ret = strongEmphasis()) && !isEmpty(ret)) {
							return ret;
						}
						else {
							backtrack(mem);
						}
					}

					// Single * (bold)
					if (cs.callStackContains('bold')) {

						return true;
					}
					else if( !cs.callStackContains( 'bold' ) && ( mem = capture(), ret = bold() ) && !isEmpty( ret ) ) {
						return ret;
					}
					else {
						backtrack( mem );
						list.eat();
						ret = document.createTextNode( '*' );
						

						return ret;	
					}
					
				case '_': 
					mem = capture();

					if( isUnderLineStart() ) {
						backtrack( mem );

						if( cs.callStackContains( 'underline' ) ) {
							return true;
						}

						return buildUnderline();
					}
					else {
						backtrack( mem );

						if( cs.callStackContains( 'italics' ) ) {
							return true;
						}

						return buildItalics();
					}

				case '~':
					if( cs.callStackContains( 'strike' ) ) {

						return true;
					}
					else if( !cs.callStackContains( 'strike' ) && ( mem = capture(), ret = strike() ) && !isEmpty( ret ) ) {
						return ret;
					}
					else {
						backtrack( mem );
						list.eat();
						ret = document.createTextNode( '~' );
						

						return ret;	
					}

			}
		}

		var buildItalics = function() {
			var mem = capture(), ret;

			if( cs.callStackContains( 'italics' ) ) {

				return true;
			}
			else if( !cs.callStackContains( 'italics' ) && ( mem = capture(), ret = italics() ) && !isEmpty( ret ) ) {
				return ret;
			}
			else {
				backtrack( mem );
				list.eat();
				ret = document.createTextNode( '_' );
				

				return ret;	
			}
		}

		var buildUnderline = function() {
			var mem = capture(), ret;

			if( cs.callStackContains( 'underline' ) ) {

				return true;
			}
			else if( !cs.callStackContains( 'underline' ) && ( mem = capture(), ret = underline() ) && !isEmpty( ret ) ) {
				return ret;
			}
			else {
				backtrack( mem );
				list.eat();
				ret = document.createTextNode( '_' );
				

				return ret;	
			}
		}

		var isUnderLineStart = function() {
			var first = list.eat(),
			second = list.eat();

			return first.get( 'type' ) === 'special_' && second.get( 'type' ) === 'special_';
		}

		var italics = function() {
			var mem, frag, start, container;

			list.eat();
			mem = capture();
			cs.push( 'italics' );

			if( !isWhiteSpace()
				&& para( frag = document.createDocumentFragment() )
				&& !isWhiteSpace( list.peekback() )
				&& list.eat().get( 'type' ) === 'special_' 
			) {
				container = document.createDocumentFragment();
				container.appendChild( frag );
				cs.pop();

				return createItalics( container );
			}

			cs.pop();

			return false;

		}

		var underline = function() {
			var mem, frag, container;

			list.eat();
			list.eat();
			mem = capture();
			cs.push( 'underline' );

			if( !isWhiteSpace()
				&& para( frag = document.createDocumentFragment() )
				&& !isWhiteSpace( list.peekback() )
				&& list.eat().get( 'type' ) === 'special_'
				&& list.eat().get( 'type' ) === 'special_'
			) {
				container = document.createDocumentFragment();
				container.appendChild( frag );
				cs.pop();

				return createUnderline( container );
			}

			cs.pop();

			return false;
		}

		var isDoubleAsterisk = function () {
			var mem = capture();
			var first = list.eat();
			var second = list.peek();
			backtrack(mem);
			return first.get('type') === 'special*' && second.get('type') === 'special*';
		}

		var strongEmphasis = function () {
			var mem, frag, container;

			list.eat(); // eat first *
			list.eat(); // eat second *
			mem = capture();
			cs.push('strong');

			if (!isWhiteSpace()
				&& para(frag = document.createDocumentFragment())
				&& !isWhiteSpace(list.peekback())
				&& list.eat().get('type') === 'special*'
				&& list.eat().get('type') === 'special*'
			) {
				container = document.createDocumentFragment();
				container.appendChild(frag);
				cs.pop();

				return createStrong(container);
			}

			cs.pop();

			return false;
		}

		var bold = function() {
			var mem, frag, end, container;

			list.eat();
			mem = capture();
			cs.push( 'bold' );
			
			if( !isWhiteSpace()
				&& para( frag = document.createDocumentFragment() )
				&& !isWhiteSpace( list.peekback() )
				&& list.eat().get( 'type' ) === 'special*' 
			) {
				container = document.createDocumentFragment();
				container.appendChild( frag );
				cs.pop();

				return createBold( container );
			}

			cs.pop();

			return false;

		}

		var strike = function() {
			var mem, frag, end, container;

			list.eat();
			mem = capture();
			cs.push( 'strike' );
			
			if( !isWhiteSpace()
				&& para( frag = document.createDocumentFragment() )
				&& !isWhiteSpace( list.peekback() )
				&& list.eat().get( 'type' ) === 'special~' 
			) {
				container = document.createDocumentFragment();
				container.appendChild( frag );
				cs.pop();

				return createStrike( container );
			}

			cs.pop();

			return false;
		}


		var para = function( parent ) {
			var token = list.peek(), 
			ret, mem, char, code,
			type = token.get( 'type' );

			if( isURL() ) {
				mem = capture();
				ret = getURL();
				appendElement( parent, ret );
				processNextCharacter( parent );

				return ret;

			}

			// Found a possible text color syntax
			else if( isTextColorStart() ) {
				token = list.eat();
				token_aft = list.peek();
				mem = capture();
				ret = getTextColor();

				if( ret ) {
					appendElement( parent, ret );
					processNextCharacter( parent );

					return ret;
				}
				else {
					backtrack( mem );
					consumeCharacter( parent, token, token_aft );
					processNextCharacter( parent );

					return token.get( 'value' );
				}
			}

			// Found textual character
			if( isTextualCharacter() || isWhiteSpace() ) {
				ret = consumeText( parent );
				processNextCharacter( parent );

				return ret;
			}

			// Found a possible image
			else if( isImageStart() ) {
				token = list.eat();
				token_aft = list.peek();
				mem = capture();
				ret = getImage();

				if( ret ) {
					appendElement( parent, ret );
					processNextCharacter( parent );

					return ret;
				}
				else {
					backtrack( mem );			
					consumeCharacter( parent, token, token_aft );
					processNextCharacter( parent );

					return token.get( 'value' );
				}
			}
			
			// Found a possible emphasis token
			else if ( isEmphasis() ) {
				ret = getEmphasisOrConsumeCharacter();
				
				if( ret ) {
					if( typeof ret === 'object' ) {
						appendElement( parent, ret );
						processNextCharacter( parent );
					}
					
					return parent;
				}
			}

			// Found highlight character
			else if( isHighlight() ) {
				token = list.eat();
				token_aft = list.peek();
				mem = capture();
				ret = isCodeBlock(2) ? getCodeBlock(2) : getHighlight();

				if( ret ) {
					appendElement( parent, ret );
					processNextCharacter( parent );

					return ret;
				}
				else {
					backtrack( mem );
					consumeCharacter( parent, token, token_aft );
					processNextCharacter( parent );

					return token.get( 'value' );
				}
			}

			// Found a link
			else if( isLink() ) {
				token = list.eat();
				token_aft = list.peek();
				mem = capture();
				ret = getLink();

				if( ret ) {
					appendElement( parent, ret );
					processNextCharacter( parent );

					return ret;
				}
				else {
					backtrack( mem );
					consumeCharacter( parent, token, token_aft );
					processNextCharacter( parent );

					return token.get( 'value' );
				}
			}

			// Found a line_break. End it.
			else if( delimiter() ) {
				return false;
			}
			
			
			// Found a weirdo. Consume weirdo as text.
			else if( !hasEnded( list ) ) {
				token = list.eat();
				token_aft = list.peek();
				mem = capture();
				consumeCharacter( parent, token, token_aft );
				processNextCharacter( parent );

				return token.get( 'value' );

			}

			if( hasEnded( list ) ) {
				return parent;
			}
		}

		var isURL = function() {
			var mem = capture(),
			token_bef = list.peekback(),
			token = list.eat(),
			value = token.get( 'value' ),
			type = token.get( 'type' ),
			nextToken = list.peek();

			backtrack( mem );

			return type === 'text' 
				&& ( 
					value.startsWith( 'htt' + 'ps://' ) 
					|| value.startsWith( 'htt' + 'p://' )
					|| ( 
						value.startsWith( 'www' ) 
						&& nextToken.get( 'type' ) === 'special.' 
					) 
				) && token_bef.get( 'value' ) !== '\\' ;
		}

		var getURL = function() {
			var href, text, a, textNode;

			href = text = consumeURL();

			a = document.createElement( 'a' );
			href = href.trim();

			var shouldPreventCheck = checkForSecurityPrefix();

			if( !shouldPreventCheck && !href.startsWith( 'htt' + 'ps://' ) && !href.startsWith( 'htt' + 'p://' ) ) {
				href = 'htt' + 'ps://' + href;
			}

			a.href = href
			a.setAttribute( 'target', '_blank' );
			a.setAttribute( 'rel', 'noopener noreferrer' );

			textNode = document.createTextNode( text );
			a.appendChild( textNode );

			addAllAttributes( a, 'hyperlink' );

			return a;

		}

		var consumeURL = function() {
			var str = '';
			
			while( !isWhiteSpace() && !delimiter() ) {
				str += list.eat().get( 'value' );
			}

			return str;	
		}

		var getLink = function() {
			var ret, allowSpace = true, text, textNode,
			href, a, title;

			if( !cs.callStackContains( 'link' ) ) {		
				text = getInnerText();

				if( list.eat().get( 'type' ) !== 'special]' ) {
					return false;
				}

				if( list.eat().get( 'type' ) !== 'special(' ) {
					return false;
				}

				href = consumeAsTextForLink();

				if( ( href || "" ).trim().length === 0 ) {
					return false;
				}

				if( list.peek().get( 'type' ) === 'special"' ) {
					list.eat();
					title = consumeTextAsTitle();

					if( list.eat().get( 'type' ) !== 'special"' ) {
						return false;
					}
				}

				if( list.eat().get( 'type' ) !== 'special)' ) {
					return false;
				}

				a = document.createElement( 'a' );
				a.href = checkAndPrefixWithHttp( href.trim() );
				a.setAttribute( 'target', '_blank' );
				a.setAttribute( 'rel', 'noopener noreferrer' )

				if( text.trim().length === 0 ) {
					text = href.trim();
				}

				textNode = document.createTextNode( text );
				a.appendChild( textNode );

				if( title ) {
					a.setAttribute( 'title', title );
				} 

				addAllAttributes( a, 'hyperlink' );

				return a;
			}

			return false;
		}

		var checkAndPrefixWithHttp = function( href ) {

			var shouldPreventCheck = checkForSecurityPrefix();

			if( shouldPreventCheck || href.startsWith( 'ht' + 'tp' ) || href.startsWith( 'ht' + 'tps' ) ) {
				return href;
			}

			return 'htt' + 'ps://' + href;
		}

		var consumeCharacter = function( parent, token, token_aft ) {
			var value = token.get( 'value' ),
			value_aft = token_aft.get( 'value' );
			
			// if( ( value !== '\\' || value_bef === '\\' ) ){}
			
			if( value != '\\' || ( !value_aft.match(reg_sinks.spl_except_forw_slsh) ) ){
				var textNode = document.createTextNode( value );
				parent.appendChild( textNode );
			}

		}


		var isLink = function() {
			var token = list.peek();
			var token_bef = list.peekback();

			return token.get( 'type' ) === 'special[' && token_bef.get( 'type' ) !== 'special!'; //&& token_bef.get( 'type' ) !== 'special\\';
		}

		var getImage = function() {
			var text, img, alt = '';

			// I don't think this is needed
			if( alreadProcessingLink() ) {
				return false;
			}

			if( list.eat().get( 'type' ) === 'special[' ) {
				alt = consumeAsTextForAlt();

				if( list.eat().get( 'type' ) !== 'special]' ) {
					return false;
				}

				if( list.eat().get( 'type' ) !== 'special(' ) {
					return false;
				}

				text = consumeAsTextForSrc();

				if( list.peek().get( 'type' ) === 'special)' ) {
					list.eat();
				}
				else {
					return false;
				}

				if( ( text || "" ).trim().length === 0 ) {
					return false;
				}

				img = document.createElement( 'img' );
				img.alt = alt;
				img.src = text;
				addAllAttributes( img, 'image' );

				return img;
			}
			else {
				return false;
			}
		}

		var getHighlight = function() {
			var el, ret, tag;

			if( cs.isEmpty() ) {
				ret = consumeAsTextForHighlight() || "";

				if( ret.trim().length !== 0 && isHighlight() ) {
					list.eat();
					tag = (totalConfiguration && totalConfiguration.type === 'html') ? 'code' : 'mark';
					el = document.createElement(tag);
					el.appendChild(document.createTextNode(ret));
					addAllAttributes(el, 'mark');

					return el;
				}
			}
			
			return false;
		}

		var getCodeBlock = function(itr) {
			var code, ret, styleAttributes = userConfig.getAllAttributes( 'code' ).styleAttributes || {};

			for(var i=0;i<itr;i++){
				list.eat();
			}

			if( cs.isEmpty() ) {
				ret = consumeAsTextForCodeBlock() || "";

				if( ret.trim().length !== 0 && isCodeBlock(3) ) { 
					for(var i=0;i<3;i++){
						list.eat();
					}
					code = document.createElement( 'code' );
					var shouldRenderSpecial = shouldAllowSpecialCodeBlocks();
					var specialCodeObject = shouldRenderSpecial ? parseSpecialCodeBlock( ret ) : null;
					var specialCodeNode = specialCodeObject ? getSpecialCodeNode( specialCodeObject.language, specialCodeObject.code ) : null;

					if( specialCodeNode ) {
						code.appendChild( specialCodeNode );
					}
					else {
						var div = document.createElement( 'div' );
						div.style.whiteSpace = styleAttributes.whitespace || 'pre';
						div.textContent = ret;
						code.appendChild( div );
					}
					addAllAttributes( code, 'code' );

					return code;
				}
			}
			
			return false;
		}

		var parseSpecialCodeBlock = function( rawCodeBlockText ) {
			var str, match, language, code;

			if( typeof rawCodeBlockText !== 'string' ) {
				return false;
			}

			/* Backward compatibility: current codeblock parser may leave one opening backtick in the buffer. */
			str = rawCodeBlockText.replace( /^\s*`/, '' ).replace( /^\r?\n/, '' );
			match = str.match( /^([^\n\r]+)\r?\n([\s\S]*)$/ );

			if( !match ) {
				return false;
			}

			language = ( match[ 1 ] || '' ).trim().toLowerCase();
			code = match[ 2 ] || '';

			if( !language || !code.length ) {
				return false;
			}

			return {
				language: language,
				code: code
			};
		}

		var getSpecialCodeNode = function( type, code ) {
			var builder, result, snippet, wrapper, fragment;

			if( !$L || !$L.snippets || typeof $L.snippets.getBuilder !== 'function' ) {
				return false;
			}

			try {
				builder = $L.snippets.getBuilder( type, code );

				if( !builder || typeof builder.build !== 'function' ) {
					return false;
				}

				result = builder.build();
				snippet = result && ( result.snippets || result.snippet );

				if( !snippet ) {
					return false;
				}
				
				wrapper = document.createElement( 'div' );
				wrapper.className = 'lyteMarkdownCodeSnippet';

				if( typeof snippet === 'string' ) {
					fragment = document.createElement( 'div' );
					fragment.innerHTML = snippet;

					while( fragment.firstChild ) {
						wrapper.appendChild( fragment.firstChild );
					}
				}
				else if( snippet && snippet.nodeType ) {
					wrapper.appendChild( snippet );
				}
				else {
					return false;
				}

				return wrapper;
			}
			catch( e ) {
				return false;
			}
		}

		var isHighlight = function() {
			var token_bef = list.peekback();
			var token = list.peek();
			
			return token.get( 'type' ) === 'special`' && token_bef.get( 'value' ) !== '\\';
		}

		var isCodeBlock = function(itr) {
			var mem = capture();
			var token_bef = list.peekback();
			var token = list.peek();

			if(  token_bef.get( 'value' ) === '\\' ){
				return false
			}

			for(var i=0;i<itr;i++){
				if(list.eat().get('type') !== 'special`'){
					backtrack(mem);
					return false;
				}
			}

			backtrack(mem);
			return token.get( 'type' ) === 'special`' && token_bef.get( 'value' ) !== '\\';
		}

		var alreadProcessingLink = function() {
			return cs.callStackContains( 'link' );
		}

		var processNextCharacter = function( parent ) {
			var mem = capture();

			if( !para( parent ) ) {
				backtrack( mem );
			}
		}

		var isImageStart = function() {
			var token = list.peek();
			var token_bef = list.peekback();

			return token.get( 'type' ) === 'special!' && token_bef.get('type') !== 'special\\';
		}

		var consumeText = function( parent ) {
			var ret = text();

			parent.appendChild( document.createTextNode( ret ) );

			return ret;
		}

		var isEmphasis = function() {
			var token_bef = list.peekback(),
			token_tbef = list.peekbacktwice(),
			value_bef = token_bef.get( 'value' );

			var token = list.peek(),
			type = token.get( 'type' );

			var bool = true;

			if( token_bef.get( 'type' )  === 'special_' ){
				bool = token_tbef.get( 'value' ) !== '\\';
			}

			return (type === 'special*' || type === 'special_' || type === 'special~') && value_bef !== '\\' && bool;
		}

		var consumeAsTextForLink = function() {
			var str = '';

			while( list.peek().get( 'type' ) !== 'special)'
				&& list.peek().get( 'type' ) !== 'special"'
				&& !delimiter()
			) {
				
				str += list.eat().get( 'value' );
			}

			return str;
		}

		var consumeTextAsTitle = function() {
			var str = '';

			while( list.peek().get( 'type' ) !== 'special"'
				&& !delimiter()
			) {
				
				str += list.eat().get( 'value' );
			}

			return str;
		}

		var consumeAsTextForSrc = function() {
			var str = '';

			while( list.peek().get( 'type' ) !== 'special)'
				&& !delimiter()
			) {
				
				str += list.eat().get( 'value' );
			}

			return str;
		}

		var consumeAsTextForAlt = function() {
			var str = '';

			while( list.peek().get( 'type' ) !== 'special]'
				&& !delimiter()
			) {
				
				str += list.eat().get( 'value' );
			}

			return str;
		}

		var consumeAsTextForHighlight = function() {
			var str = '';

			while( list.peek().get( 'type' ) !== 'special`'
				&& !delimiter()
			) {
				
				str += list.eat().get( 'value' );
			}

			return str;
		}

		var consumeAsTextForCodeBlock = function() {
			var str = '';

			while( !isCodeBlock(3) 
				&& (!delimiter() || list.size() - capture() > 1 )
			) {
				
				str += list.eat().get( 'value' );
			}

			return str;
		}

		var isTextColorStart = function() {
			var token = list.peek(),
			token_bef = list.peekback();

			if( !shouldAllowTextColoring() ) {
				return false;
			}

			return token.get( 'type' ) === 'special$' && token_bef.get( 'value' ) !== '\\';
		}

		var consumeUntilSpecialCloseBrace = function() {
			var str = '';

			while( list.peek().get( 'type' ) !== 'special}'
				&& !delimiter()
			) {
				str += list.eat().get( 'value' );
			}

			return str;
		}

		var getTextColor = function() {
			var slashToken, colorToken, openColorToken, colorValue,
			openTextToken, textValue, closeTextToken, closeDollarToken,
			span;

			slashToken = list.eat();
			colorToken = list.eat();

			if( !slashToken || slashToken.get( 'value' ) !== '\\' ) {
				return false;
			}

			if( !colorToken || colorToken.get( 'value' ) !== 'color' ) {
				return false;
			}

			openColorToken = list.eat();

			if( !openColorToken || openColorToken.get( 'type' ) !== 'special{' ) {
				return false;
			}

			colorValue = consumeUntilSpecialCloseBrace();

			if( !colorValue || list.eat().get( 'type' ) !== 'special}' ) {
				return false;
			}

			openTextToken = list.eat();

			if( !openTextToken || openTextToken.get( 'type' ) !== 'special{' ) {
				return false;
			}

			textValue = consumeUntilSpecialCloseBrace();
			closeTextToken = list.eat();
			closeDollarToken = list.eat();

			if( !closeTextToken || closeTextToken.get( 'type' ) !== 'special}' ) {
				return false;
			}

			if( !closeDollarToken || closeDollarToken.get( 'type' ) !== 'special$' ) {
				return false;
			}

			span = document.createElement( 'span' );
			span.style.color = colorValue.trim();
			span.textContent = textValue;

			return span;
		}

		var getInnerText = function() {
			var str = '';

			while( list.peek().get( 'type' ) !== 'special]'
				&& !delimiter() 
			) {
				str += list.eat().get( 'value' );
			}

			return str; 
		}

		var delimiter = function() {
			var token = list.peek();

			return isTableCell ? ( token.get( 'type' ) === '' || token.get( 'type' ) === 'line_break' || token.get( 'type' ) === 'special|' )
								: ( token.get( 'type' ) === 'line_break' || token.get( 'type' ) === '' );
		}

		var hasEnded = function( list ) {
			return delimiter();
		}


		var createBold = function( frag ) {
			var tag = (totalConfiguration && totalConfiguration.type === 'html') ? 'em' : 'b';
			var el = document.createElement(tag);

			el.appendChild(frag);
			addAllAttributes(el, 'bold');

			return el;
		}

		var createStrong = function (frag) {
			var strong = document.createElement('strong');

			strong.appendChild(frag);
			addAllAttributes(strong, 'bold');

			return strong;
		}

		var createUnderline = function (frag) {
			var u = document.createElement('u');

			u.appendChild( frag );
			addAllAttributes( u, 'underline' );

			return u;
		}

		var createItalics = function( frag ) {
			var i = document.createElement( 'i' );

			i.appendChild( frag );
			addAllAttributes( i, 'italics' );

			return i;
		}

		var createStrike = function( frag ) {
			var s = document.createElement( 's' );

			s.appendChild( frag );
			addAllAttributes( s, 'strike' );

			return s;
		}

		var text = function() {
			var ret = '';

			while( isTextualCharacter()
				|| isWhiteSpace()
			) {
				ret = ret + list.eat().get( 'value' );
			}

			return ret;
		}

		var isTextualCharacter = function( token ) {
			token = token ? token : list.peek();

			return isTableCell ? isTextContentWhenTable( token ) : isTextContentWhenNormal( token );
		}

		var isTextContentWhenTable = function( token ) {
			return ( isText( token ) || token.get( 'type' ) === 'special.' || token.get( 'type' ) === 'special"' ) && !isURL();
		}

		var isTextContentWhenNormal = function( token ) {
			return ( isText( token ) || token.get( 'type' ) === 'special.' || token.get( 'type' ) === 'special|' || token.get( 'type' ) === 'special"' ) && !isURL();
		}

		var isWhiteSpace = function( token ) {
			token = token ? token : list.peek();

			return token.get( 'type' ) === 'space'
		}

		var isText = function( token ) {
			token = token ? token : list.peek();

			return token.get( 'type' ) === 'text'; 
		}

		return buildMarkdown();
	}

	var convertToString = function( dom ) {
		var dummyDiv = document.createElement( 'div' );

		dummyDiv.appendChild( dom );

		// SECURITY: XSS issues over here
		return dummyDiv.innerHTML;
	}

	var convertToHtml = function (dom) {
		if (!dom) { return document.createDocumentFragment(); }

		// Single-pass recursive unwrapping
		function unwrapParaDivs(node) {
			var i = 0;
			while (i < node.childNodes.length) {
				var child = node.childNodes[i];

				if (child.nodeType === 1) { // Element node
					if (child.tagName === 'DIV') {
						// Check if it's an empty div
						if (!child.textContent.trim() && child.children.length === 0) {
							node.removeChild(child);
							continue; // Don't increment i
						}
						// Check if it's a structural div (like in code blocks)
						else if (child.parentNode && child.parentNode.tagName === 'CODE') {
							// Keep code block divs - recurse into them
							unwrapParaDivs(child);
							i++;
						}
						// Otherwise unwrap para divs
						else {
							var fragment = document.createDocumentFragment();
							while (child.firstChild) {
								var grandchild = child.firstChild;
								fragment.appendChild(grandchild);
								if (grandchild.nodeType === 1) {
									unwrapParaDivs(grandchild);
								}
							}
							node.replaceChild(fragment, child);
							continue; // Don't increment i, process new nodes
						}
					} else {
						// Recurse into other element types
						unwrapParaDivs(child);
						i++;
					}
				} else {
					i++;
				}
			}
		}

		var clone = dom.cloneNode(true);
		unwrapParaDivs(clone);

		// // Extract children into a DocumentFragment (similar to DOM type)
		// var fragment = document.createDocumentFragment();
		// while (clone.firstChild) {
		// 	fragment.appendChild(clone.firstChild);
		// }
		return clone;
	}

	var getReturnBasedOnType = function( type, dom ) {
		type = ( type || "dom" ).toLowerCase();

		if( type === 'dom' ) {
			return dom;
		}
		else if( type === 'domstring' ) {
			return convertToString( dom );
		}
		else if (type === 'html') {
			return convertToHtml(dom);
		}
		return dom;
	}


	$L.markdown = function( node, config ) {
		var dom, list, text, type, ret;

		config = config || {};
		type = config.type;
		text = getText( node )
		list = lex( text )
		dom = _rDP( list, config );
		list.flush();

		ret = getReturnBasedOnType( type, dom );

		return ret;
	}
} )();


( function() {

	var wrapMap = {
		'b': {
			'start': '*',
			'end': '*'
		},

		'p': {
			'start': '',
			'end': '\n'
		},

		'div': {
			'start': '',
			'end': '\n'
		},

		'br': {
			'start': '',
			'end': '\n'
		},

		'span': {
			'start': '',
			'end': ''
		}
	}

	function shouldAddWrapper( node ) {
		var parent = node.parentNode,
		isLineBreak = node.nodeName.toLowerCase() === 'br',
		isParentParaOrDiv = parent.nodeName.toLowerCase() === 'div' || parent.nodeName.toLowerCase() === 'p',
		isSingleChild = parent.childNodes.length === 1;

		return !isLineBreak || !isParentParaOrDiv || !isSingleChild;

	}

	function wrapText( node, text ) {
		var tagName = node.nodeName.toLowerCase(),
		wrapObj = wrapMap[ tagName ],
		ret;

		if( shouldAddWrapper( node ) ) {
			ret = wrapObj.start + text + wrapObj.end;
		}
		else {
			ret = text;
		}

		return ret;
	}


	function getText( node, isFirstNode ) {
		var res = '',
		childNodes = node.childNodes;

		$L( childNodes ).each( function( index, node ) {
			isFirstNode = isFirstNode && ( index === 0 );

			if( isFirstNode ) {
				if( node.nodeType === 1 ) {
					res += getText( node ) + ( shouldAddNewLine( childNodes ) ? '\n' : '' );
				}
				else if( node.nodeType === 3 ) {
					res += node.nodeValue + ( shouldAddNewLine( childNodes ) ? '\n' : '' );
				}
			}
			else if( node.nodeType === 1 ) {
				res += wrapText( node, getText( node ) );
			}
			else if( node.nodeType === 3 ) {
				res += node.nodeValue;
			}
		} );

		return res;
	}

	function shouldAddNewLine( children ) {
		return children.length > 1;
	}

	$L._lyteHTMLToText = function( node ) {
		return getText( node, true );
	}
} )();

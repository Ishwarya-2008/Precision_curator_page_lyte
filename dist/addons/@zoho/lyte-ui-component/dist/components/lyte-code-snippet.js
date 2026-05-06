/**
 * A component to display code snippets with syntax highlighting, line numbers, and copy functionality.
 * @component lyte-code-snippet
 * @plugin builder
 * plugins/code-snippet/builder.js
 * @plugin registrationClient
 * plugins/code-snippet/registrationClient.js
 * @plugin css-tokenizer
 * plugins/tokenizer/lyte-css-tokenizer.js
 * @plugin html-tokenizer
 * plugins/tokenizer/lyte-html-tokenizer.js
 * @plugin java-tokenizer
 * plugins/tokenizer/lyte-java-tokenizer.js
 * @plugin js-tokenizer
 * plugins/tokenizer/lyte-js-tokenizer.js
 * @plugin json-tokenizer
 * plugins/tokenizer/lyte-json-tokenizer.js
 * @plugin lyte-tokenizer
 * plugins/tokenizer/lyte-lytejs-tokenizer.js
 * @plugin python-tokenizer
 * plugins/tokenizer/lyte-python-tokenizer.js
 * @plugin sql-tokenizer
 * plugins/tokenizer/lyte-sql-tokenizer.js
 * @plugin text-tokenizer
 * plugins/tokenizer/lyte-text-tokenizer.js
 * @plugin xml-tokenizer
 * plugins/tokenizer/lyte-xml-tokenizer.js
 * @plugin yaml-tokenizer
 * plugins/tokenizer/lyte-yaml-tokenizer.js
 * @plugin diff
 * plugins/code-snippet/snippetDiff.js
 */

Lyte.Component.register( 'lyte-code-snippet', {
_template:"<template tag-name=\"lyte-code-snippet\" lyte-code-snippet=\"\"> <template is=\"if\" value=\"{{showStickyContainer}}\"><template case=\"true\"><div class=\"lyteStickyContainer\"> <template is=\"if\" value=\"{{expHandlers(ltPropShowLineNumber,'&amp;&amp;',ltPropEnableStickyScroll)}}\"><template case=\"true\"> <div class=\"lyteCodeSnippetStickyLineNumber\"> </div> </template></template> <template is=\"if\" value=\"{{ltPropEnableStickyScroll}}\"><template case=\"true\"> <div class=\"lyteCodeSnippetStickyContainer\"> </div> </template></template> </div></template></template> <div class=\"lyteCodeSnippetWrapper \"> <div class=\"lyteCSHeader\"> <template is=\"if\" value=\"{{ltPropTitle}}\"><template case=\"true\"> <div class=\"lyteCSTitle\"> {{ltPropTitle}} </div> </template></template> <template is=\"if\" value=\"{{ltPropShowCopyButton}}\"><template case=\"true\"> <template is=\"if\" value=\"{{expHandlers(ltPropCopyButtonAppearance,'===',&quot;text&quot;)}}\"><template case=\"true\"> <lyte-button class=\"lyteCSCopyButton\" onclick=\"{{action('copyCode')}}\"> <template is=\"registerYield\" yield-name=\"text\"> copy </template> </lyte-button> </template><template case=\"false\"> <span class=\"lyteCSCopyIcon\" onclick=\"{{action('copyCode')}}\" lt-prop-title=\"{{ltPropCopyTooltipText}}\" lt-prop-tooltip-config=\"{{ltPropTooltipConfig}}\"></span> </template></template> </template></template> <template is=\"if\" value=\"{{expHandlers(ltPropEnableDiff,'&amp;&amp;',ltPropShowDiffViewToggle)}}\"><template case=\"true\"> <span class=\"lyteCSDiffViewToggle\" onclick=\"{{action('toggleDiffView', event)}}\"> {{if(expHandlers(ltPropDiffViewMode,'===',\"inline\"),\"Split\",\"Inline\")}} </span> </template></template> </div> <template is=\"if\" value=\"{{expHandlers(ltPropEnableDiff,'!')}}\"><template case=\"true\"> <div class=\"lyteCSContainer\" onscroll=\"{{action('alignCodeAndLineContainer',event)}}\"> <template is=\"if\" value=\"{{ltPropShowLineNumber}}\"><template case=\"true\"> <div class=\"lyteCSLineNumberContainer\"> </div> </template></template> <div class=\"lyteCodeContainer\"> <template is=\"if\" value=\"{{ltPropWrapCode}}\"><template case=\"true\"> <div class=\"lyteCSCodeContainer lyteCSCodeClassForWrapping\"></div> </template><template case=\"false\"> <div class=\"lyteCSCodeContainer\"></div> </template></template> </div> </div> </template></template> <template is=\"if\" value=\"{{expHandlers(ltPropEnableDiff,'&amp;&amp;',expHandlers(ltPropDiffViewMode,'===','inline'))}}\"><template case=\"true\"> <div class=\"lyteCSContainer lyteCSContainerDiffInline\" onscroll=\"{{action('alignCodeAndLineContainer',event)}}\"> <template is=\"if\" value=\"{{ltPropShowLineNumber}}\"><template case=\"true\"> <div class=\"lyteCSLineNumberOld lyteCSLineNumberContainer\"> </div> <div class=\"lyteCSLineNumberNew lyteCSLineNumberContainer\"> </div> </template></template> <template is=\"if\" value=\"{{ltPropShowDiffGutter}}\"><template case=\"true\"> <div class=\"lyteCSDiffGutterContainer\"> </div> </template></template> <div class=\"lyteCodeContainer\"> <template is=\"if\" value=\"{{ltPropWrapCode}}\"><template case=\"true\"> <div class=\"lyteCSCodeContainer lyteCSCodeContainerDiff lyteCSCodeClassForWrapping\"></div> </template><template case=\"false\"> <div class=\"lyteCSCodeContainer lyteCSCodeContainerDiff\"></div> </template></template> </div> </div> </template></template> <template is=\"if\" value=\"{{expHandlers(ltPropEnableDiff,'&amp;&amp;',expHandlers(ltPropDiffViewMode,'===',&quot;sideBySide&quot;))}}\"><template case=\"true\"> <div class=\"lyteCSContainerSideBySide\"> <div class=\"lyteCSPanel lyteCSPanelOld\"> <div class=\"lyteCSContainer\" onscroll=\"{{action('syncSideBySideScroll',event,'old')}}\"> <template is=\"if\" value=\"{{ltPropShowLineNumber}}\"><template case=\"true\"> <div class=\"lyteCSLineNumberContainer\"> </div> </template></template> <template is=\"if\" value=\"{{ltPropShowDiffGutter}}\"><template case=\"true\"> <div class=\"lyteCSDiffGutterContainer\"> </div> </template></template> <div class=\"lyteCodeContainer\"> <template is=\"if\" value=\"{{ltPropWrapCode}}\"><template case=\"true\"> <div class=\"lyteCSCodeContainer lyteCSCodeClassForWrapping\"></div> </template><template case=\"false\"> <div class=\"lyteCSCodeContainer\"></div> </template></template> </div> </div> </div> <div class=\"lyteCSPanel lyteCSPanelNew\"> <div class=\"lyteCSContainer\" onscroll=\"{{action('syncSideBySideScroll',event,'new')}}\"> <template is=\"if\" value=\"{{ltPropShowLineNumber}}\"><template case=\"true\"> <div class=\"lyteCSLineNumberContainer\"> </div> </template></template> <template is=\"if\" value=\"{{ltPropShowDiffGutter}}\"><template case=\"true\"> <div class=\"lyteCSDiffGutterContainer\"> </div> </template></template> <div class=\"lyteCodeContainer\"> <template is=\"if\" value=\"{{ltPropWrapCode}}\"><template case=\"true\"> <div class=\"lyteCSCodeContainer lyteCSCodeClassForWrapping\"></div> </template><template case=\"false\"> <div class=\"lyteCSCodeContainer\"></div> </template></template> </div> </div> </div> </div> </template></template> </div> <lyte-popover lt-prop-freeze=\"true\" lt-prop-show-close-button=\"true\" lt-prop-wrapper-class=\"lyteCodeSnippetPopover\"> <template is=\"registerYield\" yield-name=\"popover\"> <lyte-popover-content> <template is=\"if\" value=\"{{ltPropPopoverYield}}\"><template case=\"true\"> <lyte-yield yield-name=\"linePopover\" comment-text=\"{{activeCommentText}}\" line-number=\"{{activeCommentLine}}\"></lyte-yield> </template><template case=\"false\"> <div> <div> {{activeCommentText}} </div> </div> </template></template> </lyte-popover-content> </template> </lyte-popover> </template>",
_dynamicNodes : [{"type":"attr","position":[1]},{"type":"if","position":[1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[0,1],"caseName":"true"},{"type":"if","position":[0,1],"cases":{"true":{"dynamicNodes":[]}},"default":{},"_dChild":{"true":{}},"caseName":"true"},{"type":"attr","position":[0,3],"caseName":"true"},{"type":"if","position":[0,3],"cases":{"true":{"dynamicNodes":[]}},"default":{},"_dChild":{"true":{}},"caseName":"true"}]}},"default":{},"_dChild":{"true":{}}},{"type":"attr","position":[3,1,1]},{"type":"if","position":[3,1,1],"cases":{"true":{"dynamicNodes":[{"type":"text","position":[1,1],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}}},{"type":"attr","position":[3,1,3]},{"type":"if","position":[3,1,3],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"},{"type":"if","position":[1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"},{"type":"registerYield","position":[1,1],"dynamicNodes":[],"caseName":"true"},{"type":"componentDynamic","position":[1],"caseName":"true"}]},"false":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"false"}]}},"default":{},"_dChild":{"true":{},"false":{}},"caseName":"true"}]}},"default":{},"_dChild":{"true":{}}},{"type":"attr","position":[3,1,5]},{"type":"if","position":[3,1,5],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"},{"type":"text","position":[1,1],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}}},{"type":"attr","position":[3,3]},{"type":"if","position":[3,3],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"},{"type":"attr","position":[1,1],"caseName":"true"},{"type":"if","position":[1,1],"cases":{"true":{"dynamicNodes":[]}},"default":{},"_dChild":{"true":{}},"caseName":"true"},{"type":"attr","position":[1,3,1],"caseName":"true"},{"type":"if","position":[1,3,1],"cases":{"true":{"dynamicNodes":[]},"false":{"dynamicNodes":[]}},"default":{},"_dChild":{"true":{},"false":{}},"caseName":"true"}]}},"default":{},"_dChild":{"true":{}}},{"type":"attr","position":[3,5]},{"type":"if","position":[3,5],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"},{"type":"attr","position":[1,1],"caseName":"true"},{"type":"if","position":[1,1],"cases":{"true":{"dynamicNodes":[]}},"default":{},"_dChild":{"true":{}},"caseName":"true"},{"type":"attr","position":[1,3],"caseName":"true"},{"type":"if","position":[1,3],"cases":{"true":{"dynamicNodes":[]}},"default":{},"_dChild":{"true":{}},"caseName":"true"},{"type":"attr","position":[1,5,1],"caseName":"true"},{"type":"if","position":[1,5,1],"cases":{"true":{"dynamicNodes":[]},"false":{"dynamicNodes":[]}},"default":{},"_dChild":{"true":{},"false":{}},"caseName":"true"}]}},"default":{},"_dChild":{"true":{}}},{"type":"attr","position":[3,7]},{"type":"if","position":[3,7],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1,1,1],"caseName":"true"},{"type":"attr","position":[1,1,1,1],"caseName":"true"},{"type":"if","position":[1,1,1,1],"cases":{"true":{"dynamicNodes":[]}},"default":{},"_dChild":{"true":{}},"caseName":"true"},{"type":"attr","position":[1,1,1,3],"caseName":"true"},{"type":"if","position":[1,1,1,3],"cases":{"true":{"dynamicNodes":[]}},"default":{},"_dChild":{"true":{}},"caseName":"true"},{"type":"attr","position":[1,1,1,5,1],"caseName":"true"},{"type":"if","position":[1,1,1,5,1],"cases":{"true":{"dynamicNodes":[]},"false":{"dynamicNodes":[]}},"default":{},"_dChild":{"true":{},"false":{}},"caseName":"true"},{"type":"attr","position":[1,3,1],"caseName":"true"},{"type":"attr","position":[1,3,1,1],"caseName":"true"},{"type":"if","position":[1,3,1,1],"cases":{"true":{"dynamicNodes":[]}},"default":{},"_dChild":{"true":{}},"caseName":"true"},{"type":"attr","position":[1,3,1,3],"caseName":"true"},{"type":"if","position":[1,3,1,3],"cases":{"true":{"dynamicNodes":[]}},"default":{},"_dChild":{"true":{}},"caseName":"true"},{"type":"attr","position":[1,3,1,5,1],"caseName":"true"},{"type":"if","position":[1,3,1,5,1],"cases":{"true":{"dynamicNodes":[]},"false":{"dynamicNodes":[]}},"default":{},"_dChild":{"true":{},"false":{}},"caseName":"true"}]}},"default":{},"_dChild":{"true":{}}},{"type":"registerYield","position":[5,1],"dynamicNodes":[{"type":"attr","position":[1,1]},{"type":"if","position":[1,1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"},{"type":"insertYield","position":[1],"caseName":"true"}]},"false":{"dynamicNodes":[{"type":"text","position":[1,1,1],"caseName":"false"}]}},"default":{},"_dChild":{"true":{},"false":{}}},{"type":"componentDynamic","position":[1]}]},{"type":"componentDynamic","position":[5]}],
_observedAttributes :["ltPropCode","ltPropType","ltPropLazyLoading","ltPropShowCopyButton","ltPropShowLineNumber","ltPropStartLineNumber","ltPropEnableIndentation","ltPropTitle","ltPropCopyMessagePreview","ltPropCopyMessageOnSuccess","ltPropCopyMessageOnFailure","ltPropCopyButtonAppearance","ltPropCopyTooltipText","ltPropHeight","ltPropEnableTypeWriting","ltPropWrapCode","ltPropTooltipConfig","ltPropBlockCollapsible","ltPropMinCollapsibleLines","ltPropBlockFoldSummary","ltPropLineConfig","ltPropAddLineConfigForLineNumber","ltPropEnableStickyScroll","ltPropPopoverYield","ltPropEnableDiff","ltPropDiffViewMode","ltPropDiffLines","ltPropOldCode","ltPropDiffCustomStyles","ltPropShowDiffViewToggle","ltPropShowDiffGutter","_diffResult","_lineHighlightMap","_isSyncingScroll","isLoadingLazily","foldedBlocks","blockData","lineMap","blockPositions","activeCommentLine","lyteId","activeCommentText","commentsPresent","lineNumber","showStickyContainer","buildConfig","oldBuildConfig","lineNumberElements"],
_observedAttributesType :["string","string","boolean","boolean","boolean","number","boolean","string","boolean","string","string","string","string","string","boolean","boolean","object","boolean","number","string","object","boolean","boolean","boolean","boolean","string","array","string","object","boolean","boolean","array","object","boolean","boolean","object","object","array","array","number","string","string","boolean","number","boolean","object","object","array"],

	data: function() {
		return {
			/**
			 * @componentProperty {string} ltPropCode Defines the code snippet to be displayed.
			 * @default ''
			* @input
			 */
			'ltPropCode': Lyte.attr('string', { 'default': '', 'in': true }),

			/**
			 * @componentProperty {css | html | java | js | json | lyte | python | sql | text | xml | yaml} ltPropType Defines the type of code snippet (e.g., 'js', 'html', 'css').
			 * @default 'js'
			 * @input
			 */
			'ltPropType': Lyte.attr('string', { 'default': 'js', 'in': true }),
			// 'ltPropInitialLineCount': Lyte.attr( 'number', { 'default': 100 } ),
			// 'ltPropLinesPerScroll': Lyte.attr( 'number', { 'default': 100 } ),
			/**
			 * @componentProperty {boolean} ltPropLazyLoading Enables lazy loading of code snippets, loading them in batches for performance.
			 * @default false
			 * @input
			 */
			'ltPropLazyLoading': Lyte.attr('boolean', { 'default': false, 'in': true }),

			/**
			 * @componentProperty {boolean} ltPropShowCopyButton Controls the visibility of the copy button for the code snippet.
			 * @default true
			 * @input
			 */
			'ltPropShowCopyButton': Lyte.attr('boolean', { 'default': true, 'in': true }),

			/**
			 * @componentProperty {boolean} ltPropShowLineNumber Controls the visibility of line numbers in the code snippet.
			 * @default true
			 * @input
			 */
			'ltPropShowLineNumber': Lyte.attr('boolean', { 'default': true, 'in': true }),
			/**
			 * @componentProperty {number} ltPropStartLineNumber The line number to start counting from. Defaults to 1.
			 * @default 1
			 * @input
			 */
			'ltPropStartLineNumber': Lyte.attr('number', { 'default': 1, 'in': true }),

			/**
			 * @componentProperty {boolean} ltPropEnableIndentation Controls whether indentation is applied to the code snippet.
			 * @default true
			 * @input
			 */
			'ltPropEnableIndentation': Lyte.attr('boolean', { 'default': true, 'in': true }),

			/**
			 * @componentProperty {string} ltPropTitle Defines the title of the code snippet, displayed above the code.
			 * @default ''
			 * @input
			 */
			'ltPropTitle': Lyte.attr('string', { 'default': '', 'in': true }),

			/**
			 * @componentProperty {boolean} ltPropCopyMessagePreview Controls whether a message preview is shown when the code is copied.
			 * @default true
			 * @input
			 */
			'ltPropCopyMessagePreview': Lyte.attr('boolean', { 'default': true, 'in': true }),

			/**
			 * @componentProperty {string} ltPropCopyMessageOnSuccess The message displayed when the code is successfully copied to the clipboard.
			 * @default Copied
			 * @input
			 */
			'ltPropCopyMessageOnSuccess': Lyte.attr('string', { 'default': _lyteUiUtils.i18n('lyte.codesnippet.success.message'), 'in': true }),

			/**
			 * @componentProperty {string} ltPropCopyMessageOnFailure The message displayed when the code copy operation fails.
			 * @default Unable to copy
			 * @input
			 */
			'ltPropCopyMessageOnFailure': Lyte.attr('string', { 'default': _lyteUiUtils.i18n('lyte.codesnippet.failure.message'), 'in': true }),

			/**
			 * @componentProperty {text | icon} ltPropCopyButtonAppearance Defines the appearance of the copy button, such as 'text' or 'icon'.
			 * @default 'text'
			 * @input
			 */
			'ltPropCopyButtonAppearance': Lyte.attr('string', { 'default': _lyteUiUtils.resolveDefaultValue('lyte-code-snippet', 'copyButtonAppearance', 'text'), 'in': true }),
			/**
			 * @componentProperty {string} ltPropCopyTooltipText The tooltip text displayed when hovering over the copy button.
			 * @default Copy
			 * @input
			 */
			'ltPropCopyTooltipText': Lyte.attr('string', { 'default': _lyteUiUtils.resolveDefaultValue('lyte-code-snippet', 'copyTooltipText', _lyteUiUtils.i18n("lyte.codesnippet.copy")), 'in': true }),
			/**
			 * @componentProperty {string} ltPropHeight The height of the code snippet container, will be used as pixel.
			 * @default 400px
			 * @input
			 * @suffix px,pt,cm,mm,vh,vm,em
			 */
			'ltPropHeight': Lyte.attr('string', { 'default': '400vm', 'in': true }),
			/**
			 * @componentProperty {boolean} ltPropEnableTypeWriting Controls whether typewriting effect is enabled for the code snippet.
			 * @default false
			 * @condition ltPropLazyLoading false
			 * @input
			 */
			'ltPropEnableTypeWriting': Lyte.attr('boolean', { 'default': false, 'in': true }),
			/**
			 * @componentProperty {boolean} ltPropWrapCode Controls whether the code snippet should wrap lines that exceed the container width.
			 * @default false
			 * @input
			 */
			'ltPropWrapCode': Lyte.attr('boolean', { 'default': false, 'in': true }),
			/**
			 * @componentProperty {object} ltPropTooltipConfig Configuration object for the tooltip displayed on the copy button
			 * @default { "position": "bottom" }
			 * @input
			 * @condition ltPropCopyButtonAppearance icon
			 */
			'ltPropTooltipConfig': Lyte.attr('object', { 'default': { "position": "bottom" }, 'in': true }),
			/**
			 * Enables block-level expand/collapse functionality for code blocks like {}, [], etc.
			 * @componentProperty {boolean} ltPropBlockCollapsible
			 */
			'ltPropBlockCollapsible': Lyte.attr('boolean', { 'default': false, 'in': true }),
			/**
			 * Minimum number of lines required in a block to make it collapsible
			 * @componentProperty {number} ltPropMinCollapsibleLines
			 * @condition ltPropBlockCollapsible true
			 */
			'ltPropMinCollapsibleLines': Lyte.attr('number', { 'default': 1, 'in': true }),
			/**
			 * Text to show when a block is folded
			 * @componentProperty {string} ltPropBlockFoldSummary
			 */
			'ltPropBlockFoldSummary': Lyte.attr('string', { 'default': '...', 'in': true }),
			/**
			 * Configuration for individual lines with colors, comments, and callbacks
			 * @componentProperty {object} ltPropLineConfig
			 * @example
			 * {
			 *   1: { color: 'blue', comment: 'Line 1 comment' },
			 *   5: { color: '#ff0000', comment: 'Error on this line' },
			 *   10: { color: 'rgba(0,255,0,0.3)' }
			 * }
			 * @input
			 */
			'ltPropLineConfig': Lyte.attr('object', { 'default': {}, 'in': true }),
			/**
			 * When enabled, adds a styling for the line number based on the lineConfig for that line, allowing for a colored line number or comment indicator.
			 * @input
			 * @componentProperty {boolean} ltPropAddLineConfigForLineNumber
			 */
			'ltPropAddLineConfigForLineNumber': Lyte.attr('boolean', { 'default': false, 'in': true }),
			/**
			 * Enables sticky scroll functionality for code blocks.			
			 * @componentProperty {boolean} ltPropEnableStickyScroll 
			 */
			'ltPropEnableStickyScroll': Lyte.attr('boolean', { 'default': false, 'in': true }),
			/**
			 * Yields the popover instance for custom handling of comments
			 * @componentProperty {boolean} ltPropPopoverYield
			 */
			'ltPropPopoverYield': Lyte.attr('boolean', { 'default': false, 'in': true }),
			/**
			 * Enables diff/line-highlighting mode for the code snippet.
			 * @componentProperty {boolean} ltPropEnableDiff
			 * @default false
			 * @input
			 */
			'ltPropEnableDiff': Lyte.attr('boolean', { 'default': false, 'in': true }),
			/**
			 * Defines the diff display view type - 'inline' shows merged single panel, 'sideBySide' shows two panels.
			 * @componentProperty {inline | sideBySide} ltPropDiffViewMode
			 * @default 'inline'
			 * @input
			 * @condition ltPropEnableDiff true
			 */
			'ltPropDiffViewMode': Lyte.attr('string', { 'default': 'inline', 'in': true }),
			/**
			 * Manual diff line highlighting. Array of objects describing which lines to highlight.
			 * Each entry: { line: number, type: 'added'|'removed'|'modified'|<custom>, color: string (optional), label: string (optional) }
			 * @componentProperty {array} ltPropDiffLines
			 * @default []
			 * @input
			 * @condition ltPropEnableDiff true
			 */
			'ltPropDiffLines': Lyte.attr('array', { 'default': [], 'in': true }),
			/**
			 * The original (old) code string for auto diff computation. When set along with ltPropCode, diff is computed automatically.
			 * @componentProperty {string} ltPropOldCode
			 * @default ''
			 * @input
			 * @condition ltPropEnableDiff true
			 */
			'ltPropOldCode': Lyte.attr('string', { 'default': '', 'in': true }),
			/**
			 * Custom styles for user-defined diff highlight types. Map of label to style config.
			 * Example: { "review": { background: "#e0d4ff", borderLeft: "#7c3aed" } }
			 * @componentProperty {object} ltPropDiffCustomStyles
			 * @default {}
			 * @input
			 * @condition ltPropEnableDiff true
			 */
			'ltPropDiffCustomStyles': Lyte.attr('object', { 'default': {}, 'in': true }),
			/**
			 * Shows a toggle button in the header to switch between inline and side-by-side views.
			 * @componentProperty {boolean} ltPropShowDiffViewToggle
			 * @default false
			 * @input
			 * @condition ltPropEnableDiff true
			 */
			'ltPropShowDiffViewToggle': Lyte.attr('boolean', { 'default': false, 'in': true }),
			/**
			 * Shows the +/-/~ gutter column in diff mode.
			 * @componentProperty {boolean} ltPropShowDiffGutter
			 * @default true
			 * @input
			 * @condition ltPropEnableDiff true
			 */
			'ltPropShowDiffGutter': Lyte.attr('boolean', { 'default': true, 'in': true }),
			'_diffResult': Lyte.attr('array', { 'default': [] }),
			'_lineHighlightMap': Lyte.attr('object', { 'default': {} }),
			'_isSyncingScroll': Lyte.attr('boolean', { 'default': false }),
			'isLoadingLazily': Lyte.attr('boolean', { 'default': false }),
			'foldedBlocks': Lyte.attr('object', { 'default': {} }),
			'blockData': Lyte.attr('object', { 'default': {} }),
			'lineMap': Lyte.attr('array', { 'default': [] }),
			'blockPositions': Lyte.attr('array', { 'default': [] }),
			'activeCommentLine': Lyte.attr('number', { 'default': null }),
			'lyteId': Lyte.attr('string', { 'default': null }),
			'activeCommentText': Lyte.attr('string', { 'default': '' }),
			'commentsPresent': Lyte.attr('boolean', { 'default': false }),
			'lineNumber': Lyte.attr('number', { 'default': 1 }),
			'showStickyContainer': Lyte.attr('boolean', { 'default': false }),
			/**
			 * Stores the build configuration options passed to the builder, including lineConfigured flag.
			 * lineConfigured: true indicates the snippet was built with line divs (lyteCSLine), false indicates spans only.
			 * @output
			 */
			'buildConfig': Lyte.attr('object', { 'default': {} }),
			'oldBuildConfig': Lyte.attr('object', { 'default': {} }),
			/**
			 * Cached array of line number elements for O(1) access without repeated DOM queries.
			 * Populated after line numbers are fully rendered.
			 */
			'lineNumberElements': Lyte.attr('array', { 'default': [] })
		};
	},
	init() {
		if (!_lyteUiUtils.codeSnippetGlobe) {
			_lyteUiUtils.codeSnippetGlobe = { 'ind': 0 };
		}
		else {
			_lyteUiUtils.codeSnippetGlobe.ind += 1;
		}
		this.setData('lyteId', 'lyteCodeSnippet' + _lyteUiUtils.codeSnippetGlobe.ind);

	},
	didConnect: function () {

		this.createMessageBox();
		// Add resize event listener for wrapped code synchronization
		this._boundHandleResize = this.handleResize.bind(this);
		window.addEventListener('resize', this._boundHandleResize);

		// Add sticky scroll listener if enabled
		var enableStickyScroll = this.getData('ltPropEnableStickyScroll');
		if (enableStickyScroll) {
			// var wrapper = this.$node.querySelector('.lyteCSContainer');
			var wrapper = $L('.lyteCSContainer', this.$node)[0];
			if (wrapper) {
				this._boundHandleStickyScroll = this.handleStickyScroll.bind(this);
				wrapper.addEventListener('scroll', this._boundHandleStickyScroll);
			}
		}
	},


	didDestroy: function () {
		// Clean up resize event listener
		if (this._boundHandleResize) {
			window.removeEventListener('resize', this._boundHandleResize);
		}

		// Clean up sticky scroll event listener
		if (this._boundHandleStickyScroll) {
			var wrapper = $L('.lyteCSContainer', this.$node)[0];
			// var wrapper = this.$node.querySelector('.lyteCSContainer');
			if (wrapper) {
				wrapper.removeEventListener('scroll', this._boundHandleStickyScroll);
			}
		}

		// Clear any pending resize timeout
		if (this._resizeTimeout) {
			clearTimeout(this._resizeTimeout);
		}
	},

	/**
	 * Create the message box element if it doesn't already exist.
	 * @functionType function createMessageBox
	 */
	createMessageBox: function() {
		if( this.getMessageBox() ) {
			return ;
		}

		var messageBox = document.createElement( 'lyte-messagebox' );

		messageBox.setAttribute( 'id', 'lyteCSMessageBox' );

		if( _lyteUiUtils.appendLocation === 'first' ) {
			document.body.insertBefore( messageBox, document.body.children[ 0 ] );
		}
		else {
			document.body.appendChild( messageBox );
		}
	},

	/**
	 * Synchronizes line numbers with wrapped code lines when ltPropWrapCode is enabled.
	 * 
	 * When code wrapping is enabled, long lines can span multiple visual lines, but the
	 * line numbers should only appear on the first visual line of each actual code line.
	 * 
	 * This function:
	 * 1. Calculates how many visual lines each code line will occupy when wrapped
	 * 2. Creates line number elements that match the visual layout
	 * 3. Shows the line number only on the first visual line of each code line
	 * 4. Adds empty spacer elements for continuation lines to maintain alignment
	 * 
	 * The function handles:
	 * - Dynamic container width changes
	 * - Different font sizes and line heights
	 * - Empty lines and varying line lengths
	 * - Performance optimization through DOM fragment usage
	 * 
	 * @functionType function syncLineNumbers
	 */
	syncLineNumbers: function () {
		var showLineNumber = this.getData('ltPropShowLineNumber');
		var wrapCode = this.getData('ltPropWrapCode');
		var blockCollapsible = this.getData('ltPropBlockCollapsible');
		var lineConfig = this.getData('ltPropLineConfig');
		var hasLineConfig = lineConfig && Object.keys(lineConfig).length > 0;

		if (!showLineNumber || !wrapCode) {
			return;
		}

		var codeContainer = this.getSnippetContainer();
		var lineNumberContainer = this.getLineNumberContainer();

		if (!codeContainer || !lineNumberContainer) {
			return;
		}

		// Wait for the DOM to be fully rendered
		setTimeout(() => {
			if (blockCollapsible || hasLineConfig) {
			// When block collapsibility or line config is enabled, use line div-based sync
				this.performLineNumberSyncWithBlocks();
			} else {
				this.performLineNumberSync();
			}
		}, 0);
	},

	/**
	 * Syncs line numbers for code with block collapsibility enabled.
	 * When block collapsibility is on, each line is wrapped in a .lyteCSLine div,
	 * so we measure each line div's height and adjust the corresponding line number's height.
	 * This preserves existing collapse buttons and other line number attributes.
	 * @functionType function performLineNumberSyncWithBlocks
	 */
	performLineNumberSyncWithBlocks: function () {
		return new Promise((resolve) => {
			var codeContainer = this.getSnippetContainer();
			var lineNumberContainer = this.getLineNumberContainer();
			if (!codeContainer || !lineNumberContainer) {
				return resolve();
			}

			// Get computed line-height for single line positioning
			var computedStyle = window.getComputedStyle(codeContainer);

			// Get all line divs (they may be nested inside .lyteCSBlock containers)
			var allLines = Array.from($L('.lyteCSLine', codeContainer));

			// Build a lookup map for line number spans by their lyte-line-number attribute
			var lineNumberMap = {};
			var allLineNumbers = this.getLineNumberElements();
			allLineNumbers.forEach(function (span) {
				var lineNum = span.getAttribute('lyte-line-number');
				if (lineNum) {
					lineNumberMap[lineNum] = span;
				}
			});

			// Adjust each line number span's height to match the code line's height
			// Line number text stays at top by using single-line line-height
			allLines.forEach(function (lineDiv) {
				var lineNum = lineDiv.getAttribute('lyte-line-number');
				var lineNumberSpan = lineNumberMap[lineNum];
				if (lineNumberSpan && lineDiv.offsetHeight > 0) {
					var elementHeight = lineDiv.offsetHeight;
					lineNumberSpan.style.height = elementHeight + 'px';
					// Set line-height to single line height so text aligns to top
					// lineNumberSpan.style.lineHeight = singleLineHeight + 'px';
				}
			});

			resolve();
		});
	},

	/**
	 * Perform line number synchronization for wrapped code when block collapsibility is not enabled.
	 * This function calculates the height of each logical line (which may wrap into multiple visual lines)
	 * and sets the corresponding line number span's height to match. It uses a temporary element to measure
	 * the height of each line's content, accounting for wrapping, and then applies that height to the line number.
	 * For just ltPropWrapCode without collapsibility, the builder creates spans for each line number but does not wrap lines in divs, 
	 * so we have to measure based on the original code structure.
	 * ltPropWrapCode true
	 * ltPropBlockCollapsible false
	 */
	performLineNumberSync: function () {
		return new Promise((resolve) => {
			var codeContainer = this.getSnippetContainer();
			var lineNumberContainer = this.getLineNumberContainer();
			if (!codeContainer || !lineNumberContainer) {
				return resolve()
			};

			if (this.getData('ltPropLazyLoading')) {
				codeContainer = $L('div', codeContainer)[0];
			}

			var computedStyle = window.getComputedStyle(codeContainer);
			var lineHeight = parseFloat(computedStyle.lineHeight);
			var allNodes = Array.from(codeContainer.childNodes);

			// Get existing line number spans from cache
			var lineNumberSpans = this.getLineNumberElements();

			// Step 1: Group nodes by logical line
			var lines = [];
			var currentLine = [];

			allNodes.forEach(node => {
				var isLineBreak =
					node.nodeType === 1 &&
					node.classList.contains('lyteCSWhiteSpace') &&
					node.textContent.includes('\n');

				if (isLineBreak) {
					lines.push(currentLine);
					currentLine = [];
				} else {
					currentLine.push(node);
				}
			});

			if (currentLine.length > 0) {
				lines.push(currentLine);
			}

			lines.forEach((lineNodes, index) => {
				var existingSpan = lineNumberSpans[index];
				if (!existingSpan) {
					return;
				}

				var tempLine = document.createElement('div');
				tempLine.style.whiteSpace = computedStyle.whiteSpace;

				lineNodes.forEach(node => {
					tempLine.appendChild(node.cloneNode(true));
				});

				codeContainer.appendChild(tempLine);

				var elementHeight = tempLine.offsetHeight;
				var wrappedLines = Math.max(1, Math.round(elementHeight / lineHeight));
				codeContainer.removeChild(tempLine);

				// Update the height of the existing span
				existingSpan.style.height = (wrappedLines * lineHeight) + 'px';
				existingSpan.style.display = 'block';
			});

			resolve();
		});
	},


	/**
	 * Tokenizes the code snippet based on its type and builds the snippet for display.
	 * @functionType function tokenizeAndBuild
	 */
	tokenizeAndBuild: function() {
		// Delegate to diff builder when diff mode is enabled
		if (this.getData('ltPropEnableDiff')) {
			this.tokenizeAndBuildDiff();
			return;
		}

		var type = this.getData( 'ltPropType' ) || 'js',
		code = this.getData( 'ltPropCode' );

		if( !this.isContainerEmpty() ) {
			this.removeBuiltCode();
		}

		if( code ) {
			var lineConfig = this.getData('ltPropLineConfig');
			var hasLineConfig = lineConfig && Object.keys(lineConfig).length > 0;

			var options = {
				lazyLoading: this.getData('ltPropLazyLoading'),
				collapseData: {
					isCollapsible: this.getData('ltPropBlockCollapsible'),
					minCollapsibleLines: this.getData('ltPropMinCollapsibleLines'),
					isStickyScrollEnabled: this.getData('ltPropEnableStickyScroll')
				},
				specificIndent: this.getData('ltPropEnableIndentation'),
				startLineNumber: this.getData('ltPropStartLineNumber'),
				lineConfigured: hasLineConfig
			};
			// Store the options as buildConfig for later reference
			this.setData('buildConfig', options);
			var builder = $L.snippets.getBuilder( type, code ),
				result = builder.build(options);
			// After build, update buildConfig with lineConfigured flag from options
			// this.setData('buildConfig', Lyte.deepCopyObject(options));
			var blockDataArray = result.blockData || {};
			this.setData('blockData', blockDataArray);
			if (result.lazy) {
				this.setData('isLoadingLazily', true);
				this.fixDimensionsAndAppend(result.snippet);
				let currentLine = this.getData('ltPropStartLineNumber') || 1;
				var self = this;
				const process = () => {
					const batch = result.processNext();
					var lineCountInBatch = batch.lineCountInBatch || 0;

					if (lineCountInBatch > 0) {
						this.buildLineNumbers(currentLine, lineCountInBatch);
						currentLine += lineCountInBatch;
					}

					if (!batch.done) {
						requestAnimationFrame(process);
					} else {
						this.setData('isLoadingLazily', false);

						// Update block data from lazy processing results
						if (batch.blockData) {
							this.setData('blockData', batch.blockData);
						}

						// Cache line number elements after lazy loading is complete
						this.cacheLineNumberElements();

						// Check if wrapping is enabled and sync line numbers after lazy loading is complete
						var wraptext = this.getData('ltPropWrapCode');
						if (wraptext) {
							this.syncLineNumbers();
						}

						// Initialize block collapsibility and position cache after lazy loading finishes
						this.initializeBlockCollapsibility();
						this.buildBlockPositionCache();
						this.applyLineConfigurations();
					}
				};
				process();
			} else {
				this.buildLineNumbers(this.getData('ltPropStartLineNumber') || 1, result.lineCount);
				this.fixDimensionsAndAppend(result.snippet);
				// Cache line number elements after non-lazy build
				this.cacheLineNumberElements();
				// if (this.getData('ltPropBlockCollapsible')) {
				// 	console.log("this called");
				// 	this.performLineNumberSyncWithBlocks();
				// }
			}
		}
		if (!this.getData('ltPropLazyLoading')) {
			this.buildBlockPositionCache();
		}

	}.observes('ltPropCode').on('didConnect'),

	/**
	 * Creates line numbers for the code snippet based on the total number of lines or a specified range.
	 * @functionType function buildLineNumbers
	 * @param {number} startOrTotal 
	 * @param {number} countIfLazy 
	 */
	buildLineNumbers: function (start, end) {
		var docFrag = document.createDocumentFragment(),
			showLineNumber = this.getData('ltPropShowLineNumber');

		if( !showLineNumber ) {
			return ;
		}

		// Determine if it's lazy (range-based) or full build
		var start = end !== undefined ? start : 1;
		var end = end !== undefined ? (start + end - 1) : start;

		for (var i = start; i <= end; i++) {
			var line = document.createElement('span');
			line.setAttribute('class', 'lyteCSLineNumber');
			line.setAttribute('lyte-line-number', i);

			line.setAttribute('id', this.getData('lyteId') + '-line-' + i);
			line.textContent = i;
			docFrag.appendChild(line);
		}

		this.getLineNumberContainer().appendChild(docFrag);
	},

	/**
	 * Caches line number elements to avoid repeated DOM queries.
	 * Should be called after all line numbers are rendered.
	 * @functionType function cacheLineNumberElements
	 */
	cacheLineNumberElements: function () {
		var lineNumberContainer = this.getLineNumberContainer();
		if (!lineNumberContainer) {
			this.setData('lineNumberElements', []);
			return;
		}
		var elements = Array.from($L('.lyteCSLineNumber', lineNumberContainer));
		this.setData('lineNumberElements', elements);
	},

	/**
	 * Returns cached line number elements array.
	 * @returns {Array} Array of line number span elements
	 */
	getLineNumberElements: function () {
		return this.getData('lineNumberElements') || [];
	},

	/**
	 * Checks if the code snippet container is empty.
	 * @returns {boolean} true if the code snippet container is empty, false otherwise.
	 */
	isContainerEmpty: function() {
		var children = this.getChildren();

		return children.length === 0;
	},

	/**
	 * Retrieves the children of the code snippet container.
	 * @returns {HTMLCollection} The children of the code snippet container.
	 */
	getChildren: function() {
		var container = this.getSnippetContainer();

		return container.children;
	},

	/**
	 * Removes the built code snippet from the container.
	 * @functionType function removeBuiltCode
	 */
	removeBuiltCode: function() {
		var container = this.getSnippetContainer(),
			lineNumberContainer = this.getLineNumberContainer();

		container.innerHTML = '';

		if( lineNumberContainer ) {
			lineNumberContainer.innerHTML = '';
		}

		// Clear cached line number elements
		this.setData('lineNumberElements', []);
	},

	/**
	 * Fixes the dimensions of the snippet container and appends the snippet.
	 * @param {HTMLElement} snippet 
	 * @param {object} highlighterObj 
	 */
	fixDimensionsAndAppend: function( snippet, highlighterObj ) {
		var container = this.getSnippetContainer(),
		lineCount = ( highlighterObj || {} ).lineCount;
		var enableTypeWriting = this.getData('ltPropEnableTypeWriting');
		var wrapCode = this.getData('ltPropWrapCode');
		var blockCollapsible = this.getData('ltPropBlockCollapsible');
		var lazyLoading = this.getData('ltPropLazyLoading');
		var height = '2px';
		var totalHeight = height * lineCount;
		container.style.height = totalHeight + 'px';
		if (!enableTypeWriting) {
			container.appendChild(snippet);
		}
		var childNodes = container.childNodes;

		// First, adjust size and calculate line numbers if wrapping is enabled
		this.adjustSize();

		var lineConfig = this.getData('ltPropLineConfig');
		var hasLineConfig = lineConfig && Object.keys(lineConfig).length > 0;

		// Skip line number sync during lazy loading - it will happen after all batches complete
		// For block collapsibility or line config, defer line number sync until after block init
		// because that's when .lyteCSLine divs are created
		var lineNumberPromise;
		var self = this;
		if (lazyLoading) {
			// Lazy loading: sync will happen in tokenizeAndBuild after batch.done
			lineNumberPromise = Promise.resolve();
		} else if (wrapCode && !blockCollapsible && !hasLineConfig) {
			// Wait for DOM to be fully rendered before measuring line heights
			lineNumberPromise = new Promise(function (resolve) {
				setTimeout(function () {
					self.performLineNumberSync().then(resolve);
				}, 0);
			});
		} else if (!wrapCode) {
			lineNumberPromise = Promise.resolve();
		} else {
			// Block collapsibility or line config enabled - sync will happen after block init
			lineNumberPromise = Promise.resolve();
		}

		lineNumberPromise.then(() => {
			// Typewriter starts *only after* line number sync finishes
			if (enableTypeWriting && !lazyLoading) {
				var div = document.createElement("div");
				div.appendChild(snippet.cloneNode(true));
				var htmlSnippet = div.innerHTML;
				var typeWriter = $L.typeWriter.enable({
					container: container,
					type: 'html',
					htmlSnippet: htmlSnippet,
					rate: 8
				});
				// Execute onTypeWritingComplete callback when typewriting finishes
				typeWriter.then(function () {
					if (self.getMethods('onTypeWritingComplete')) {
						self.executeMethod('onTypeWritingComplete', self);
					}
				});
			}

			// Initialize block collapsibility after everything is rendered
			this.initializeBlockCollapsibility();

			// Apply line configurations
			this.applyLineConfigurations();

			// For block collapsibility with wrapping, sync line numbers AFTER block init
			// because initializeBlockCollapsibility creates the .lyteCSLine divs
			if (wrapCode && blockCollapsible) {
				setTimeout(function () {
					self.performLineNumberSyncWithBlocks();
				}, 0);
			}
		});

	},
	/**
	 * Adjusts the size of the code snippet container based on the height property.
	 * @functionType function adjustSize
	 */
	adjustSize: function () {
		var height = this.getData('ltPropHeight');
		var diffEnabled = this.getData('ltPropEnableDiff');
		var diffView = this.getData('ltPropDiffViewMode');
		var container;

		if (diffEnabled && diffView === 'sideBySide') {
			container = $L('.lyteCSContainerSideBySide', this.$node)[0];
		} else {
			container = $L('.lyteCSContainer', this.$node)[0];
		}

		if (height && container) {
			container.style.height = height;
		}
	},

	/**
	 * Observes changes to the height property and adjusts the size of the code snippet container accordingly.
	 * @functionType function heightObserver
	 */
	heightObserver: function () {
		var height = this.getData('ltPropHeight');
		if (height) {
			this.adjustSize();
		}
	}.observes('ltPropHeight'),

	/**
	 * Retrieves the snippet container element.	
	 * @returns {HTMLElement} The code snippet container element.
	 */
	getSnippetContainer: function () {
		return $L('.lyteCSCodeContainer', this.$node)[0];
	},

	/**
	 * Retrieves the line number container element.
	 * @returns {HTMLElement} The line number container element.
	 */
	getLineNumberContainer: function () {
		return $L('.lyteCSLineNumberContainer', this.$node)[0];
	},

	/**
	 * Checks if the given element is empty (i.e., has no child elements).
	 * @param {HTMLElement} element 
	 * @returns {boolean} true if the element is empty, false otherwise.
	 */
	isEmpty: function (element) {
		return !element.querySelector('*');
	},

	/**
	 * Displays a success message in the message box when the code is copied successfully.
	 * @functionType function displaySuccessMessage
	 */
	displaySuccessMessage: function () {
		var messageBox = this.getMessageBox();

		messageBox.ltProp( 'message', this.getData( 'ltPropCopyMessageOnSuccess' ) );
		messageBox.ltProp( 'type', 'success' );
		messageBox.ltProp( 'show', true );
	},

	/**
	 * Retrieves the message box element.
	 * @returns {HTMLElement} The message box element.
	 */
	getMessageBox: function() {
		return document.getElementById( 'lyteCSMessageBox' );
	},

	/**
	 * Displays a failure message in the message box when the code copy operation fails.
	 * @functionType function displayFailureMessage
	 */
	displayFailureMessage: function() {
		var messageBox = this.getMessageBox();

		messageBox.ltProp('message', this.getData('ltPropCopyMessageOnFailure'));
		messageBox.ltProp('type', 'error');
		messageBox.ltProp('show', true);
	},

	/**
	 * Applies line configurations including colors, comments, and callbacks
	 * @functionType function applyLineConfigurations
	 */
	applyLineConfigurations: function () {
		var lineConfig = this.getData('ltPropLineConfig');
		var codeContainer = this.getSnippetContainer();
		var lineNumberContainer = this.getLineNumberContainer();

		if (!lineConfig || Object.keys(lineConfig).length === 0 || !codeContainer) {
			return;
		}

		// Remove existing line config classes and event listeners
		var existingConfiguredLines = Array.from($L('.lyteCSLineConfigured', codeContainer));
		existingConfiguredLines.forEach(function (line) {
			line.classList.remove('lyteCSLineConfigured');
			line.style.backgroundColor = '';
			line.removeAttribute('data-line-comment');
			line.removeAttribute('title');
		});

		// Remove existing comment indicators from line numbers
		if (lineNumberContainer) {
			var existingIndicators = Array.from($L('.lyteCSCommentIndicator', lineNumberContainer));
			existingIndicators.forEach(function (indicator) {
				indicator.remove();
			});

			var existingConfiguredLineNums = Array.from($L('.lyteCSLineConfigured', lineNumberContainer));
			existingConfiguredLineNums.forEach(function (lineNum) {
				lineNum.classList.remove('lyteCSLineConfigured');
				lineNum.style.backgroundColor = '';
				lineNum.style.cursor = '';
			});
		}

		var component = this;

		// Apply configurations for each line
		for (var lineNum in lineConfig) {
			var config = lineConfig[lineNum];
			var lineElement = $L('.lyteCSLine[lyte-line-number="' + lineNum + '"]', codeContainer)[0];

			if (!lineElement) {
				continue;
			}

			lineElement.classList.add('lyteCSLineConfigured');

			// Apply color
			if (config.backgroundColor) {
				lineElement.style.backgroundColor = config.backgroundColor;
			}
			if (config.color) {
				lineElement.style.color = config.color;
			}

			// Store comment data attribute (but don't show as tooltip)
			if (config.comment) {
				lineElement.setAttribute('data-line-comment', config.comment);
			}

			// // Add click handler if callback is provided
			// if (config.callback && typeof config.callback === 'function') {
			// 	lineElement.style.cursor = 'pointer';
			// 	lineElement.setAttribute('data-has-callback', 'true');

			// 	// Store callback reference and bind click event
			// 	var callback = config.callback;
			// 	var lineNumber = parseInt(lineNum);

			// 	lineElement.addEventListener('click', function(event) {
			// 		if (component.getMethods('onBeforeLineClick')) {
			// 			component.executeMethod('onBeforeLineClick', lineNumber, config, event);
			// 		}

			// 		callback(lineNumber, event);

			// 		if (component.getMethods('onAfterLineClick')) {
			// 			component.executeMethod('onAfterLineClick', lineNumber, config, event);
			// 		}
			// 	});
			// }

			// Handle line number styling and comment indicator
			if (lineNumberContainer) {
				var lineNumElement = $L('.lyteCSLineNumber[lyte-line-number="' + lineNum + '"]', lineNumberContainer)[0];
				if (lineNumElement) {
					lineNumElement.classList.add('lyteCSLineConfigured');

					var addConfigForLineNumber = this.getData('ltPropAddLineConfigForLineNumber');
					if (addConfigForLineNumber) {
						// Apply color
						if (config.color) {
							lineNumElement.style.backgroundColor = config.color;
						}
					}

					// Add comment indicator and click handler if comment exists
					if (config.comment) {
						lineNumElement.style.cursor = 'pointer';
						lineNumElement.setAttribute('data-has-comment', 'true');
						lineNumElement.setAttribute('data-line-comment', config.comment);

						// Create comment indicator icon
						var commentIndicator = document.createElement('span');
						commentIndicator.className = 'lyteCSCommentIndicator';
						commentIndicator.setAttribute('title', 'Click to view comment');
						lineNumElement.appendChild(commentIndicator);

						// Add click handler to show popover with comment
						lineNumElement.addEventListener('click', function (event) {
							event.stopPropagation();
							var clickedLine = event.currentTarget.getAttribute('lyte-line-number');
							var selector = '#' + component.getData('lyteId') + '-line-' + clickedLine;
							var commentText = event.currentTarget.getAttribute('data-line-comment') || '';
							component.showCommentPopover(parseInt(clickedLine), commentText, selector);
						});
					}
				}
			}
		}
	},
	// }.observes('ltPropLineConfig').on('didConnect'),

	/**
	 * Shows a popover with the line comment
	 * @functionType function showCommentPopover
	 * @param {number} lineNumber The line number
	 * @param {string} comment The comment text
	 * @param {string} lineNumSelector The line number selector to anchor the popover
	 */
	showCommentPopover: function (lineNumber, comment, lineNumSelector) {
		var popover = $L('lyte-popover', this.$node)[0];

		if (!popover) {
			console.warn('Popover element not found');
			return;
		}

		// Update popover content with the comment
		this.setData('activeCommentLine', lineNumber);
		this.setData('activeCommentText', comment);

		// Set the origin element for the popover
		popover.ltProp('originElem', lineNumSelector);
		popover.ltProp('show', true);
	},

	/**
	 * Get language-specific block delimiter pairs
	 * @returns {object} Object with opening delimiters as keys and closing delimiters as values
	 */
	getBlockDelimiters: function () {
		var type = this.getData('ltPropType') || 'js';
		var delimiters = {
			'js': { '{': '}', '[': ']', '(': ')' },
			'java': { '{': '}' },
			'css': { '{': '}', '[': ']', '(': ')' },
			'json': { '{': '}', '[': ']' },
			'python': { '[': ']', '(': ')', '{': '}' }, // Python doesn't use braces for blocks but for dicts
			'html': 'tag-based', // HTML uses tag pairs like <h1> and </h1>
			'xml': 'tag-based', // XML uses tag pairs
			'sql': { 'begin': 'end', '(': ')' }, // SQL has BEGIN/END blocks
			'yaml': {}, // YAML uses indentation
			'text': {},
			'lyte': { '{': '}', '[': ']', '(': ')' }
		};

		return delimiters[type] || { '{': '}', '[': ']', '(': ')' };
	},

	/**
	 * Check if the current language uses tag-based blocks (like HTML/XML)
	 * @returns {boolean} True if tag-based, false otherwise
	 */
	isTagBasedLanguage: function () {
		var delimiters = this.getBlockDelimiters();
		return delimiters === 'tag-based';
	},

	/**
	 * Get the matching closing delimiter for an opening delimiter
	 * @param {string} openDelimiter The opening delimiter
	 * @returns {string|null} The matching closing delimiter or null if not found
	 */
	getMatchingClosingDelimiter: function (openDelimiter) {
		var delimiters = this.getBlockDelimiters();
		return delimiters[openDelimiter] || null;
	},

	/**
	 * Get the matching opening delimiter for a closing delimiter
	 * @param {string} closeDelimiter The closing delimiter
	 * @param {string} tagName Optional tag name for HTML/XML matching
	 * @returns {string|null} The matching opening delimiter or null if not found
	 */
	getMatchingOpeningDelimiter: function (closeDelimiter, tagName) {
		var delimiters = this.getBlockDelimiters();

		// For tag-based languages (HTML/XML), return the tag name for matching
		if (delimiters === 'tag-based') {
			// closeDelimiter will be something like '</h1>' or just the tag name
			// We need to extract and return the tag name for matching
			return tagName || closeDelimiter;
		}

		for (var open in delimiters) {
			if (delimiters[open] === closeDelimiter) {
				return open;
			}
		}
		return null;
	},

	/**
	 * Extract tag name from an HTML/XML element
	 * @param {HTMLElement} element The element containing the tag
	 * @returns {string|null} The tag name or null
	 */
	getTagName: function (element) {
		// Look for the tag name in the element or its siblings
		// The structure is typically: < tagName > or </ tagName >
		var text = element.textContent || '';

		// If the element itself contains the tag name
		if (text && text !== '<' && text !== '</' && text !== '>' && text !== '/') {
			return text.trim();
		}

		// Check next sibling for tag name
		var next = element.nextSibling;
		while (next) {
			if (next.nodeType === 3) { // Text node
				var nodeText = next.textContent.trim();
				if (nodeText && nodeText !== '>') {
					return nodeText;
				}
			} else if (next.nodeType === 1) { // Element node
				var elemText = next.textContent.trim();
				if (elemText && elemText !== '>') {
					return elemText;
				}
				if (next.hasAttribute('lyte-block-start') || next.hasAttribute('lyte-block-end')) {
					break;
				}
			}
			next = next.nextSibling;
		}

		return null;
	},

	/**
	 * Initialize block collapsibility after code is built
	 */
	initializeBlockCollapsibility: function () {
		var blockCollapsible = this.getData('ltPropBlockCollapsible');

		var container = this.getSnippetContainer();
		if (!container) {
			return;
		}

		// Small delay to ensure DOM is fully rendered
		setTimeout(() => {
			if (blockCollapsible) {
				this.initializeBlocksFromBuilder();
			}
		}, 100);
	},

	/**
	 * Initialize blocks from blockData passed by builder
	*/
	initializeBlocksFromBuilder: function () {
		var blockData = this.getData('blockData');
		var container = this.getSnippetContainer();

		if (!container || !blockData || Object.keys(blockData).length === 0) {
			return;
		}

		var lineNumberContainer = this.getLineNumberContainer();
		var lineNumbers = null;
		var lineNumberMap = {};

		// Get cached line numbers and build lookup map for O(1) access
		if (lineNumberContainer) {
			lineNumbers = this.getLineNumberElements();
			for (var i = 0; i < lineNumbers.length; i++) {
				var lineNum = lineNumbers[i].getAttribute('lyte-line-number');
				lineNumberMap[lineNum] = lineNumbers[i];
			}
		}

		// Pre-bind once
		var toggleHandler = this.toggleBlock.bind(this);

		// Process only collapsible blocks
		Object.keys(blockData).forEach((blockId) => {
			var blockInfo = blockData[blockId];

			if (!blockInfo.isCollapsible) {
				return;
			}

			this.addCollapseControl(
				blockInfo.startLine,
				blockInfo.endLine,
				blockId,
				blockInfo.element,
				lineNumbers,
				toggleHandler,
				lineNumberMap
			);
		});
	},

	addCollapseControl: function (
		startLine,
		endLine,
		blockId,
		openElement,
		lineNumbers,
		toggleHandler,
		lineNumberMap
	) {
		var container = this.getSnippetContainer();
		var lineNumberContainer = this.getLineNumberContainer();
		var showLineNumber = this.getData('ltPropShowLineNumber');

		// ---- FAST PATH : No line numbers ----
		if (!showLineNumber || !lineNumberContainer) {
			if (!openElement) { return; }

			var collapseBtn = document.createElement('span');
			collapseBtn.className = 'lyteCSBlockCollapseBtn';
			collapseBtn.textContent = '−';
			collapseBtn.setAttribute('lyte-block-id', blockId);
			collapseBtn.setAttribute('title', 'Click to collapse/expand block');
			collapseBtn.onclick = toggleHandler;

			openElement.parentNode.insertBefore(collapseBtn, openElement);
			return;
		}

		// Use provided cache or get from cached data
		if (!lineNumbers) {
			lineNumbers = this.getLineNumberElements();
		}

		var blockDataInfo = this.getData('blockData')[blockId];
		var targetLineNumber = startLine;

		// HTML multi-line opening tag handling
		if (
			blockDataInfo &&
			blockDataInfo.type === '<' &&
			blockDataInfo.openingTagEndLine &&
			blockDataInfo.openingTagStartLine !== blockDataInfo.openingTagEndLine
		) {
			targetLineNumber = blockDataInfo.openingTagEndLine;
		}

		// Use map for O(1) lookup if provided, otherwise use array index
		var targetLineElement = lineNumberMap ? lineNumberMap[targetLineNumber] : lineNumbers[targetLineNumber - 1];

		if (!targetLineElement) {
			return;
		}

		// Avoid query – check directly
		for (var i = 0; i < targetLineElement.children.length; i++) {
			if (targetLineElement.children[i].classList.contains('lyteCSBlockCollapseBtn')) {
				return; // already exists
			}
		}

		var collapseBtn = document.createElement('span');
		collapseBtn.className =
			'lyteCSBlockCollapseBtn lyteCSBlockCollapseBtnInGutter';
		collapseBtn.textContent = '−';
		collapseBtn.setAttribute('lyte-block-id', blockId);
		collapseBtn.setAttribute('title', 'Click to collapse/expand block');
		collapseBtn.onclick = toggleHandler;

		targetLineElement.style.position = 'relative';
		targetLineElement.appendChild(collapseBtn);
	},

	/**
	 * Change the visibility of line numbers based on folding state
	 * @param {boolean} folded 
	 */
	syncLineNumbersWithFolding: function (folded, startLine, endLine, blockData) {
		var lineNumberContainer = this.getLineNumberContainer();

		// Determine which line to start hiding from
		var hideStartLine = startLine;

		if (blockData.type === '<') {
			// For HTML/XML tags with multi-line opening tag, start hiding after the opening tag closes
			if (blockData.openingTagEndLine && blockData.openingTagStartLine !== blockData.openingTagEndLine) {
				hideStartLine = blockData.openingTagEndLine;
			}
		}

		// Hide/show lines from the line after opening tag/bracket to the line before closing bracket
		for (var i = hideStartLine + 1; i <= endLine; i++) {
			var line = $L('.lyteCSLineNumber[lyte-line-number="' + i + '"]', lineNumberContainer)[0];

			if (line) {
				if (!folded) {
					line.classList.add('lyteCSHideLine');
				}
				else {
					line.classList.remove('lyteCSHideLine');
				}
			}
		}

	},
	foldBlock: function (blockId) {

		var blockInfo = this.getData('blockData')[blockId];
		var tagBased = this.isTagBasedLanguage();
		if (!blockInfo) {
			console.error('Block info not found for blockId:', blockId);
			return;
		}

		var startLine = blockInfo.startLine;
		var endLine = blockInfo.endLine;

		var codeContainer = this.getSnippetContainer();
		var foldPlaceholder = this.getData('ltPropBlockFoldSummary');

		// Add folded indicator after the opening bracket
		var foldedSpan = document.createElement('span');
		foldedSpan.className = 'lyteCSBlockFolded';
		foldedSpan.textContent = ' ' + foldPlaceholder + ' ';
		foldedSpan.setAttribute('lyte-block-id', blockId);

		//Get the folded block
		var foldedBlock = $L('.lyteCSBlock[lyte-block-id="' + blockId + '"]', codeContainer)[0];
		var foldedBlockContent = foldedBlock.children;
		var lineCount = foldedBlockContent.length;

		// Find the opening bracket and add the indicator after it
		var endLineElement = $L('.lyteCSLine[lyte-line-number="' + (endLine) + '"]', codeContainer)[0];
		var startLineElement = $L('.lyteCSLine[lyte-line-number="' + (startLine) + '"]', codeContainer)[0];

		// For HTML/XML tags, place after the closing >
		if (tagBased) {
			// Add collapsible button at the openingTagEndLine
			var openingTagEndLineElement = $L('.lyteCSLine[lyte-line-number="' + (blockInfo.openingTagEndLine + 1) + '"]', codeContainer)[0];
			var openingTagEndLineSpans = Array.from($L('span', openingTagEndLineElement));
			var endLine = blockInfo.endLine;
			var endLineElement = $L('.lyteCSLine[lyte-line-number="' + (endLine) + '"]', codeContainer)[0];
			var endLineSpans = Array.from($L('span', endLineElement));
			//Create dummy tag to add after folding
			var openingTagStart = blockInfo.openingTagStartLine;
			var openingTagEnd = blockInfo.openingTagEndLine;

			startLine = openingTagEnd; //To hide the correct lines

			if (openingTagStart !== openingTagEnd) {
				lineNumber = openingTagEnd + 1;
				openingTagEndLineElement = $L('.lyteCSLine[lyte-line-number="' + (openingTagEnd) + '"]', codeContainer)[0];
				openingTagEndLineElement.setAttribute('lyte-folded', '');
				var dummyElement = openingTagEndLineElement.cloneNode(true);
				var dummySpans = Array.from($L('span', dummyElement));
				var previousSibling = openingTagEndLineElement.previousSibling;
				var startElement = openingTagEndLineElement;

			} else {
				lineNumber = startLine;
				startLineElement.setAttribute('lyte-folded', '');
				var dummyElement = startLineElement.cloneNode(true);
				var dummySpans = Array.from($L('span', dummyElement));
				var startElement = startLineElement;
			}

			// Remove everything after the opening tag closing bracket
			for (var i = 0; i < dummySpans.length; i++) {
				var span = dummySpans[i];
				if (span.getAttribute('lyte-block-start') === null && span.getAttribute('lyte-block-end') === null && span.textContent === '>') {
					// Remove siblings after the closing bracket
					var nextSibling;
					while ((nextSibling = span.nextSibling)) {
						dummyElement.removeChild(nextSibling);
					}
					break;
				}
			}

			dummyElement.appendChild(foldedSpan);

			// Append end line content starting from the closing tag
			var foundBlockEnd = false;
			for (var i = 0; i < endLineSpans.length; i++) {
				var span = endLineSpans[i];
				// Flag when we reach the closing tag marker
				if (span.getAttribute('lyte-block-end') !== null) {
					foundBlockEnd = true;
				}
				// Clone and append spans from closing tag onward
				if (foundBlockEnd) {
					dummyElement.appendChild(span.cloneNode(true));
				}
			}
			dummyElement.setAttribute('id', ("dummy" + blockId));

			dummyElement.setAttribute('lyte-line-number', ("dummy" + lineNumber));



		} else {
			// check here latest
			startLineElement.setAttribute('lyte-folded', '');
			var dummyElement = startLineElement.cloneNode(true);
			var startLineSpans = Array.from($L('span', dummyElement));
			var noOfSpans = startLineSpans.length;
			for (var i = 0; i < noOfSpans; i++) {
				var span = startLineSpans[i];
				var spanBlockId = span.getAttribute('lyte-block-id');
				if (span.getAttribute('lyte-block-start') !== null && spanBlockId === blockId) {
					// Remove everything after the opening bracket
					while (span.nextSibling) {
						span.parentNode.removeChild(span.nextSibling);
					}
					break;
				}
			};



			var endLineElementDummy = endLineElement.cloneNode(true);

			//for end string the block id will be required to identify the correct closing bracket
			var endLineSpans = Array.from($L('span', endLineElementDummy));

			for (var i = 0; i < endLineSpans.length; i++) {
				var span = endLineSpans[i];
				//keep all the spans after the closing bracket
				var spanBlockId = span.getAttribute('lyte-block-id');
				if (span.getAttribute('lyte-block-end') !== null && spanBlockId === blockId) {
					// Remove everything before the closing bracket
					while (span.previousSibling) {
						span.parentNode.removeChild(span.previousSibling);
					}
					break;
				}
			}
			dummyElement.appendChild(foldedSpan);
			var noOfChildren = endLineElementDummy.childNodes.length;
			var children = Array.from(endLineElementDummy.childNodes);
			for (var i = 0; i < noOfChildren; i++) {
				var node = children[i];
				dummyElement.appendChild(node);
			}
			dummyElement.setAttribute('id', ("dummy" + blockId));
			var lineNumber = dummyElement.getAttribute('lyte-line-number');
			var startElement = startLineElement

		}
		if (blockInfo.precedesOpening) {
			endLineElement.classList.add('lyteCSHideLine');
		}
		if (blockInfo.followsClosing) {
			startLineElement.classList.add('lyteCSHideLine');
		}

		var openingTagEndFound = false;
		// Collapse the block - hide everything from startLine+1 through endLine (inclusive)
		for (var i = 0; i < lineCount; i++) {
			var line = foldedBlockContent[i];
			if (tagBased) {
				if (line.getAttribute('lyte-line-number') == (blockInfo.openingTagEndLine)) {
					openingTagEndFound = true;
				}
				if (openingTagEndFound) {
					line.classList.add('lyteCSHideLine');
				}
			} else {
				if (line.classList.contains('lyteCSLine')) {
					line.classList.add('lyteCSHideLine');
				}
				else {
					if (line.getAttribute('lyte-block-id') === blockId) {
						var grandChildren = line.children;
						for (var j = 0; j < grandChildren.length; j++) {
							var grandChild = grandChildren[j];
							if (grandChild.classList.contains('lyteCSLine')) {
								grandChild.classList.add('lyteCSHideLine');
							}
						}
					} else {
						line.classList.add('lyteCSHideLine');
					}
				}
			}
		}
		if (startElement && startElement.previousSibling) {
			_lyteUiUtils.insertBefore(startElement, dummyElement);
		} else if (startElement.parentNode) {
			// var blockElement = $L('.lyteCSBlock[lyte-block-id="' + blockId + '"]', codeContainer)[0];
			// _lyteUiUtils.appendChild(blockElement, dummyElement);
			_lyteUiUtils.insertBefore(startElement.parentNode, dummyElement);
		}
		//Do something here to add dummy element
		blockInfo.folded = true;
	},
	unfoldBlock: function (blockId) {
		var blockInfo = this.getData('blockData')[blockId];

		if (!blockInfo) {
			console.error('Block info not found for blockId:', blockId);
			return;
		}

		var codeContainer = this.getSnippetContainer();

		//Get the folded block
		var foldedBlock = $L('.lyteCSBlock[lyte-block-id="' + blockId + '"]', codeContainer)[0];
		// ('id', ("dummy" + blockId));
		var dummyElement = document.getElementById("dummy" + blockId);
		if (dummyElement) {
			dummyElement.remove();
		}
		var foldedBlockContent = foldedBlock.children;
		var lineCount = foldedBlockContent.length;

		// Expand the block - show everything from startLine+1 through endLine (inclusive)
		for (var i = 0; i < lineCount; i++) {
			var blockChild = foldedBlockContent[i];
			if (blockChild.classList.contains('lyteCSLine')) {
				blockChild.classList.remove('lyteCSHideLine');
			} else {
				if (blockChild.getAttribute('lyte-block-id') === blockId) {
					var grandChildren = blockChild.children;
					for (var j = 0; j < grandChildren.length; j++) {
						var grandChild = grandChildren[j];
						if (grandChild.classList.contains('lyteCSLine')) {
							grandChild.classList.remove('lyteCSHideLine');
						}
					}
				} else {
					blockChild.classList.remove('lyteCSHideLine');
				}
			}
		}


		var indStartLine = blockInfo.startLine;
		if (blockInfo.type === '<' && indStartLine !== blockInfo.openingTagEndLine) {
			indStartLine = blockInfo.openingTagEndLine;
		}
		var startLineElement = $L('.lyteCSLine[lyte-line-number="' + (indStartLine) + '"]', codeContainer)[0];
		if (startLineElement) {
			startLineElement.removeAttribute('lyte-folded');
		}

		//Maintain smallIndex, largeIndex to hide the folded blocks within the expanded block

		//Look for any folded block between startLine and endLine using block data
		//Prevent them from expanding if they are folded
		var foldedIndicators = Array.from($L('.lyteCSBlockFolded', codeContainer));


		//Hide already hidden lines within the expanded block
		if (foldedIndicators.length > 0) {
			for (var k = 0; k < foldedIndicators.length; k++) {
				var indicator = foldedIndicators[k];
				var indBlockId = indicator.getAttribute('lyte-block-id');
				if (indBlockId !== blockId) {
					var indBlockInfo = this.getData('blockData')[indBlockId];
					var indStartLine = indBlockInfo.startLine;
					var indEndLine = indBlockInfo.endLine;
					var indStartTagEndLine = indBlockInfo.openingTagEndLine;
					var lineNumberContainer = this.getLineNumberContainer();
					// For HTML/XML tags, adjust start line to end of opening tag
					if (indBlockInfo.type === '<' && indStartLine !== indStartTagEndLine) {
						indStartLine = indStartTagEndLine;
					}
					if (indBlockInfo.folded) {
						for (var m = indStartLine + 1; m <= indEndLine; m++) {
							var lineNumberSpan = $L('.lyteCSLineNumber[lyte-line-number="' + (m) + '"]', lineNumberContainer)[0];
							// hide the lines that are hidden due to folding
							if (lineNumberSpan) {
								lineNumberSpan.classList.add('lyteCSHideLine');
							}

						}
					}
				}
			}

		}

		// Remove folded indicator
		var foldedIndicator = $L('.lyteCSBlockFolded[lyte-block-id="' + blockId + '"]', codeContainer)[0];
		if (foldedIndicator) {
			foldedIndicator.remove();
		}
		if (blockInfo.precedesOpening) {
			var endLineElement = $L('.lyteCSLine[lyte-line-number="' + (blockInfo.endLine) + '"]', codeContainer)[0];
			endLineElement.classList.remove('lyteCSHideLine');
		}
		if (blockInfo.followsClosing) {
			startLineElement.classList.remove('lyteCSHideLine');
		}

		blockInfo.folded = false;
	},
	/**
	 * Toggle expand/collapse state of a block (line-based)
	 */
	toggleBlock: function (event) {
		var btn = event.target;
		var blockId = btn.getAttribute('lyte-block-id');
		var blockInfo = this.getData('blockData')[blockId];

		if (!blockInfo) {
			console.error('Block info not found for blockId:', blockId);
			return;
		}

		var startLine = blockInfo.startLine;
		var endLine = blockInfo.endLine;
		var folded = blockInfo.folded || false;

		this.syncLineNumbersWithFolding(folded, startLine, endLine, blockInfo);
		if (!folded) {
			this.foldBlock(blockId);
			btn.textContent = '+';
		} else {
			this.unfoldBlock(blockId);
			btn.textContent = '−';
		}
		// Update line numbers if needed
		this.syncLineNumbers();
	},



	actions: {
		/**
		* This action will be called when the code snippet container is scrolled.
		* @functionType action alignCodeAndLineContainer
		* @param {Event} event The scroll event triggered by the code snippet container.
		*/
		alignCodeAndLineContainer: function( event ) {
			var codeContainer = event.target,
				scrollPosition = codeContainer.scrollTop,
			showLineNumber = this.getData( 'ltPropShowLineNumber' );

			if( !showLineNumber ) {
				return ;
			}

			this.getLineNumberContainer().scrollTop = scrollPosition;
		},

		/**
		 * This action is triggered when the copy button is clicked.
		 * @functionType action copyCode
		 */
		copyCode: function () {
			/**
			 * This callback is fired before the code is copied.
			 * @method onBeforeCopy
			* @author anjima.santhosh @zohocorp.com
			 * @version 3.101.0
			*/
			if (this.getMethods('onBeforeCopy')) {
				this.executeMethod('onBeforeCopy', this);
			}
			var messagePreview = this.getData('ltPropCopyMessagePreview');
			// var text = this.getData('ltPropCode') || '';
			var text = this.$node.querySelector('.lyteCSCodeContainer').innerText || '';
			var that = this;
			var isLoadingLazily = this.getData('isLoadingLazily');
			var isFoldingEnabled = this.getData('ltPropBlockCollapsible');
			var isDiffEnabled = this.getData('ltPropEnableDiff');
			if (isLoadingLazily || isFoldingEnabled) {
				var text = this.getData('ltPropCode') || '';
			}
			// In diff side-by-side mode, copy from the new panel
			if (isDiffEnabled && this.getData('ltPropDiffViewMode') === 'sideBySide') {
				var newPanel = $L('.lyteCSPanelNew .lyteCSCodeContainer', this.$node)[0];
				if (newPanel) {
					text = newPanel.innerText || '';
				}
			} else if (isDiffEnabled) {
				// In inline diff mode, copy new code
				text = this.getData('ltPropCode') || '';
			}
			if (_lyteUiUtils.copy2clip) {
				_lyteUiUtils.copy2clip(text.replace(/&/g, '&amp;').replace(/\"/g, "&quot;").replace(/\'/g, "&#39;").replace(/</g, '&lt;').replace(/>/g, '&gt;'),
					function () {
						if (messagePreview) {
							var messageBox = document.getElementById('lyteCSMessageBox');
							messageBox.ltProp('message', that.getData('ltPropCopyMessageOnSuccess'));
							messageBox.ltProp('type', 'success');
							messageBox.ltProp('show', true);
						}
					},
					function () {
						if (messagePreview) {
							var messageBox = document.getElementById('lyteCSMessageBox');
							messageBox.ltProp('message', that.getData('ltPropCopyMessageOnFailure'));
							messageBox.ltProp('type', 'error');
							messageBox.ltProp('show', true);
						}
				} )
			}
			else {
				navigator.clipboard.writeText(text).then(function () {
					if (messagePreview) {
						that.displaySuccessMessage();
					}
					}, function (err) {
					if (messagePreview) {
						that.displayFailureMessage();
					}
				});
			}
			/**
			 * This callback is fired after the code is copied.
			 * @method onAfterCopy
			 * @author anjima.santhosh@zohocorp.com
			 * @version 3.117.0
			*/
			if (this.getMethods('onAfterCopy')) {
				this.executeMethod('onAfterCopy', this);
			}
		},

		/**
		 * Toggles the diff view between 'inline' and 'sideBySide'.
		 * @functionType action toggleDiffView
		 */
		toggleDiffView: function (event) {
			var currentView = this.getData('ltPropDiffViewMode');
			this.setData('ltPropDiffViewMode', currentView === 'inline' ? 'sideBySide' : 'inline');
			console.log('Diff view toggled to:', this.getData('ltPropDiffViewMode'));
		},

		/**
		 * Synchronizes scroll position between side-by-side diff panels.
		 * @functionType action syncSideBySideScroll
		 * @param {Event} event The scroll event
		 * @param {string} panel The panel that triggered the scroll ('old' or 'new')
		 */
		syncSideBySideScroll: function (event, panel) {
			if (this.getData('_isSyncingScroll')) {
				return;
			}

			this.setData('_isSyncingScroll', true);

			var source = event.target;
			var targetClass = panel === 'old' ? '.lyteCSPanelNew' : '.lyteCSPanelOld';
			var targetPanel = $L(targetClass + ' .lyteCSContainer', this.$node)[0];

			if (targetPanel) {
				targetPanel.scrollTop = source.scrollTop;
				targetPanel.scrollLeft = source.scrollLeft;
			}

			var that = this;
			requestAnimationFrame(function () {
				that.setData('_isSyncingScroll', false);
			});
		}
	},

	/**
	 * Handles window resize events to re-synchronize line numbers when wrapping is enabled.
	 * This is important because window resizing can change how lines wrap.
	 * @functionType function handleResize
	 */
	handleResize: function () {
		var wrapCode = this.getData('ltPropWrapCode');
		var diffEnabled = this.getData('ltPropEnableDiff');
		var diffView = this.getData('ltPropDiffViewMode');
		var buildConfig = this.data.buildConfig || {};
		var lineConfigured = buildConfig.lineConfigured;

		if (lineConfigured) {
			// Line config mode
			if (diffEnabled) {
				clearTimeout(this._resizeTimeout);
				var self = this;
				this._resizeTimeout = setTimeout(function () {
					// For diff mode, sync diff line numbers
					var mode = (diffView === 'sideBySide') ? 'sideBySide' : 'inline';
					self._syncDiffLineNumbersOnResize(mode);
				});
			} else {
				clearTimeout(this._resizeTimeout);
				var self = this;
				this._resizeTimeout = setTimeout(function () {
					self.syncLineNumbers();
				});
			}
		} else {
			if (wrapCode) {
				// Debounce the resize event to avoid too many calculations
				clearTimeout(this._resizeTimeout);
				var self = this;
				this._resizeTimeout = setTimeout(function () {
					// For non-diff mode, sync regular line numbers
					self.syncLineNumbers();

				}, 150);
			}
		}
	},

	/**
	 * Syncs diff line numbers on resize without the wrapCode check (already verified in handleResize).
	 * @param {string} mode 'inline' or 'sideBySide'
	 */
	_syncDiffLineNumbersOnResize: function (mode) {
		var self = this;
		requestAnimationFrame(function () {
			setTimeout(function () {
				if (mode === 'inline') {
					self._syncDiffInlineLineNumbers();
				} else if (mode === 'sideBySide') {
					self._syncDiffSideBySideLineNumbers();
				}
			}, 50);
		});
	},

	buildBlockPositionCache: function () {
		// Don't build cache while lazy loading is still in progress
		if (this.getData('isLoadingLazily')) {
			return;
		}

		var blockData = this.getData('blockData');
		var container = this.getSnippetContainer();

		if (!container) { return; }

		var lineMap = this.getData('lineMap');
		var blocks = this.getData('blockPositions');

		// Pre-fetch all line elements once instead of querying per block
		var allLines = Array.from($L('.lyteCSLine', container));
		var lineElementMap = {};
		for (var i = 0; i < allLines.length; i++) {
			var ln = allLines[i].getAttribute('lyte-line-number');
			lineElementMap[ln] = allLines[i];
		}

		for (var blockId in blockData) {
			var block = blockData[blockId];
			if (!block || block.folded) { continue; }

			// Use cached map instead of DOM query for each block
			var startEl = lineElementMap[block.startLine];

			var endEl = lineElementMap[block.endLine];
			blocks.push({
				blockId: blockId,
				startLine: block.startLine,
				endLine: block.endLine,
				startEl: startEl,
				endEl: endEl,
				startTop: startEl.offsetTop,
				endBottom: endEl.offsetTop + endEl.offsetHeight
			});
		}

		// Sort outer → inner
		blocks.sort((a, b) => a.startLine - b.startLine);
		this.setData('blockPositions', blocks);
	},
	/**
	 * Handles sticky scroll events for the code snippet wrapper.
	 * Shows the opening line of the current block at the top when scrolling.
	 * @functionType function handleStickyScroll
	 * @param {Event} event The scroll event
	 */
	handleStickyScroll: function (event) {

		// Stop scrolling when it reaches the end of the code snippet

		if (this._scrollTicking) { return; }
		this._scrollTicking = true;

		requestAnimationFrame(() => {
			this._scrollTicking = false;
			var codeContainer = this.getSnippetContainer();
			var wrapper = event.target;
			// The scrolling should be done based on the 
			var scrollTop = wrapper.scrollTop;
			var maxScroll = wrapper.scrollHeight - wrapper.clientHeight;

			// Prevent scrolling beyond the top
			if (scrollTop < 0) {
				wrapper.scrollTop = 0;
				return;
			}

			// Prevent scrolling beyond the end
			if (scrollTop > maxScroll) {
				wrapper.scrollTop = maxScroll;
				return;
			}

			var stickyBlocks = [];
			var blocks = this.getData('blockPositions');
			// var blocks = this._blockPositions;

			for (var i = 0; i < blocks.length; i++) {
				var b = blocks[i];
				if (scrollTop >= b.startTop && scrollTop < b.endBottom) {
					stickyBlocks.push(b);
				}
			}

			this.updateStickyUI(stickyBlocks);

			// Sync sticky line number column width with actual line number container
			// Done after updateStickyUI so DOM nodes are current after any re-render
			var stickyLineNumberContainer = $L('.lyteCodeSnippetStickyLineNumber', this.$node)[0];
			var lineNumberContainer = this.getLineNumberContainer();
			if (stickyLineNumberContainer && lineNumberContainer) {
				stickyLineNumberContainer.style.width = lineNumberContainer.offsetWidth + 'px';
				stickyLineNumberContainer.style.boxSizing = 'border-box';
			}
		});
	},

	updateStickyUI: function (stickyBlocks) {
		if (stickyBlocks.length > 0) {
			this.setData('showStickyContainer', true);
		} else {
			this.setData('showStickyContainer', false);
		}
		var stickyCodeContainer = $L('.lyteCodeSnippetStickyContainer', this.$node)[0];
		var stickyLineNumberContainer = $L('.lyteCodeSnippetStickyLineNumber', this.$node)[0];
		var lineNumberContainer = this.getLineNumberContainer();

		// var sampleArr= [ { this line have two bloacks starting, show it in sticky container only once
		var key = stickyBlocks.map(b => b.blockId).join(',');
		if (key === this._lastStickyKey) { return; }
		this._lastStickyKey = key;
		if (!stickyBlocks.length) {
			if (stickyCodeContainer) {
				stickyCodeContainer.classList.remove('show');
			}
			if (stickyLineNumberContainer) {
				stickyLineNumberContainer.classList.remove('show');
			}
			return;
		}
		if (stickyCodeContainer) {
			stickyCodeContainer.classList.add('show');
			stickyCodeContainer.innerHTML = '';
		}
		if (stickyLineNumberContainer) {
			stickyLineNumberContainer.classList.add('show');
			// Build once per change (not per scroll tick)
			stickyLineNumberContainer.innerHTML = '';
		}

		// Pre-build line number lookup map for O(1) access
		var lnElMap = {};
		if (lineNumberContainer) {
			var allLineNumbers = this.getLineNumberElements();
			for (var j = 0; j < allLineNumbers.length; j++) {
				var lineNum = allLineNumbers[j].getAttribute('lyte-line-number');
				lnElMap[lineNum] = allLineNumbers[j];
			}
		}

		// Track added lines to avoid duplicates when multiple blocks start on same line
		var addedLines = {};

		for (var i = 0; i < stickyBlocks.length; i++) {
			var b = stickyBlocks[i];
			var lineEl = b.startEl;
			if (!lineEl) { continue; }

			// Only add line if not added earlier
			if (addedLines[b.startLine]) {
				continue;
			}
			addedLines[b.startLine] = true;

			// Sticky code line
			var codeDiv = document.createElement('div');
			codeDiv.className = 'lyteCodeSnippetStickyLine';
			codeDiv.innerHTML = lineEl.innerHTML;
			stickyCodeContainer.appendChild(codeDiv);

			// Sticky line number - use map for O(1) lookup
			var lnEl = lnElMap[b.startLine];

			if (lnEl) {
				var lnDiv = lnEl.cloneNode(true);
				var btn = lnDiv.querySelector('.lyteCSBlockCollapseBtn');
				if (btn) { btn.onclick = this.toggleBlock.bind(this); }
				stickyLineNumberContainer.appendChild(lnDiv);
			}
		}
	},
	/**
	 * Observes changes to the wrap code property and re-synchronizes line numbers accordingly.
	 * @functionType function wrapCodeObserver
	 */
	wrapCodeObserver: function () {
		var wrapCode = this.getData('ltPropWrapCode');
		var codeContainer = this.getSnippetContainer();

		if (codeContainer) {
			if (wrapCode) {
				// Apply wrap styling
				this.syncLineNumbers();
			}
		}
	}.observes('ltPropWrapCode').on('didConnect'),

	// ===================== DIFF METHODS =====================

	/**
	 * Converts ltPropDiffLines array to a lineHighlightMap object.
	 * @functionType function buildLineHighlightMap
	 * @returns {Object} Map of lineNum -> { type, color, borderLeft }
	 */
	buildLineHighlightMap: function () {
		var diffLines = this.getData('ltPropDiffLines');
		var customStyles = this.getData('ltPropDiffCustomStyles');
		var map = {};

		if (!diffLines || diffLines.length === 0) {
			return map;
		}

		for (var i = 0; i < diffLines.length; i++) {
			var entry = diffLines[i];
			var lineNum = entry.line;
			var type = entry.type || 'added';

			var highlight = { type: type };

			// Check if it's a custom type with user-defined styles
			if (type !== 'added' && type !== 'removed' && type !== 'modified') {
				if (entry.color) {
					highlight.color = entry.color;
				}
				if (entry.borderLeft) {
					highlight.borderLeft = entry.borderLeft;
				}
				// Also check custom styles config
				if (customStyles && customStyles[type]) {
					if (!highlight.color && customStyles[type].background) {
						highlight.color = customStyles[type].background;
					}
					if (!highlight.borderLeft && customStyles[type].borderLeft) {
						highlight.borderLeft = customStyles[type].borderLeft;
					}
				}
			}

			map[lineNum] = highlight;
		}

		return map;
	},

	/**
	 * Main diff orchestrator. Determines auto vs manual mode and inline vs side-by-side.
	 * @functionType function tokenizeAndBuildDiff
	 */
	tokenizeAndBuildDiff: function () {
		var self = this;

		// Defer to allow template lyte-if conditions to render diff containers
		setTimeout(function () {
			self._executeDiffBuild();
		}, 0);
	},

	/**
	 * Internal: executes diff build after DOM containers are available.
	 */
	_executeDiffBuild: function () {
		var code = this.getData('ltPropCode');
		var oldCode = this.getData('ltPropOldCode');
		var diffView = this.getData('ltPropDiffViewMode');
		var diffLines = this.getData('ltPropDiffLines');

		// Clean up existing content
		this.removeBuiltDiff();

		if (oldCode) {
			// Auto diff mode: compute diff from old and new code
			var diffResult = $L.snippets.diff.computeDiff(oldCode, code);
			this.setData('_diffResult', diffResult);

			if (diffView === 'sideBySide') {
				this.buildSideBySideDiffView(diffResult);
			} else {
				this.buildInlineDiffView(diffResult);
			}
		} else if (diffLines && diffLines.length > 0) {
			// Manual mode: use user-provided line highlights
			var lineHighlightMap = this.buildLineHighlightMap();
			this.setData('_lineHighlightMap', lineHighlightMap);
			this.buildManualInlineDiffView(code, lineHighlightMap);
		}
	},

	/**
	 * Builds manual inline diff view using user-provided line highlight data.
	 * @param {string} code The code to display
	 * @param {Object} lineHighlightMap Map of lineNum -> highlight info
	 */
	buildManualInlineDiffView: function (code, lineHighlightMap) {
		if (!code) {
			return;
		}

		var type = this.getData('ltPropType') || 'js';
		var showGutter = this.getData('ltPropShowDiffGutter');

		var builder = $L.snippets.getBuilder(type, code);
		var options = {
			specificIndent: false,
			lazyLoading: false,
			diffData: { diffEnabled: true, lineHighlightMap: lineHighlightMap },
			startLineNumber: this.getData('ltPropStartLineNumber')
		};
		this.setData('buildConfig', options);

		var result = builder.build(options);

		// Build dual line numbers (all lines are sequential for manual mode)
		var lineCount = result.lineCount;
		var lineNums = [];
		for (var i = 1; i <= lineCount; i++) {
			lineNums.push(i);
		}
		this.buildDiffLineNumbers(lineNums, 'old');
		this.buildDiffLineNumbers(lineNums, 'new');

		// Build gutter marks from lineHighlightMap
		if (showGutter) {
			var gutterMarks = [];
			for (var j = 1; j <= lineCount; j++) {
				var entry = lineHighlightMap[j];
				if (entry) {
					switch (entry.type) {
						case 'added': gutterMarks.push('+'); break;
						case 'removed': gutterMarks.push('-'); break;
						case 'modified': gutterMarks.push('~'); break;
						default: gutterMarks.push(' '); break;
					}
				} else {
					gutterMarks.push(' ');
				}
			}
			this.buildDiffGutter(gutterMarks);
		}

		// Append snippet
		var container = this.getSnippetContainer();
		container.appendChild(result.snippet);

		this.adjustSize();
		this.syncDiffLineNumbers('inline');
	},

	/**
	 * Builds auto inline diff view from computed diff result.
	 * Shows merged view with dual line number columns and optional gutter.
	 * @param {Array} diffResult Computed diff entries
	 */
	buildInlineDiffView: function (diffResult) {
		var type = this.getData('ltPropType') || 'js';
		var showGutter = this.getData('ltPropShowDiffGutter');

		// Build merged code from diff entries
		var mergedLines = [];
		var lineHighlightMap = {};
		var oldLineNums = [];
		var newLineNums = [];
		var gutterMarks = [];

		for (var i = 0; i < diffResult.length; i++) {
			var entry = diffResult[i];
			var mergedLineNum = mergedLines.length + 1;

			switch (entry.type) {
				case 'unchanged':
					mergedLines.push(entry.newContent);
					lineHighlightMap[mergedLineNum] = { type: 'unchanged' };
					oldLineNums.push(entry.oldLineNum);
					newLineNums.push(entry.newLineNum);
					gutterMarks.push(' ');
					break;

				case 'removed':
					mergedLines.push(entry.oldContent);
					lineHighlightMap[mergedLineNum] = { type: 'removed' };
					oldLineNums.push(entry.oldLineNum);
					newLineNums.push(null);
					gutterMarks.push('-');
					break;

				case 'added':
					mergedLines.push(entry.newContent);
					lineHighlightMap[mergedLineNum] = { type: 'added' };
					oldLineNums.push(null);
					newLineNums.push(entry.newLineNum);
					gutterMarks.push('+');
					break;

				case 'modified':
					// Show old line as removed
					mergedLines.push(entry.oldContent);
					lineHighlightMap[mergedLineNum] = { type: 'removed' };
					oldLineNums.push(entry.oldLineNum);
					newLineNums.push(null);
					gutterMarks.push('-');

					// Show new line as added
					mergedLineNum = mergedLines.length + 1;
					mergedLines.push(entry.newContent);
					lineHighlightMap[mergedLineNum] = { type: 'added' };
					oldLineNums.push(null);
					newLineNums.push(entry.newLineNum);
					gutterMarks.push('+');
					break;
			}
		}

		var mergedCode = mergedLines.join('\n');

		// Build tokenized snippet with diff highlights
		var builder = $L.snippets.getBuilder(type, mergedCode);
		var options = {
			specificIndent: false,
			lazyLoading: false,
			diffData: { diffEnabled: true, lineHighlightMap: lineHighlightMap },
			startLineNumber: this.getData('ltPropStartLineNumber')
		};
		this.setData('buildConfig', options);

		var result = builder.build(options);

		// Build dual line numbers
		this.buildDiffLineNumbers(oldLineNums, 'old');
		this.buildDiffLineNumbers(newLineNums, 'new');

		// Build gutter marks
		if (showGutter) {
			this.buildDiffGutter(gutterMarks);
		}

		// Append snippet
		var container = this.getSnippetContainer();
		container.appendChild(result.snippet);

		this.adjustSize();
		this.syncDiffLineNumbers('inline');
	},

	/**
	 * Builds side-by-side diff view.
	 * Two panels with synchronized scrolling.
	 * @param {Array} diffResult Computed diff entries
	 */
	buildSideBySideDiffView: function (diffResult) {
		var type = this.getData('ltPropType') || 'js';
		var showGutter = this.getData('ltPropShowDiffGutter');

		var oldLines = [];
		var newLines = [];
		var oldHighlightMap = {};
		var newHighlightMap = {};
		var oldLineNums = [];
		var newLineNums = [];
		var oldGutterMarks = [];
		var newGutterMarks = [];

		for (var i = 0; i < diffResult.length; i++) {
			var entry = diffResult[i];

			switch (entry.type) {
				case 'unchanged':
					oldLines.push(entry.oldContent);
					newLines.push(entry.newContent);
					oldLineNums.push(entry.oldLineNum);
					newLineNums.push(entry.newLineNum);
					oldGutterMarks.push(' ');
					newGutterMarks.push(' ');
					break;

				case 'removed':
					oldLines.push(entry.oldContent);
					newLines.push('');
					oldHighlightMap[oldLines.length] = { type: 'removed' };
					newHighlightMap[newLines.length] = { type: 'placeholder' };
					oldLineNums.push(entry.oldLineNum);
					newLineNums.push(null);
					oldGutterMarks.push('-');
					newGutterMarks.push(' ');
					break;

				case 'added':
					oldLines.push('');
					newLines.push(entry.newContent);
					oldHighlightMap[oldLines.length] = { type: 'placeholder' };
					newHighlightMap[newLines.length] = { type: 'added' };
					oldLineNums.push(null);
					newLineNums.push(entry.newLineNum);
					oldGutterMarks.push(' ');
					newGutterMarks.push('+');
					break;

				case 'modified':
					oldLines.push(entry.oldContent);
					newLines.push(entry.newContent);
					oldHighlightMap[oldLines.length] = { type: 'modified' };
					newHighlightMap[newLines.length] = { type: 'modified' };
					oldLineNums.push(entry.oldLineNum);
					newLineNums.push(entry.newLineNum);
					oldGutterMarks.push('~');
					newGutterMarks.push('~');
					break;
			}
		}

		var oldCode = oldLines.join('\n');
		var newCode = newLines.join('\n');

		// Build old panel
		var oldBuilder = $L.snippets.getBuilder(type, oldCode);
		var oldOptions = {
			specificIndent: false,
			lazyLoading: false,
			diffData: { diffEnabled: true, lineHighlightMap: oldHighlightMap },
			startLineNumber: this.getData('ltPropStartLineNumber')
		};
		this.setData('oldBuildConfig', oldOptions);

		var oldResult = oldBuilder.build(oldOptions);

		// Build new panel
		var newBuilder = $L.snippets.getBuilder(type, newCode);
		var newOptions = {
			specificIndent: false,
			lazyLoading: false,
			diffData: { diffEnabled: true, lineHighlightMap: newHighlightMap },
			startLineNumber: this.getData('ltPropStartLineNumber')
		};
		this.setData('buildConfig', newOptions);

		var newResult = newBuilder.build(newOptions);

		// Get panel containers
		var oldPanel = $L('.lyteCSPanelOld', this.$node)[0];
		var newPanel = $L('.lyteCSPanelNew', this.$node)[0];

		if (!oldPanel || !newPanel) {
			return;
		}

		// Build line numbers for each panel
		var oldLineNumContainer = $L('.lyteCSLineNumberContainer', oldPanel)[0];
		var newLineNumContainer = $L('.lyteCSLineNumberContainer', newPanel)[0];

		if (oldLineNumContainer) {
			this.buildDiffLineNumbersInContainer(oldLineNums, oldLineNumContainer);
		}
		if (newLineNumContainer) {
			this.buildDiffLineNumbersInContainer(newLineNums, newLineNumContainer);
		}

		// Build gutter for each panel
		if (showGutter) {
			var oldGutterContainer = $L('.lyteCSDiffGutterContainer', oldPanel)[0];
			var newGutterContainer = $L('.lyteCSDiffGutterContainer', newPanel)[0];

			if (oldGutterContainer) {
				this.buildDiffGutterInContainer(oldGutterMarks, oldGutterContainer);
			}
			if (newGutterContainer) {
				this.buildDiffGutterInContainer(newGutterMarks, newGutterContainer);
			}
		}

		// Append code snippets
		var oldCodeContainer = $L('.lyteCSCodeContainer', oldPanel)[0];
		var newCodeContainer = $L('.lyteCSCodeContainer', newPanel)[0];

		if (oldCodeContainer) {
			oldCodeContainer.appendChild(oldResult.snippet);
		}
		if (newCodeContainer) {
			newCodeContainer.appendChild(newResult.snippet);
		}

		this.adjustSize();
		this.syncDiffLineNumbers('sideBySide');
	},

	/**
	 * Builds dual line number columns for inline diff.
	 * @param {Array} lineNums Array of line numbers (null for blank entries)
	 * @param {string} panel 'old' or 'new'
	 */
	buildDiffLineNumbers: function (lineNums, panel) {
		var showLineNumber = this.getData('ltPropShowLineNumber');
		if (!showLineNumber) {
			return;
		}

		var containerClass = panel === 'old' ? '.lyteCSLineNumberOld' : '.lyteCSLineNumberNew';
		var container = $L(containerClass, this.$node)[0];

		if (!container) {
			return;
		}

		this.buildDiffLineNumbersInContainer(lineNums, container);
	},

	/**
	 * Builds line number spans into a specific container.
	 * @param {Array} lineNums Array of line numbers (null for blank entries)
	 * @param {HTMLElement} container Target container element
	 */
	buildDiffLineNumbersInContainer: function (lineNums, container) {
		var docFrag = document.createDocumentFragment();

		for (var i = 0; i < lineNums.length; i++) {
			var span = document.createElement('span');
			span.setAttribute('class', 'lyteCSLineNumber');

			if (lineNums[i] !== null) {
				span.textContent = lineNums[i];
				span.setAttribute('lyte-line-number', lineNums[i]);
			} else {
				span.innerHTML = '&nbsp;';
				span.classList.add('lyteCSLineNumberEmpty');
			}

			docFrag.appendChild(span);
		}

		container.innerHTML = '';
		container.appendChild(docFrag);
	},

	/**
	 * Builds gutter marks for inline diff view.
	 * @param {Array} marks Array of gutter mark characters (+, -, ~, space)
	 */
	buildDiffGutter: function (marks) {
		var container = $L('.lyteCSDiffGutterContainer', this.$node)[0];

		if (!container) {
			return;
		}

		this.buildDiffGutterInContainer(marks, container);
	},

	/**
	 * Builds gutter mark spans into a specific container.
	 * @param {Array} marks Array of gutter mark characters
	 * @param {HTMLElement} container Target container element
	 */
	buildDiffGutterInContainer: function (marks, container) {
		var docFrag = document.createDocumentFragment();

		for (var i = 0; i < marks.length; i++) {
			var span = document.createElement('span');
			span.setAttribute('class', 'lyteCSDiffGutterMark');
			span.textContent = marks[i];

			if (marks[i] === '+') {
				span.classList.add('lyteCSDiffGutterAdded');
			} else if (marks[i] === '-') {
				span.classList.add('lyteCSDiffGutterRemoved');
			} else if (marks[i] === '~') {
				span.classList.add('lyteCSDiffGutterModified');
			}

			docFrag.appendChild(span);
		}

		container.innerHTML = '';
		container.appendChild(docFrag);
	},

	/**
	 * Syncs line number and gutter mark heights with actual code line heights in diff mode.
	 * Required when wrapping is enabled since wrapped lines have variable heights.
	 * @param {string} mode 'inline' or 'sideBySide'
	 */
	syncDiffLineNumbers: function (mode) {
		var wrapCode = this.getData('ltPropWrapCode');
		if (!wrapCode) {
			return;
		}

		// Use requestAnimationFrame + setTimeout to ensure layout is complete
		var self = this;
		requestAnimationFrame(function () {
			setTimeout(function () {
				if (mode === 'inline') {
					self._syncDiffInlineLineNumbers();
				} else if (mode === 'sideBySide') {
					self._syncDiffSideBySideLineNumbers();
				}
			}, 50);
		});
	},

	/**
	 * Internal: syncs heights for inline diff view.
	 */
	_syncDiffInlineLineNumbers: function () {
		var codeContainer = this.getSnippetContainer();
		if (!codeContainer) { return; }

		var codeLines = codeContainer.querySelectorAll('.lyteCSLine');
		if (!codeLines.length) { return; }

		var lineNumOld = $L('.lyteCSLineNumberOld', this.$node)[0];
		var lineNumNew = $L('.lyteCSLineNumberNew', this.$node)[0];
		var gutterContainer = $L('.lyteCSDiffGutterContainer', this.$node)[0];

		var oldSpans = lineNumOld ? lineNumOld.querySelectorAll('.lyteCSLineNumber') : [];
		var newSpans = lineNumNew ? lineNumNew.querySelectorAll('.lyteCSLineNumber') : [];
		var gutterSpans = gutterContainer ? gutterContainer.querySelectorAll('.lyteCSDiffGutterMark') : [];

		for (var i = 0; i < codeLines.length; i++) {
			var lineHeight = codeLines[i].offsetHeight + 'px';

			if (oldSpans[i]) {
				oldSpans[i].style.height = lineHeight;
				// oldSpans[i].style.lineHeight = lineHeight;
			}
			if (newSpans[i]) {
				newSpans[i].style.height = lineHeight;
				// newSpans[i].style.lineHeight = lineHeight;
			}
			if (gutterSpans[i]) {
				gutterSpans[i].style.height = lineHeight;
				// gutterSpans[i].style.lineHeight = lineHeight;
			}
		}
	},

	/**
	 * Internal: syncs heights for side-by-side diff view.
	 */
	_syncDiffSideBySideLineNumbers: function () {
		var oldPanel = $L('.lyteCSPanelOld', this.$node)[0];
		var newPanel = $L('.lyteCSPanelNew', this.$node)[0];

		if (!oldPanel || !newPanel) { return; }

		this._syncPanelLineNumbers(oldPanel);
		this._syncPanelLineNumbers(newPanel);
	},

	/**
	 * Internal: syncs line number and gutter heights within a single panel.
	 * @param {HTMLElement} panel The panel element (.lyteCSPanelOld or .lyteCSPanelNew)
	 */
	_syncPanelLineNumbers: function (panel) {
		var codeContainer = $L('.lyteCSCodeContainer', panel)[0];
		if (!codeContainer) { return; }

		var codeLines = codeContainer.querySelectorAll('.lyteCSLine');
		if (!codeLines.length) { return; }

		var lineNumContainer = $L('.lyteCSLineNumberContainer', panel)[0];
		var gutterContainer = $L('.lyteCSDiffGutterContainer', panel)[0];

		var lineSpans = lineNumContainer ? lineNumContainer.querySelectorAll('.lyteCSLineNumber') : [];
		var gutterSpans = gutterContainer ? gutterContainer.querySelectorAll('.lyteCSDiffGutterMark') : [];

		for (var i = 0; i < codeLines.length; i++) {
			var lineHeight = codeLines[i].offsetHeight + 'px';

			if (lineSpans[i]) {
				lineSpans[i].style.height = lineHeight;
				// lineSpans[i].style.lineHeight = lineHeight;
			}
			if (gutterSpans[i]) {
				gutterSpans[i].style.height = lineHeight;
				// gutterSpans[i].style.lineHeight = lineHeight;
			}
		}
	},

	/**
	 * Clears all diff-related DOM content.
	 * @functionType function removeBuiltDiff
	 */
	removeBuiltDiff: function () {
		// Clear inline diff containers
		var lineNumOld = $L('.lyteCSLineNumberOld', this.$node)[0];
		var lineNumNew = $L('.lyteCSLineNumberNew', this.$node)[0];
		var gutterContainer = $L('.lyteCSDiffGutterContainer', this.$node)[0];
		var codeContainer = this.getSnippetContainer();
		var lineNumberContainer = this.getLineNumberContainer();

		if (lineNumOld) { lineNumOld.innerHTML = ''; }
		if (lineNumNew) { lineNumNew.innerHTML = ''; }
		if (gutterContainer) { gutterContainer.innerHTML = ''; }
		if (codeContainer) { codeContainer.innerHTML = ''; }
		if (lineNumberContainer) { lineNumberContainer.innerHTML = ''; }

		// Clear side-by-side panels
		var oldPanel = $L('.lyteCSPanelOld', this.$node)[0];
		var newPanel = $L('.lyteCSPanelNew', this.$node)[0];

		if (oldPanel) {
			var containers = $L('.lyteCSLineNumberContainer, .lyteCSDiffGutterContainer, .lyteCSCodeContainer', oldPanel);
			for (var i = 0; i < containers.length; i++) {
				containers[i].innerHTML = '';
			}
		}
		if (newPanel) {
			var containers = $L('.lyteCSLineNumberContainer, .lyteCSDiffGutterContainer, .lyteCSCodeContainer', newPanel);
			for (var i = 0; i < containers.length; i++) {
				containers[i].innerHTML = '';
			}
		}
	},

	/**
	 * Observer for ltPropEnableDiff - rebuilds when toggling diff mode.
	 * @functionType function diffEnabledObserver
	 */
	diffEnabledObserver: function () {
		this.tokenizeAndBuild();
	}.observes('ltPropEnableDiff'),

	/**
	 * Observer for ltPropDiffViewMode - rebuilds when switching inline/sideBySide.
	 * @functionType function diffViewObserver
	 */
	diffViewObserver: function () {
		if (this.getData('ltPropEnableDiff')) {
			this.tokenizeAndBuildDiff();
		}
	}.observes('ltPropDiffViewMode'),

	/**
	 * Observer for ltPropDiffLines - rebuilds on manual diff line changes.
	 * @functionType function diffLinesObserver
	 */
	diffLinesObserver: function () {
		if (this.getData('ltPropEnableDiff')) {
			this.tokenizeAndBuildDiff();
		}
	}.observes('ltPropDiffLines'),

	/**
	 * Observer for ltPropOldCode - rebuilds when old code changes for auto diff.
	 * @functionType function oldCodeObserver
	 */
	oldCodeObserver: function () {
		if (this.getData('ltPropEnableDiff')) {
			this.tokenizeAndBuildDiff();
		}
	}.observes('ltPropOldCode')
});

/**
 * @syntax ltPropType=js
 * <lyte-code-snippet lt-prop-code={{jsCode}} lt-prop-type="js"></lyte-code-snippet>
 */

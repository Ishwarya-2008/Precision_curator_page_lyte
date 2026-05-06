/**
 * Renders a loader
 * @component lyte-loader
 * @version 3.1.0
 * @methods onBeforeShow,onShow,onBeforeHide,onHide,onTimeout
 */
Lyte.Component.register("lyte-loader", {
_template:"<template tag-name=\"lyte-loader\" lyte-loader=\"\"> <template is=\"if\" value=\"{{ltPropShowLoader}}\"><template case=\"true\"> <template is=\"if\" value=\"{{ltPropInline}}\"><template case=\"true\"> <div class=\"ltLoaderContainer {{ltPropShowClass}} {{ltPropWrapperClass}}\"> <template is=\"if\" value=\"{{expHandlers(ltPropType,'==',&quot;strip&quot;)}}\"><template case=\"true\"> <div class=\"lyteLoaderLazyLoad\"> <div class=\"lyteLoaderLazyLoadRunner\"></div> </div> </template><template case=\"false\"><template is=\"if\" value=\"{{expHandlers(ltPropType,'==',&quot;skeleton&quot;)}}\"><template case=\"true\"> <div class=\"ltLoader lyteLoaderSkeletonWrapper\"> <lyte-loader-skeleton class=\"lyteLoaderSkeletonRoot\"> <template is=\"forIn\" object=\"{{ltPropSkeletonRenderData}}\" value=\"node\" key=\"key\"> <lyte-loader-skeleton-node lt-prop-node=\"{{node}}\"></lyte-loader-skeleton-node> </template> </lyte-loader-skeleton> </div> </template><template case=\"false\"> <div class=\"ltLoader\"> <div class=\"ltexitdiv\"> <template is=\"if\" value=\"{{ltPropCloseIcon}}\"><template case=\"true\"> <span class=\"lyteLoaderExit\" onclick=\"{{action(&quot;lyteLoadCloser&quot;,event)}}\"></span> </template></template> </div> <div class=\"ltspindiv {{ltPropLoaderSpinClass}}\"> <div class=\"ltLoaderSpin\"></div> </div> <template is=\"if\" value=\"{{ltPropProgressBar.show}}\"><template case=\"true\"> <div class=\"ltLoaderProgressBar {{ltPropProgressBar.class}} {{ltPropProgressBar.mode}}\"> <template is=\"if\" value=\"{{ifEquals(ltPropProgressBar.mode,'definite')}}\"><template case=\"true\"> <span class=\"lyteLoaderProgressed\" style=\"width: {{ltPropProgressed}}%\"></span> </template></template> </div> <div class=\"lyteLoaderProgressMessage\">{{ltPropMessage}}</div> </template></template> <div class=\"lyteLoaderTimeoutMessage\">{{ltPropTimeoutMessage}}</div> </div> </template></template></template></template> <lyte-loader-freeze class=\"lyteLoaderFreeze\"></lyte-loader-freeze> </div> </template><template case=\"false\"> <lyte-wormhole lt-prop-query=\"{{ltPropSelector}}\" on-before-append=\"{{method('beforeWormholeAppend')}}\"> <template is=\"registerYield\" yield-name=\"lyte-content\"> <div class=\"ltLoaderContainer {{ltPropShowClass}} {{ltPropWrapperClass}}\"> <template is=\"if\" value=\"{{expHandlers(ltPropType,'==',&quot;strip&quot;)}}\"><template case=\"true\"> <div class=\"lyteLoaderLazyLoad\"> <div class=\"lyteLoaderLazyLoadRunner\"></div> </div> </template><template case=\"false\"><template is=\"if\" value=\"{{expHandlers(ltPropType,'==',&quot;skeleton&quot;)}}\"><template case=\"true\"> <div class=\"ltLoader lyteLoaderSkeletonWrapper\"> <lyte-loader-skeleton class=\"lyteLoaderSkeletonRoot\"> <template is=\"forIn\" object=\"{{ltPropSkeletonRenderData}}\" value=\"node\" key=\"key\"> <lyte-loader-skeleton-node lt-prop-node=\"{{node}}\"></lyte-loader-skeleton-node> </template> </lyte-loader-skeleton> </div> </template><template case=\"false\"> <div class=\"ltLoader\"> <div class=\"ltexitdiv\"> <template is=\"if\" value=\"{{ltPropCloseIcon}}\"><template case=\"true\"> <span class=\"lyteLoaderExit\" onclick=\"{{action(&quot;lyteLoadCloser&quot;,event)}}\"></span> </template></template> </div> <template is=\"if\" value=\"{{expHandlers(ltPropLoaderYield,'!')}}\"><template case=\"true\"><div class=\"ltspindiv {{ltPropLoaderSpinClass}}\"> <div class=\"ltLoaderSpin\"></div> </div></template><template case=\"false\"><div> <lyte-yield yield-name=\"loaderYield\"> </lyte-yield> </div></template></template> <template is=\"if\" value=\"{{ltPropProgressBar.show}}\"><template case=\"true\"> <div class=\"ltLoaderProgressBar {{ltPropProgressBar.class}} {{ltPropProgressBar.mode}}\"> <template is=\"if\" value=\"{{ifEquals(ltPropProgressBar.mode,'definite')}}\"><template case=\"true\"> <span class=\"lyteLoaderProgressed\" style=\"width: {{ltPropProgressed}}%\"></span> </template></template> </div> <div class=\"lyteLoaderProgressMessage\">{{ltPropMessage}}</div> </template></template> <div class=\"lyteLoaderTimeoutMessage\">{{ltPropTimeoutMessage}}</div> </div> </template></template></template></template> <lyte-loader-freeze class=\"lyteLoaderFreeze \"></lyte-loader-freeze> </div> </template> </lyte-wormhole> </template></template> </template></template> </template>",
_dynamicNodes : [{"type":"attr","position":[1]},{"type":"if","position":[1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"},{"type":"if","position":[1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"},{"type":"attr","position":[1,1],"caseName":"true"},{"type":"if","position":[1,1],"cases":{"true":{"dynamicNodes":[]},"false":{"dynamicNodes":[{"type":"attr","position":[0],"caseName":"false"},{"type":"if","position":[0],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1,1,1],"caseName":"true"},{"type":"forIn","position":[1,1,1],"dynamicNodes":[{"type":"attr","position":[1]},{"type":"componentDynamic","position":[1]}],"caseName":"true"},{"type":"componentDynamic","position":[1,1],"caseName":"true"}]},"false":{"dynamicNodes":[{"type":"attr","position":[1,1,1],"caseName":"false"},{"type":"if","position":[1,1,1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}},"caseName":"false"},{"type":"attr","position":[1,3],"caseName":"false"},{"type":"attr","position":[1,5],"caseName":"false"},{"type":"if","position":[1,5],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"},{"type":"attr","position":[1,1],"caseName":"true"},{"type":"if","position":[1,1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'width: '","ltPropProgressed","'%'"]}}},"caseName":"true"}]}},"default":{},"_dChild":{"true":{}},"caseName":"true"},{"type":"text","position":[3,0],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}},"caseName":"false"},{"type":"text","position":[1,7,0],"caseName":"false"}]}},"default":{},"_dChild":{"true":{},"false":{}},"caseName":"false"}]}},"default":{},"_dChild":{"true":{},"false":{}},"caseName":"true"},{"type":"componentDynamic","position":[1,3],"caseName":"true"}]},"false":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"false"},{"type":"registerYield","position":[1,1],"dynamicNodes":[{"type":"attr","position":[1]},{"type":"attr","position":[1,1]},{"type":"if","position":[1,1],"cases":{"true":{"dynamicNodes":[]},"false":{"dynamicNodes":[{"type":"attr","position":[0],"caseName":"false"},{"type":"if","position":[0],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1,1,1],"caseName":"true"},{"type":"forIn","position":[1,1,1],"dynamicNodes":[{"type":"attr","position":[1]},{"type":"componentDynamic","position":[1]}],"caseName":"true"},{"type":"componentDynamic","position":[1,1],"caseName":"true"}]},"false":{"dynamicNodes":[{"type":"attr","position":[1,1,1],"caseName":"false"},{"type":"if","position":[1,1,1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}},"caseName":"false"},{"type":"attr","position":[1,3],"caseName":"false"},{"type":"if","position":[1,3],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[0],"caseName":"true"}]},"false":{"dynamicNodes":[{"type":"insertYield","position":[0,1],"caseName":"false"}]}},"default":{},"_dChild":{"true":{},"false":{}},"caseName":"false"},{"type":"attr","position":[1,5],"caseName":"false"},{"type":"if","position":[1,5],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"},{"type":"attr","position":[1,1],"caseName":"true"},{"type":"if","position":[1,1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'width: '","ltPropProgressed","'%'"]}}},"caseName":"true"}]}},"default":{},"_dChild":{"true":{}},"caseName":"true"},{"type":"text","position":[3,0],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}},"caseName":"false"},{"type":"text","position":[1,7,0],"caseName":"false"}]}},"default":{},"_dChild":{"true":{},"false":{}},"caseName":"false"}]}},"default":{},"_dChild":{"true":{},"false":{}}},{"type":"componentDynamic","position":[1,3]}],"caseName":"false"},{"type":"componentDynamic","position":[1],"caseName":"false"}]}},"default":{},"_dChild":{"true":{},"false":{}},"caseName":"true"}]}},"default":{},"_dChild":{"true":{}}}],
_observedAttributes :["ltPropShow","ltPropSelector","ltPropProgressBar","ltPropShowClass","ltPropOnTimeout","ltPropMessage","ltPropProgressed","ltPropCloseIcon","ltPropTimeout","ltPropInline","ltPropDimmer","ltPropTimeoutMessage","ltPropShowLoader","ltPropCloseOnEscape","ltPropWrapperClass","ltPropLoaderYield","ltPropLoaderSpinClass","ltPropType","ltPropSkeleton","ltPropSkeletonRenderData"],
_observedAttributesType :["boolean","string","object","string","object","string","number","boolean","number","boolean","object","string","boolean","boolean","string","boolean","string","string","object","array"],

	data : function(){
		return {
			/** 
			 * @prop {boolean} ltPropShow
			 * @default false
			 * @options true,false
			 */
			'ltPropShow' : Lyte.attr( 'boolean' , { 'default' : false } ),
			/** 
			 * @prop {string} ltPropSelector
			 */
			'ltPropSelector' : Lyte.attr( 'string' ),
			/** 
			 * @prop {object} ltPropProgressBar
			 */
			'ltPropProgressBar' : Lyte.attr( 'object' , { 'default' : {} } ),
			/** 
			 * @prop {string} ltPropShowClass
			 */
			'ltPropShowClass' : Lyte.attr( 'string' , { 'default' : '' } ),
			/** 
			 * @prop {object} ltPropOnTimeout
			 */
			'ltPropOnTimeout' : Lyte.attr( 'object' , { 'default' : {} } ),
			/** 
			 * @prop {string} ltPropMessage
			 */
			'ltPropMessage' : Lyte.attr( 'string' ,{ 'default' : 'body' }),
			/** 
			 * @prop {number} ltPropProgressed
			 * @default 0
			 */
			'ltPropProgressed' : Lyte.attr( 'number' , { 'default' : 0 } ),
			/** 
			 * @prop {boolean} ltPropCloseIcon
			 * @default true
			 * @options true,false
			 */
			'ltPropCloseIcon' : Lyte.attr( 'boolean' , { 'default' : true } ),
			/** 
			 * @prop {number} ltPropTimeout
			 * @default 5000
			 */
			'ltPropTimeout' : Lyte.attr( 'number' , { 'default' : 5000 } ),
			/** 
			 * @prop {boolean} ltPropInLine
			 * @default true
			 * @options true,false
			 */
			'ltPropInline' : Lyte.attr( 'boolean' , { 'default' : false } ),
			/** 
			 * @prop {object} ltPropDimmer
			 * @default true
			 */
			'ltPropDimmer' : Lyte.attr( 'object' , { 'default' : {} } ),
			/** 
			 * @prop {boolean} ltPropTimeoutMessage
			 */
			'ltPropTimeoutMessage' : Lyte.attr( 'string' ),
			/** 
			 * @prop {boolean} ltPropShowLoader
			 * @default true
			 * @options true,false
			 */
			'ltPropShowLoader' : Lyte.attr( 'boolean' , { 'default' : false } ),
			/** 
			 * @prop {boolean} ltPropCloseOnEscape
			 * @default true
			 * @options true,false
			 */
			'ltPropCloseOnEscape' : Lyte.attr( 'boolean' , { 'default' : true } ),
			'ltPropWrapperClass' : Lyte.attr('string',{'default' : ""}),
			'ltPropLoaderYield' : Lyte.attr('boolean',{ 'default' : false }),
			'ltPropLoaderSpinClass' : Lyte.attr('string', {'default' : ""}),
			/** 
			 * @prop {string} ltPropType
			 * @options strip,skeleton
			 */
			'ltPropType' : Lyte.attr('string', {'default' : ""}),
			/** 
			 * @prop {object|string} ltPropSkeleton
			 * JSON schema used when ltPropType is skeleton
			 */
			'ltPropSkeleton' : Lyte.attr('object', { 'default' : {} }),
			'ltPropSkeletonRenderData' : Lyte.attr('array', { 'default' : [] })
		}		
	},
	initial_setup : function() {
		var show = this.data.ltPropShow;
		if(show){
			this.ShowLoader();
		}else{
			this.HideLoader();
		}
	}.observes('ltPropShow'),
	DisplayMessage : function(){
		if(this.data.ltPropShow){
			this.AppendValue();
		}
	}.observes('ltPropProgressBar.value'),
	skeletonDataObserver : function(){
		this.prepareSkeletonRenderData();
	}.observes('ltPropShowLoader', 'ltPropType', 'ltPropSkeleton', 'ltPropSkeleton.*').on('didConnect'),
	ShowLoader : function(){
		this.SetProgressData();
		if(this.CallOnberforeshow()){
			this.setData('ltPropShowLoader' , true);
			var Load_ref =  this.childComp ? this.childComp : this.$node;
			var parent = Load_ref.parentNode;
			var freezeStyle = Load_ref.querySelector("lyte-loader-freeze").style;
			Load_ref.classList.add('lyteLoaderElement');
			if(this.data.ltPropInline){
				this.$node.classList.add('lyteLoaderParent');
			}else if( window.getComputedStyle(parent).position !== 'absolute' && parent.nodeName !== 'BODY' ){
				parent.classList.add('lyteLoaderParent');
			}
			this.CallOnshow();
            if(this.getData('ltPropDimmer') && this.getData('ltPropDimmer').color){
                freezeStyle.background = this.getData('ltPropDimmer').color;
            }
            freezeStyle.opacity = this.getData('ltPropDimmer') && this.getData('ltPropDimmer').opacity ? this.getData('ltPropDimmer').opacity : 0.4;
           
        }else{
        	this.data.ltPropShow = false;
        	this.setData('ltPropShowLoader' , false);
			return;
		}
	},
	addListener : function(){
		var closeOnEscape = this.data.ltPropCloseOnEscape;
		if(closeOnEscape){
			document.addEventListener('keyup',this.close_loader.bind(this));	
		}
	},
	HideLoader : function(){
		var Load_ref = this.childComp || this.$node;
		Load_ref.classList.remove('lyteLoaderElement')
		window.clearTimeout(this.Timeout);
		this.data.ltPropTimer = undefined;
		document.removeEventListener("keyup", this.close_loader );
		if(this.CallOnberforehide()){
			this.CallOnhide();
			this.setData('ltPropShowLoader' , false);
		}else{
        	this.data.ltPropShow = true;
        	this.setData('ltPropShowLoader' , true);
			return;
		}	
	},
	set_timeout : function(){
		var _this = this;
		var delayTime = this.getData('ltPropOnTimeout.delayTime') ;
		delayTime = delayTime ? delayTime : this.getData('ltPropTimeout');
		if(delayTime >= 0){
			this.$node.ltProp('timeoutMessage',' ');
			var timeout = setTimeout(function(){  _this.timeout()},delayTime);
			this.setData('ltPropTimeout',delayTime);
			this.Timeout = timeout;
		}
	},
	timeout : function(){
		var Load_ref = this.childComp || this.$node;
		var errMsg = this.data.ltPropOnTimeout.errorMsg == undefined ? 'some unkown error has occured' : this.data.ltPropOnTimeout.errorMsg;
		this.setData('ltPropTimeoutMessage', errMsg);
		this.CallOntimeout();
	},
	AppendValue : function(){
		if( this.data.ltPropShow ){
			if(this.data.ltPropProgressBar.mode === 'definite' ){
				var value = this.data.ltPropProgressBar.value;
				var displayMsg = this.data.ltPropProgressBar.displayMsg;
				var msg_arr =  this.sorted_arr;
				
				if( msg_arr.length ){
					var val =  msg_arr[0];
					var com_index ,index;
					for(index =0 ; index < msg_arr.length ; index++){
						if( value < msg_arr[index]){
							break;
						}
					}
					com_index = index-1;
					val = msg_arr[index-1] || 0;
					val = parseInt(val);
					this.setData('ltPropMessage',displayMsg[val]);
					this.setData('ltPropProgressed', val);
				}else{
					
					var msg = this.data.ltPropProgressBar.displayMsg||{};
					this.setData('ltPropProgressed',value);
					this.setData('ltPropMessage',msg[0]);
				}
			}else{
				var msg = this.data.ltPropProgressBar.displayMsg||{};
				this.setData('ltPropProgressed',-1);
				this.setData('ltPropMessage',msg[-1]);
			}
		}
	},
	close_loader : function(event){
		if(event.code === 'Escape' ){
			if(this.getMethods( "onCancel" )){
				this.executeMethod('onCancel',this.$node);
			}
			this.$node.setData('ltPropShow',false);
		}
	},
	deleteLoaderData : function(){
		document.removeEventListener("keyup", this.close_loader );
		delete this.childComp;
		delete this.sorted_arr;
		this.$node.ltProp('progressBar.value',0);
		if(this.Timeout){
			window.clearTimeout(this.Timeout);
			delete this.Timeout;
		}
	},
	SetProgressData : function() {
		var progress_data = this.data.ltPropProgressBar;
		var displayMsg = progress_data.displayMsg ? progress_data.displayMsg : {};
		var msg_arr = Object.keys(displayMsg)||[];
		this.sorted_arr = [];
		for (var index = 0; index <= msg_arr.length - 1; index++) {
			this.sorted_arr.push(parseInt(msg_arr[index]));
		}
		progress_data.mode = progress_data.mode ? progress_data.mode : 'indefinite';
		
		if(progress_data.mode === 'indefinite'){
			progress_data.value = -1;
		}else{
			progress_data.value =  progress_data.value ? progress_data.value : 0;
		}
		progress_data.show =  progress_data.show === false ? false : true;
		progress_data.class = progress_data.class ? progress_data.class : "";
	},
	prepareSkeletonRenderData : function(){
		if(this.getData('ltPropType') !== 'skeleton' || !this.getData('ltPropShowLoader')){
			this.setData('ltPropSkeletonRenderData', []);
			return;
		}

		var schema = this.getNormalizedSkeletonSchema();
		if(!schema){
			this.setData('ltPropSkeletonRenderData', []);
			return;
		}
		var normalizedNode = this.normalizeSkeletonNode(schema, schema.animation || 'shimmer', '');
		this.setData('ltPropSkeletonRenderData', normalizedNode ? [normalizedNode] : []);
	},
	getNormalizedSkeletonSchema : function(){
		var schema = this.getData('ltPropSkeleton');

		if(typeof schema === 'string'){
			try{
				schema = JSON.parse(schema);
			}catch(error){
				schema = null;
			}
		}

		if(!schema){
			return null;
		}

		if(Array.isArray(schema)){
			return {
				type : 'column',
				children : schema
			};
		}

		if(schema.layout && !schema.type){
			schema.type = schema.layout;
		}

		return schema;
	},
	normalizeSkeletonNode : function(node, inheritedAnimation, parentType){
		if(!node || typeof node !== 'object'){
			return null;
		}
		var nodeType = ((node.node || 'group') + '').toLowerCase();
		var animation = ((node.animation || inheritedAnimation || 'shimmer') + '').toLowerCase();
		var normalizedNode = {
			type : nodeType,
			parentType : parentType || '',
			tagName : node.element || node.tagName || ('lyte-skeleton-' + nodeType),
			id : node.id || '',
			className : this.getSkeletonClassName(nodeType, node, animation),
			style : this.getSkeletonStyleString(node, nodeType),
			attrs : this.getNormalizedAttrs(node.attr),
			children : [],
			repeatItems : [],
			textLines : []
		};

		if(nodeType === 'repeat'){
			normalizedNode.repeatItems = this.getRepeatItems(node.count);
		}

		if(nodeType === 'text'){
			normalizedNode.textLines = this.buildTextLineData(node, animation);
		}else{
			var children = this.getSkeletonChildren(node);
			if(nodeType === 'repeat' && !children.length && node.item){
				children.push(node.item);
			}
			for(var index = 0; index < children.length; index++){
				var normalizedChild = this.normalizeSkeletonNode(children[index], animation, nodeType);
				if(normalizedChild){
					normalizedNode.children.push(normalizedChild);
				}
			}
		}

		return normalizedNode;
	},
	getSkeletonClassName : function(nodeType, node, animation){
		var className = 'lyteLoaderSkeletonNode lyteLoaderSkeletonType' + this.toPascalCase(nodeType);
		if(node.class){
			className += ' ' + node.class;
		}
		if(node.className){
			className += ' ' + node.className;
		}
		if(animation === 'none'){
			className += ' lyteLoaderSkeletonAnimNone';
		}else{
			className += ' lyteLoaderSkeletonAnim' + this.toPascalCase(animation);
		}
		return className;
	},
	getSkeletonStyleString : function(node, nodeType){
		var styleMap = {};
		this.applyNodeSize(styleMap, node);
		this.applyLayoutStyles(styleMap, node, nodeType);
		this.applyPrimitiveStyles(styleMap, node, nodeType);
		return this.mergeSkeletonStyle(styleMap, node.style);
	},
	mergeSkeletonStyle : function(styleMap, style){
		var styleText = this.styleMapToString(styleMap);
		if(typeof style === 'string'){
			return styleText + (styleText ? '; ' : '') + style;
		}
		if(style && typeof style === 'object'){
			return styleText + (styleText ? '; ' : '') + this.styleMapToString(style);
		}
		return styleText;
	},
	styleMapToString : function(styleMap){
		if(!styleMap){
			return '';
		}
		var keys = Object.keys(styleMap);
		var out = [];
		for(var index = 0; index < keys.length; index++){
			if(styleMap[keys[index]] === undefined || styleMap[keys[index]] === null || styleMap[keys[index]] === ''){
				continue;
			}
			out.push(this.toKebabCase(keys[index]) + ': ' + styleMap[keys[index]]);
		}
		return out.join('; ');
	},
	getRepeatItems : function(count){
		var repeatCount = parseInt(count, 10);
		repeatCount = isNaN(repeatCount) || repeatCount < 1 ? 1 : repeatCount;
		var repeatItems = [];
		for(var index = 0; index < repeatCount; index++){
			repeatItems.push(index);
		}
		return repeatItems;
	},
	getSkeletonChildren : function(node){
		if(node.child && Array.isArray(node.child)){
			return node.child;
		}
		if(node.child && typeof node.child === 'object'){
			return [node.child];
		}
		if(node.template && typeof node.template === 'object'){
			return [node.template];
		}
		return [];
	},
	getNormalizedAttrs : function(attrs){
		var normalizedAttrs = [];
		if(attrs && typeof attrs === 'object'){
			var keys = Object.keys(attrs);
			for(var index = 0; index < keys.length; index++){
				normalizedAttrs.push({
					name : keys[index],
					value : attrs[keys[index]]
				});
			}
		}
		return normalizedAttrs;
	},
	applyNodeSize : function(styleMap, node){
		if(node.width !== undefined){
			styleMap.width = this.getStyleSize(node.width);
		}
		if(node.height !== undefined){
			styleMap.height = this.getStyleSize(node.height);
		}
		if(node.minHeight !== undefined){
			styleMap.minHeight = this.getStyleSize(node.minHeight);
		}
		if(node.maxWidth !== undefined){
			styleMap.maxWidth = this.getStyleSize(node.maxWidth);
		}
		if(node.radius !== undefined){
			styleMap.borderRadius = this.getStyleSize(node.radius);
		}
		if(node.gap !== undefined){
			styleMap.gap = this.getStyleSize(node.gap);
		}
		if(node.padding !== undefined){
			styleMap.padding = this.getStyleSize(node.padding);
		}
		if(node.margin !== undefined){
			styleMap.margin = this.getStyleSize(node.margin);
		}
	},
	applyLayoutStyles : function(styleMap, node, nodeType){
		switch(nodeType){
			case 'column':
			case 'row':
			case 'flex':
				styleMap.display = 'flex';
				styleMap.flexDirection = this.getSkeletonFlexDirection(node, nodeType);
				styleMap.alignItems = node.align || 'stretch';
				styleMap.justifyContent = node.justify || 'flex-start';
				if(node.wrap){
					styleMap.flexWrap = node.wrap;
				}
				break;
			case 'grid':
				styleMap.display = 'grid';
				if(node.columns !== undefined){
					styleMap.gridTemplateColumns = this.getGridColumns(node.columns);
				}
				if(node.rows !== undefined){
					styleMap.gridTemplateRows = this.getGridColumns(node.rows);
				}
				if(node.autoFlow){
					styleMap.gridAutoFlow = node.autoFlow;
				}
				break;
			case 'stack':
				styleMap.display = 'grid';
				break;
			case 'container':
			case 'group':
				styleMap.display = 'grid';
				styleMap.gridAutoFlow = node.autoFlow || 'row';
				styleMap.gridAutoRows = node.autoRows || 'max-content';
				styleMap.alignContent = node.alignContent || 'start';
				break;
			case 'absolute':
				styleMap.position = 'absolute';
				styleMap.top = this.getStyleSize(node.top, '0');
				styleMap.left = this.getStyleSize(node.left, '0');
				if(node.right !== undefined){
					styleMap.right = this.getStyleSize(node.right);
				}
				if(node.bottom !== undefined){
					styleMap.bottom = this.getStyleSize(node.bottom);
				}
				break;
			case 'repeat':
				styleMap.display = 'flex';
				styleMap.flexDirection = node.direction || 'inherit';
				break;
			default:
				break;
		}
	},
	getSkeletonFlexDirection : function(node, nodeType){
		var direction = (node && node.direction) ? (node.direction + '').toLowerCase() : '';
		var supportedDirections = {
			'row' : true,
			'row-reverse' : true,
			'column' : true,
			'column-reverse' : true
		};

		if(supportedDirections[direction]){
			return direction;
		}

		if(nodeType === 'column'){
			return (node && node.reverse) ? 'column-reverse' : 'column';
		}

		if(nodeType === 'row'){
			if(node && node.reverse){
				return 'row-reverse';
			}
			if(this.isSkeletonRTL(node)){
				return 'row-reverse';
			}
			return 'row';
		}

		if(nodeType === 'flex'){
			if(node && node.reverse){
				return 'row-reverse';
			}
			if(this.isSkeletonRTL(node)){
				return 'row-reverse';
			}
			return 'row';
		}

		return 'row';
	},
	isSkeletonRTL : function(node){
		if(node && typeof node.rtl === 'boolean'){
			return node.rtl;
		}
		if(typeof document !== 'undefined' && document && document.documentElement){
			return document.documentElement.dir === 'rtl';
		}
		return false;
	},
	applyPrimitiveStyles : function(styleMap, node, nodeType){
		switch(nodeType){
			case 'circle':
			case 'avatar':
				styleMap.width = styleMap.width || '40px';
				styleMap.height = styleMap.height || '40px';
				styleMap.borderRadius = '50%';
				break;
			case 'line':
				styleMap.width = styleMap.width || '100%';
				styleMap.height = styleMap.height || '8px';
				styleMap.borderRadius = styleMap.borderRadius || '4px';
				break;
			case 'rect':
				styleMap.width = styleMap.width || '100%';
				styleMap.height = styleMap.height || '12px';
				styleMap.borderRadius = styleMap.borderRadius || '4px';
				break;
			case 'text':
				styleMap.display = 'flex';
				styleMap.flexDirection = 'column';
				styleMap.gap = node.lineGap !== undefined ? this.getStyleSize(node.lineGap) : '8px';
				break;
			case 'image':
				styleMap.width = styleMap.width || '100%';
				styleMap.aspectRatio = node.aspectRatio || '16 / 9';
				styleMap.borderRadius = styleMap.borderRadius || '8px';
				break;
			case 'button':
				styleMap.width = styleMap.width || '96px';
				styleMap.height = styleMap.height || '32px';
				styleMap.borderRadius = styleMap.borderRadius || '6px';
				break;
			case 'badge':
				styleMap.width = styleMap.width || '56px';
				styleMap.height = styleMap.height || '20px';
				styleMap.borderRadius = styleMap.borderRadius || '999px';
				break;
			case 'icon':
				styleMap.width = styleMap.width || '16px';
				styleMap.height = styleMap.height || '16px';
				styleMap.borderRadius = styleMap.borderRadius || '4px';
				break;
			case 'spacer':
				styleMap.height = styleMap.height || '12px';
				break;
			case 'divider':
				styleMap.height = styleMap.height || '1px';
				styleMap.width = styleMap.width || '100%';
				break;
			default:
				break;
		}
	},
	buildTextLineData : function(node, animation){
		var lineCount = parseInt(node.lines, 10);
		var widths = node.lineWidths;
		var lineData = [];
		var animationClass = animation === 'none' ? 'lyteLoaderSkeletonAnimNone' : 'lyteLoaderSkeletonAnim' + this.toPascalCase(animation);

		lineCount = isNaN(lineCount) || lineCount < 1 ? 3 : lineCount;

		for(var index = 0; index < lineCount; index++){
			lineData.push({
				className : 'lyteLoaderSkeletonNode lyteLoaderSkeletonTypeLine ' + animationClass,
				style : 'height: ' + (node.lineHeight !== undefined ? this.getStyleSize(node.lineHeight) : '8px') + '; border-radius: 4px; width: ' + this.resolveTextLineWidth(widths, index, lineCount)
			});
		}

		return lineData;
	},
	resolveTextLineWidth : function(widths, index, lineCount){
		if(Array.isArray(widths) && widths[index] !== undefined){
			return this.getStyleSize(widths[index]);
		}
		if(typeof widths === 'string' || typeof widths === 'number'){
			return this.getStyleSize(widths);
		}
		if(index === lineCount - 1){
			return '65%';
		}
		return '100%';
	},
	getGridColumns : function(columns){
		if(typeof columns === 'number'){
			return 'repeat(' + columns + ', minmax(0, 1fr))';
		}
		if(typeof columns === 'string'){
			return columns;
		}
		return 'repeat(1, minmax(0, 1fr))';
	},
	getStyleSize : function(value, fallback){
		if(value === undefined || value === null || value === ''){
			return fallback || '';
		}
		if(typeof value === 'number'){
			return value + 'px';
		}
		return value + '';
	},
	toKebabCase : function(value){
		return (value || '').replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
	},
	toPascalCase : function(value){
		var parts = (value || '').split(/[^a-zA-Z0-9]/);
		var output = '';
		for(var index = 0; index < parts.length; index++){
			if(!parts[index]){
				continue;
			}
			output += parts[index].charAt(0).toUpperCase() + parts[index].slice(1).toLowerCase();
		}
		return output;
	},
	CallOnberforeshow : function(){
		if(this.getMethods('onBeforeShow')){
			var return_val = this.executeMethod( 'onBeforeShow' , this.$node ) === false ? false : true;
			return return_val;
		}
		return true;
	},
	CallOnshow : function(){
		if(this.getMethods( "onShow" )){
            this.executeMethod( "onShow" , this.$node ); 
        }
        this.addListener();
		this.AppendValue();
		this.set_timeout();
	},
	CallOntimeout : function(){
		if(this.getMethods("onTimeout")){
            this.executeMethod("onTimeout",this.$node); 
        }
	},
	CallOnberforehide : function(){
		if(this.getMethods('onBeforeHide')){
			var return_val = this.executeMethod( 'onBeforeHide' , this.$node ) === false ? false : true;
			return return_val;
		}
		return true;
	},
	CallOnhide : function(){
		if(this.getMethods("onHide")){
            if(this.executeMethod("onHide",this.$node) !== false){
            	this.deleteLoaderData();
            } 
        }else{
        	this.deleteLoaderData();
        }
	},
	didDestroy : function(){
		this.deleteLoaderData();
	},
	actions : {
		lyteLoadCloser : function(event){
			if(this.getMethods( "onCancel" )){
				this.executeMethod('onCancel',this.$node);
			}
			this.$node.setData( 'ltPropShow' , false );
		}
	},
	methods : {
		beforeWormholeAppend : function( wormhole , outlet ){
			this.childComp = wormhole;
		}
	}
});
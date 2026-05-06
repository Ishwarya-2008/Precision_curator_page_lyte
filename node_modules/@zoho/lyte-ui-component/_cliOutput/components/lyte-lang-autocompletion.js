Lyte.Component.register("lyte-lang-autocompletion", {
_template:"<template tag-name=\"lyte-lang-autocompletion\"> <div class=\"lyteAutoCompletionErrorDiv\"></div> <lyte-editor style=\"{{ltPropStyle}}\" lt-prop-render-in-shadow-root=\"true\" lt-prop-options=\"{&quot;allowEditorOverflow&quot;: true,&quot;fixedOverflowWidgets&quot;: true}\" on-basic-editor-load=\"{{method('registerLang')}}\" lt-prop-base-path=\"addons/@zoho/lyte-editor/dist\" lt-prop-language=\"logs-parser\" lt-prop-value=\"{{ltPropValue}}\"> </lyte-editor> </template>",
_dynamicNodes : [{"type":"attr","position":[3],"attr":{"style":{"name":"style","dynamicValue":"ltPropStyle"}}},{"type":"componentDynamic","position":[3]}],
_observedAttributes :["ltPropStyle","ltPropLogTypes","ltPropValue"],
_observedAttributesType :["string","array","string"],

	data : function(){
		return {
			'ltPropStyle': Lyte.attr( 'string', { 'default': 'height: 70px;' } ),
			'ltPropLogTypes': Lyte.attr( 'array', { 'default': [] } ),
			'ltPropValue': Lyte.attr( 'string', { 'default': '' } )
		}
	},

	methods: {
		registerLang: function() {
			this.parserConfig = {
				handleError: this.handleError.bind( this ),
				onChange: this.executeMethod.bind( this, 'onQueryChange' ),
				onEnter: this.executeMethod.bind( this, 'onEnter' ),
				logTypes: this.getData( 'ltPropLogTypes' ) || [],
				onSchemaSuggest: this.executeMethod.bind( this, 'onSchemaSuggest' )
			};

			this.parserHandle = ParserApp.registerLanguage(
				this.getMonaco(),
				this.getEditorInstance(),
				this.parserConfig
			);
		}
	},

	didConnect: function() {
		this.addObserver( 'ltPropLogTypes.[]', function() {
			if ( this.parserHandle ) {
				this.parserHandle.updateConfig( { logTypes: this.getData( 'ltPropLogTypes' ) || [] } );
			}
		}.bind( this ) );

		this.addObserver( 'ltPropValue', function() {
			var editorInstance = this.getEditorInstance();
			if ( editorInstance ) {
				var currentVal = editorInstance.getValue();
				var newVal = this.getData( 'ltPropValue' ) || '';
				if ( currentVal !== newVal ) {
					editorInstance.setValue( newVal );
				}
			}
		}.bind( this ) );
	},

	getEditor: function() {
		return this.$node.querySelector( 'lyte-editor' );
	},

	getEditorInstance: function() {
		var editor = this.getEditor(),
		comp = editor.component;

		return comp.data.editorInstance;
	},

	getMonaco: function() {
		var editor = this.getEditor(),
		comp = editor.component,
		monaco = comp.data.monaco;

		return monaco;
	},

	handleError: function( err ) {
		this.$node.querySelector( '.lyteAutoCompletionErrorDiv' ).textContent = err.msg;
	}

});

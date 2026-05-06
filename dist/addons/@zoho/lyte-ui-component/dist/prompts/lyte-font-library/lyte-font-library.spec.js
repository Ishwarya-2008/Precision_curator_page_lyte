jasmine.require({
	init: function() {
		var div = document.createElement( 'div' );
		div.setAttribute( 'id', 'dummy-font-library' );
		document.body.appendChild( div );
	},
	files: [
		"bower_components/lyte-dom/lyte-dom.js",
		"bower_components/lyte-dom/lyte-dom-migrate.js",
		"addons/@zoho/lyte-ui-component/dist/components/helpers/helpers.js",
        "addons/@zoho/lyte-ui-component/dist/components/lyte-font-dropdown.js",
        "addons/@zoho/lyte-ui-component/dist/components/lyte-font-menu.js",
        "addons/@zoho/lyte-ui-component/dist/components/lyte-font-button.js",



		"addons/@zoho/lyte-ui-component/dist/components/lyte-font-library.js",
		"addons/@zoho/lyte-ui-component/dist/theme/compiledCSS/default/ltr/lyte-ui-components.css",
		"I18n/en_US.js"
	]
});

function makeFontLibrary( fonts ) {
	var container = document.getElementById( 'dummy-font-library' );
	container.innerHTML = '<lyte-font-library></lyte-font-library>';

	var node = container.querySelector( 'lyte-font-library' );
	var comp = node.component;

	comp.setData( 'ltPropFonts', fonts || [] );
	comp._prepareFonts();

	return node;
}

function cleanupFontLibrary() {
	var container = document.getElementById( 'dummy-font-library' );
	if ( container ) {
		container.innerHTML = '';
	}

	var styleTag = document.getElementById( 'lyte-font-library-fonts' );
	if ( styleTag ) {
		styleTag.remove();
	}
}

describe( 'LYTE-FONT-LIBRARY Tests', function() {
	var sampleFonts;
	var fontLibraryNode;
	var component;

	beforeEach( function() {
		sampleFonts = [
			{
				name: 'Alpha Serif',
				type: 'serif',
				languages:  'English',
				variants: [
					{ weight: 400, style: 'normal', url: '//cdn/fonts/alpha-regular.woff2' },
					{ weight: 700, style: 'normal', url: '//cdn/fonts/alpha-bold.woff2' }
				]
			},
			{
				name: 'Beta Sans',
				type: '',
				languages: 'Tamil',
				variants: [
					{ weight: 400, style: 'normal', url: '//cdn/fonts/beta-regular.woff2' }
				]
			},
			{
				name: 'Gamma Sans',
				type: 'sansserif',
				languages: 'English, Tamil',
				variants: [
					{ weight: 400, style: 'normal', url: '//cdn/fonts/gamma-regular.woff2' },
					{ weight: 400, style: 'italic', url: '//cdn/fonts/gamma-italic.woff2' }
				]
			}
		];

		fontLibraryNode = makeFontLibrary( sampleFonts );
		component = fontLibraryNode.component;
	} );

	afterEach( function() {
		cleanupFontLibrary();
	} );

	it( 'normalizes fonts and resolves default display source from variants', function() {
		var fontList = component.getData( 'fontList' );
		expect( fontList.length ).toBe( 3 );
		expect( fontList[ 0 ].name ).toBe( 'Alpha Serif' );
		expect( fontList[ 0 ].url ).toBe( '//cdn/fonts/alpha-regular.woff2' );
		expect( fontList[ 0 ].displayWeight ).toBe( 400 );
		expect( fontList[ 0 ].displayStyle ).toBe( 'normal' );
	} );

	it( 'builds categories and keeps others as the last item', function() {
		var categories = component.getData( 'categories' );
		var categoryIds = categories.map( function( item ) {
			return item.id;
		} );

		expect( categoryIds.indexOf( 'others' ) ).toBe( categoryIds.length - 1 );
		expect( categoryIds ).toContain( 'serif' );
		expect( categoryIds ).toContain( 'sansserif' );
	} );

	it( 'builds language options from font metadata with all at first', function() {
		var options = component.getData( 'ltPropLanguageOptions' );
		expect( options[ 0 ] ).toBe( 'all' );
		expect( options ).toContain( 'English' );
		expect( options ).toContain( 'Tamil' );
	} );

	it( 'filters fonts by selected category and selected language', function() {
		component.setData( 'selectedCategory', 'others' );
		component.setData( 'selectedLanguage', 'Tamil' );
		component._updateDerivedLists();

		var filteredFonts = component.getData( 'filteredFonts' );
		expect( filteredFonts.length ).toBe( 1 );
		expect( filteredFonts[ 0 ].name ).toBe( 'Beta Sans' );
	} );

	it( 'filters all fonts when selectedLanguage is English', function() {
		component.setData( 'selectedCategory', 'all' );
		component.setData( 'selectedLanguage', 'English' );
		component.setData( 'searchText', '' );
		component._updateDerivedLists();

		var filteredFonts = component.getData( 'filteredFonts' );
		var names = filteredFonts.map( function( font ) {
			return font.name;
		} );

		expect( names ).toContain( 'Alpha Serif' );
		expect( names ).toContain( 'Gamma Sans' );
		expect( names ).not.toContain( 'Beta Sans' );
		expect( filteredFonts.length ).toBe( 2 );
	} );

	it( 'applies search text to filtered and visible fonts', function() {
        debugger;
		component.setData( 'selectedCategory', 'all' );
		component.setData( 'selectedLanguage', 'all' );
		component.setData( 'searchText', 'gamma' );
		component._updateDerivedLists();

		var filteredFonts = component.getData( 'filteredFonts' );
		var visibleFonts = component.getData( 'visibleFonts' );

		expect( filteredFonts.length ).toBe( 1 );
		expect( filteredFonts[ 0 ].name ).toBe( 'Gamma Sans' );
		expect( visibleFonts.length ).toBe( 1 );
		expect( visibleFonts[ 0 ].name ).toBe( 'Gamma Sans' );
	} );

	it( 'retains search and refilters results when language changes', function() {
		var filteredFonts;
		var names;

		component.setData( 'selectedCategory', 'all' );
		component.setData( 'searchText', 'a' );
		component.setData( 'selectedLanguage', 'English' );
		component._updateDerivedLists();

		filteredFonts = component.getData( 'filteredFonts' );
		names = filteredFonts.map( function( font ) {
			return font.name;
		} );

		expect( names ).toContain( 'Alpha Serif' );
		expect( names ).toContain( 'Gamma Sans' );
		expect( names ).not.toContain( 'Beta Sans' );
		expect( filteredFonts.length ).toBe( 2 );

		component.setData( 'selectedLanguage', 'Tamil' );
		component._updateDerivedLists();

		filteredFonts = component.getData( 'filteredFonts' );
		names = filteredFonts.map( function( font ) {
			return font.name;
		} );

		expect( names ).toContain( 'Beta Sans' );
		expect( names ).toContain( 'Gamma Sans' );
		expect( names ).not.toContain( 'Alpha Serif' );
		expect( filteredFonts.length ).toBe( 1 );
	} );

	it( 'supports pagination in visibleFonts based on fontPage and fontPageSize', function() {
		component.setData( 'searchText', '' );
		component.setData( 'selectedCategory', 'all' );
		component.setData( 'selectedLanguage', 'all' );
		component.setData( 'fontPageSize', 1 );
		component.setData( 'fontPage', 1 );
		component._updateDerivedLists();

		expect( component.getData( 'visibleFonts' ).length ).toBe( 1 );

		component.setData( 'fontPage', 2 );
		component._updateDerivedLists();
		expect( component.getData( 'visibleFonts' ).length ).toBe( 2 );
	} );

	it( 'adds and removes My Fonts through actions', function() {
		component.actions.addToMyFonts.call( component, 'Gamma Sans' );
		component.actions.addToMyFonts.call( component, 'Gamma Sans' );
		expect( component.getData( 'myFonts' ) ).toEqual( [ 'Gamma Sans' ] );

		component.actions.removeFromMyFonts.call( component, 'Gamma Sans' );
		expect( component.getData( 'myFonts' ).length ).toBe( 0 );
	} );

	it( 'clears My Fonts with removeAll action', function() {
		component.setData( 'myFonts', [ 'Alpha Serif', 'Gamma Sans' ] );
		component.actions.removeAllMyFonts.call( component );
		expect( component.getData( 'myFonts' ) ).toEqual( [] );
	} );

} );

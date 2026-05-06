Lyte.Router.configureDefaults({baseURL:'',history : "html5"});

Lyte.Router.configureRoutes(function(){
	this.route('index',{path:'/'});
	this.route('main',{path:'/dashboard-page'}, function() {
		this.route('dashboard',{path:'dashboard'});
		this.route('pipeline',{path:'pipeline'});
	});

});

Lyte.Router.beforeRouteTransition = function() {
	//console.log('before Route Change');
}

Lyte.Router.afterRouteTransition = function() {
	//console.log('after Route Change');
}

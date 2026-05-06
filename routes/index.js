Lyte.Router.registerRoute('index',{
	beforeModel: function() {
		this.transitionTo('main.dashboard');
	}
});

Lyte.Router.registerRoute('main',{
	renderTemplate : function(){
		return {outlet : "#outlet",component : "dashboard-page"};
	}
});

Lyte.Router.registerRoute('main.dashboard',{
	renderTemplate : function(){
		return {outlet : "#inner-outlet",component : "data-comp"};
	}
});

Lyte.Router.registerRoute('main.pipeline',{
	renderTemplate : function(){
		return {outlet : "#inner-outlet",component : "pipeline-content"};
	}
});


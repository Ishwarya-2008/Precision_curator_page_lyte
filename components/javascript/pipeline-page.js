Lyte.Component.register("pipeline-page", {
	data: function () {
		return {
			navBar: Lyte.attr('object', { default: null }),
			pipelineContent: Lyte.attr('object', { default: null })
		}
	},
	didRender: function () {
		if (!this.get('navBar')) {
			var navBarNode = this.$node.querySelector('nav-bar');
			var pcNode = this.$node.querySelector('pipeline-content');
			if (navBarNode && navBarNode.component && pcNode && pcNode.component) {
				this.setData('navBar', navBarNode.component);
				this.setData('pipelineContent', pcNode.component);
				navBarNode.component.setData('pipelineContent', pcNode.component);
			}
		}
	},
	actions: {
	},
	methods: {
	}
});

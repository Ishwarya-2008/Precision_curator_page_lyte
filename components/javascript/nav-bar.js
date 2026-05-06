Lyte.Component.register("nav-bar", {
	data: function () {
		return {
			pipelineContent: Lyte.attr('object', { default: null }),
			navLinks: Lyte.attr('array', {
				default:[
					{label: 'Dashboard', route: 'main.dashboard'},
					{label: 'Contacts', route: 'main.dashboard'},
					{label: 'Pipeline', route: 'main.pipeline'},
					{label: 'Analytics', route: 'main.dashboard'}
				]
			})
		}
	},
	actions: {
		searchByName: function (event) {
			var pipelineContent = this.get('pipelineContent');
			if (!pipelineContent) {
				return;
			}

			var searchTerm = event.target.value.toLowerCase();
			var deals = pipelineContent.get('deals');
			var stages = [
				{ name: "Prospecting", label: "PROSPECTING", colClass: "pros-col", dotClass: "pros", deals: [], count: 0 },
				{ name: "Qualification", label: "QUALIFICATION", colClass: "qual-col", dotClass: "qual", deals: [], count: 0 },
				{ name: "Proposal", label: "PROPOSAL", colClass: "pro-col", dotClass: "pro", deals: [], count: 0 },
				{ name: "Closed", label: "CLOSED", colClass: "close-col", dotClass: "close", deals: [], count: 0 }
			];

			deals.forEach(function (deal) {
				deal.isWon = deal.substatus === 'won';
				deal.isLost = deal.substatus === 'lost';
				deal.showCompany = !deal.substatus;

				if (searchTerm && !deal.company.toLowerCase().includes(searchTerm) && !deal.project.toLowerCase().includes(searchTerm) && !deal.value.toLowerCase().includes(searchTerm)) {
					return;
				}

				for (var i = 0; i < stages.length; i++) {
					if (deal.status === stages[i].name.toLowerCase()) {
						stages[i].deals.push(deal);
						stages[i].count++;
						break;
					}
				}
			});

			pipelineContent.setData('stages', stages);
		}
	},
	methods: {
	}
});

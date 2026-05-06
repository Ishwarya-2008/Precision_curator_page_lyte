var BASE_STAGES = [
	{ name: "Prospecting", label: "PROSPECTING", colClass: "pros-col", dotClass: "pros" },
	{ name: "Qualification", label: "QUALIFICATION", colClass: "qual-col", dotClass: "qual" },
	{ name: "Proposal", label: "PROPOSAL", colClass: "pro-col", dotClass: "pro" },
	{ name: "Closed", label: "CLOSED", colClass: "close-col", dotClass: "close" }
];

function distributeDeals(component) {
	var stages = BASE_STAGES.map(function (s) {
		return { name: s.name, label: s.label, colClass: s.colClass, dotClass: s.dotClass, deals: [], count: 0 };
	});
	var deals = component.get('deals');
	var searchTerm = (component.get('searchTerm') || '').toLowerCase();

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

	component.setData('stages', stages);
}

Lyte.Component.register("pipeline-content", {
	data: function () {
		return {
			sortIcon: Lyte.attr('string',{default: 'fa-solid fa-sort-up'}),
			stages: Lyte.attr('array', {
				default: [
					{
						name: "Prospecting",
						label: "PROSPECTING",
						count: 4,
						colClass: "pros-col",
						dotClass: "pros"
					},
					{
						name: "Qualification",
						label: "QUALIFICATION",
						count: 3,
						colClass: "qual-col",
						dotClass: "qual"
					},
					{
						name: "Proposal",
						label: "PROPOSAL",
						count: 5,
						colClass: "pro-col",
						dotClass: "pro"
					},
					{
						name: "Closed",
						label: "CLOSED",
						count: 10,
						colClass: "close-col",
						dotClass: "close"
					}
				]
			}),
			deals: Lyte.attr('array', {
				default: [
					{
						company: "TECH CORE",
						project: "Enterprise Cloud Migration",
						valueLabel: "Value",
						value: "$45,000",
						img: "/components/images/per2.jpg",
						status: "prospecting",
						cardClass: "tech",
					},
					{
						company: "GROWTH LAB",
						project: "Data Analytics Suite",
						valueLabel: "Value",
						value: "$12,800",
						img: "/components/images/per3.jpg",
						status: "prospecting",
						cardClass: "lab",
					},
					{
						company: "NEXUS CORP",
						project: "Infrastructure Overhaul v2",
						valueLabel: "Value",
						value: "$185,000",
						img: "/components/images/per4.jpg",
						status: "qualification",
						cardClass: "qual-tech",
					},
					{
						company: "BLUE SKY INC",
						project: "Mobile App Dev Phase 1",
						valueLabel: "Value",
						value: "$62,000",
						img: "/components/images/per5.jpg",
						status: "proposal",
						cardClass: "tech",
					},
					{
						company: "GLOBAL LOGISTICS",
						project: "Supply Chain AI Integration",
						valueLabel: "Value",
						value: "$310,000",
						img: "/components/images/per6.jpg",
						status: "proposal",
						cardClass: "lab",
						highValue: true,
					},
					{
						company: "WON",
						project: "Annual License Renewal",
						valueLabel: "Final Value",
						value: "$15,000",
						img: "/components/images/per8.jpg",
						status: "closed",
						cardClass: "tech",
						substatus: "won"
					},
					{
						company: "LOST",
						project: "Startup Mentorship Pkg",
						valueLabel: "Missed Opportunity",
						value: "$5,000",
						img: "",
						status: "closed",
						cardClass: "lab",
						substatus: "lost",
					},
					{
						company: "ALPHATECH",
						project: "Website Redesign",
						valueLabel: "Value",
						value: "$18,000",
						img: "/components/images/per1.jpg",
						status: "prospecting",
						cardClass: "tech",
					},
					{
						company: "NEXTGEN SOLUTIONS",
						project: "CRM Integration",
						valueLabel: "Value",
						value: "$27,500",
						img: "/components/images/per2.jpg",
						status: "prospecting",
						cardClass: "lab",
					},
					{
						company: "DATABRIDGE",
						project: "Big Data Pipeline Setup",
						valueLabel: "Value",
						value: "$95,000",
						img: "/components/images/per3.jpg",
						status: "qualification",
						cardClass: "qual-tech",
					},
					{
						company: "CYBERCORE",
						project: "Security Audit System",
						valueLabel: "Value",
						value: "$42,000",
						img: "/components/images/per4.jpg",
						status: "qualification",
						cardClass: "qual-tech",
					},
					{
						company: "BLUESKY INC",
						project: "E-commerce Mobile App",
						valueLabel: "Value",
						value: "$68,000",
						img: "/components/images/per5.jpg",
						status: "proposal",
						cardClass: "tech",
					},
					{
						company: "GLOBAL LOGISTICS",
						project: "AI Warehouse Automation",
						valueLabel: "Value",
						value: "$320,000",
						img: "/components/images/per6.jpg",
						status: "proposal",
						cardClass: "lab",
						highValue: true,
					},
					{
						company: "WON",
						project: "Cloud Migration Package",
						valueLabel: "Final Value",
						value: "$120,000",
						img: "/components/images/per2.jpg",
						status: "closed",
						cardClass: "tech",
						substatus: "won"
					},
					{
						company: "LOST",
						project: "Startup SaaS Platform",
						valueLabel: "Missed Opportunity",
						value: "$9,000",
						img: "",
						status: "closed",
						cardClass: "lab",
						substatus: "lost"
					}
				]
			}),
			sortAsc: Lyte.attr('boolean', { default: false })
		}
	},
	init: function () {
		distributeDeals(this);
	},
	actions: {
		sortByValue: function () {
			var stages = this.get('stages').slice();
			var sortAsc = this.get('sortAsc');
			stages.forEach(function (stage) {
				if (stage.deals) {
					stage.deals = stage.deals.slice().sort(function (a, b) {
						var valA = parseFloat(a.value.replace(/[$,]/g, '')) || 0;
						var valB = parseFloat(b.value.replace(/[$,]/g, '')) || 0;
						return sortAsc ? valA - valB : valB - valA;
					});
				}
			});
			this.setData('stages', stages);
			this.setData('sortAsc', !sortAsc);
			this.setData('sortIcon', !sortAsc ? 'fa-solid fa-sort-down' : 'fa-solid fa-sort-up');
		},
	},
	methods: {
	}
});

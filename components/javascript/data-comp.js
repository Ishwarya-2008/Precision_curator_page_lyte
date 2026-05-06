Lyte.Component.register("data-comp", {
	data: function () {
		return {
			sortAsc: Lyte.attr('boolean', { default: false }),
			sortIcon: Lyte.attr('string', { default: 'fa-solid fa-arrow-down-wide-short' }),
			loadCount: Lyte.attr('number', { default: 0 }),
			isLoading: Lyte.attr('boolean', { default: false }),
			entries: Lyte.attr('array', {
				default: [
					{
						icon: 'fa-regular fa-envelope',
						iconClass: 'email-icon',
						title: 'Follow-up: Q4 Strategy Review',
						date: 'Yesterday, 2:45 PM',
						dataDate: '2024-10-22T14:45:00',
						desc: 'Alexandra expressed interest in expanding the scope of the infrastructure project to include the EMEA region. Need to draft a revised proposal by Friday.',
						tags: ['Email Outbound', 'Project: CloudScale'],
						quote: false,
						people: null
					},
					{
						icon: 'fa-solid fa-phone',
						iconClass: 'call-icon',
						title: 'Inbound Discovery Call',
						date: 'Oct 18, 10:15 AM',
						dataDate: '2024-10-18T10:15:00',
						desc: '"We are looking for a partner who can manage the transition without downtime. Reliability is our #1 KPI."',
						tags: [],
						quote: true,
						people: { names: 'Alexandra & Marcus (14 mins)' }
					},
					{
						icon: 'fa-regular fa-file-lines',
						iconClass: 'note-icon',
						title: 'Private Note: Budget Sensitivity',
						date: 'Oct 15, 4:00 PM',
						dataDate: '2024-10-15T16:00:00',
						desc: 'Budget approval is currently with the CFO. Alexandra is an advocate but we need to demonstrate clear ROI over 24 months to secure the signature.',
						tags: [],
						quote: false,
						people: null
					}
				]
			}),
			dummyData: Lyte.attr('array', {
				default: [
					{
						icon: 'fa-regular fa-envelope',
						iconClass: 'email-icon',
						title: 'Proposal Draft Sent',
						date: 'Oct 12, 3:30 PM',
						dataDate: '2024-10-12T15:30:00',
						desc: 'Sent the revised cloud migration proposal with updated pricing tiers and SLA terms to Alexandra for internal review.',
						tags: ['Email Outbound', 'Project: CloudScale'],
						quote: false,
						people: null
					},
					{
						icon: 'fa-solid fa-phone',
						iconClass: 'call-icon',
						title: 'Technical Requirements Call',
						date: 'Oct 10, 11:00 AM',
						dataDate: '2024-10-10T11:00:00',
						desc: '"We need at least 99.95% uptime guarantee and a dedicated support channel for the first 6 months."',
						tags: [],
						quote: true,
						people: { names: 'Alexandra & DevOps Lead (22 mins)' }
					},
					{
						icon: 'fa-regular fa-file-lines',
						iconClass: 'note-icon',
						title: 'Private Note: Competitor Intel',
						date: 'Oct 8, 5:15 PM',
						dataDate: '2024-10-08T17:15:00',
						desc: 'Neotech is also evaluating a proposal from Skyward Systems. Their pricing is aggressive but lacks the managed services layer we offer.',
						tags: [],
						quote: false,
						people: null
					},
					{
						icon: 'fa-regular fa-envelope',
						iconClass: 'email-icon',
						title: 'Meeting Recap: Kickoff Alignment',
						date: 'Oct 5, 9:00 AM',
						dataDate: '2024-10-05T09:00:00',
						desc: 'Shared meeting notes from the kickoff alignment session. Action items include finalizing the migration timeline and assigning workstream leads.',
						tags: ['Email Outbound', 'Internal'],
						quote: false,
						people: null
					},
					{
						icon: 'fa-solid fa-phone',
						iconClass: 'call-icon',
						title: 'Outbound Follow-up Call',
						date: 'Oct 2, 2:00 PM',
						dataDate: '2024-10-02T14:00:00',
						desc: '"Budget discussions are progressing. The CFO wants a phased rollout option before signing off."',
						tags: [],
						quote: true,
						people: { names: 'Marcus & Finance Team (18 mins)' }
					}
				]
			}),
			metaData: Lyte.attr('array', {
				default:[
					{
						label:'Email Address', value:'alexandra.v@neotach.com'
					},
					{
						label:'Phone Number', value:'+1 (555) 012-9984'
					},
					{
						label:'Location', value:'San Francisco, CA'
					},
					{
						label:'Timezone', value:'PST (UTC-8)'
					}
				]
			})
		}
	},
	actions: {
		openNotePopup: function () {
			var popupEl = this.$node.querySelector('popup-overlay');
			if (popupEl) {
					popupEl.component.setData('showPopup', true);
			}
		},
		sortTimeline: function () {
			var entries = this.get('entries');
			var sortAsc = this.get('sortAsc');
			var sorted = entries.slice().sort(function (a, b) {
				var dateA = new Date(a.dataDate);
				var dateB = new Date(b.dataDate);
				return sortAsc ? dateB - dateA : dateA - dateB;
			});
			this.setData('entries', sorted);
			this.setData('sortAsc', !sortAsc);
			this.setData('sortIcon', !sortAsc ? 'fa-solid fa-arrow-up-short-wide' : 'fa-solid fa-arrow-down-wide-short');
		},
		loadMore: function () {
			var self = this;
			self.setData('isLoading', true);
			setTimeout(function () {
				var dummyData = self.get('dummyData');
				for (var i = 0; i < dummyData.length; i++) {
					Lyte.arrayUtils(self.get('entries'), 'push', dummyData[i]);
				}
				self.setData('loadCount', self.get('loadCount') + 1);
				self.setData('isLoading', false);
			}, 1000);
		}
	},
	didRender: function () { },
	methods: {}
});

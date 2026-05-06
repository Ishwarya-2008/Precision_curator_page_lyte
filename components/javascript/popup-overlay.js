Lyte.Component.register("popup-overlay", {
	data: function () {
		return {
			showPopup: Lyte.attr("boolean", { default: false }),

			title: Lyte.attr("string"),
			description: Lyte.attr("string"),
			tags: Lyte.attr("string"),

			selectedType: Lyte.attr("string", { default: "note" }),

			noteTypes: Lyte.attr("array", {
				default: [
					{ label: "Private Note", value: "note" },
					{ label: "Email", value: "email" },
					{ label: "Call", value: "call" }
				]
			})
		}
	},
	actions: {
		addNote: function () {
			var title = this.get('title');
			var description = this.get('description');
			var tagsRaw = this.get('tags');
			var type = this.get('selectedType');

			var titleEl = document.getElementById('note-title');
			var descEl = document.getElementById('note-description');
			var tagsEl = document.getElementById('note-tags');

			if (titleEl) {
				title = titleEl.get('ltPropValue');
			}
			if (descEl) {
				description = descEl.get('ltPropValue');
			}
			if (tagsEl) {
				tagsRaw = tagsEl.get('ltPropValue');
			}

			if (!title || !description) {
				alert('Please fill in title and description.');
				return;
			}

			var now = new Date();
			var dateStr = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ', ' +
				now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
			var isoDate = now.toISOString();

			var iconMap = { note: 'fa-regular fa-file-lines', email: 'fa-regular fa-envelope', call: 'fa-solid fa-phone' };
			var iconClassMap = { note: 'note-icon', email: 'email-icon', call: 'call-icon' };

			var parsedTags = [];
			if (tagsRaw) {
				parsedTags = tagsRaw.split(',').map(function (t) { return t.trim(); }).filter(function (t) { return t; });
			}

			var newEntry = {
				icon: iconMap[type],
				iconClass: iconClassMap[type],
				title: title,
				date: dateStr,
				dataDate: isoDate,
				desc: description,
				tags: parsedTags,
				quote: false,
				people: null
			};

			var dataCompEl = document.querySelector('data-comp');
			if (dataCompEl && dataCompEl.component) {
				var entries = dataCompEl.component.get('entries').slice();
				var isAscendingOrder = dataCompEl.component.get('sortAsc');
				if (isAscendingOrder) {
					Lyte.arrayUtils(entries, 'push', newEntry);
				} else {
					Lyte.arrayUtils(entries, 'insertAt', 0, newEntry);
				}
				dataCompEl.component.setData('entries', entries);
			}
			this.setData('showPopup', false);

			if (titleEl && titleEl.component) {
				titleEl.component.setData('ltPropValue', '');
			}
			if (descEl && descEl.component) {
				descEl.component.setData('ltPropValue', '');
			}
			if (tagsEl && tagsEl.component) {
				tagsEl.component.setData('ltPropValue', '');
			}
			this.setData('title', '');
			this.setData('description', '');
			this.setData('tags', '');
			this.setData('selectedType', 'note');
			
		},
		closeNotePopup: function () {
			this.setData('showPopup', false);
		},
		typeChanged: function (event) {
			var selectedValue = event.target.getAttribute('lt-prop-selected') || event.target.value;
			this.setData('selectedType', selectedValue);
		}
	},
	didRender: function () {
		this.setData('selectedType', 'note');
	},
	methods: {}
});
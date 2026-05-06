/**
 * Chat panel component that renders a threaded conversation feed
 * @component lyte-chat-panel
 * @version 1.0.0
 */

Lyte.Component.register('lyte-chat-panel', {
	_lyteUtilFunctions: ['scrollToBottom', 'clearInput'],

	data: function () {
		return {
			/**
			 * @componentProperty {array} ltPropChats=[]
			 * @input
			 * Each item: { userId, createdBy, content, createdOn, avatar? }
			 */
			'ltPropChats': Lyte.attr('array', {
				'default': _lyteUiUtils.resolveDefaultValue('lyte-chat-panel', 'chats', []),
				input: true
			}),
			/**
			 * @componentProperty {string} ltPropPlaceholder=Enter your message here...
			 * @input
			 */
			'ltPropPlaceholder': Lyte.attr('string', {
				'default': _lyteUiUtils.resolveDefaultValue('lyte-chat-panel', 'placeholder', 'Enter your message here...'),
				input: true
			}),
			/**
			 * @componentProperty {string} ltPropClass=""
			 * @input
			 */
			'ltPropClass': Lyte.attr('string', {
				'default': _lyteUiUtils.resolveDefaultValue('lyte-chat-panel', 'class', ''),
				input: true
			}),
			/**
			 * @componentProperty {object} ltPropCurrentUser={}
			 * @input
			 * Shape: { userId, createdBy, avatar? }
			 */
			'ltPropCurrentUser': Lyte.attr('object', {
				'default': _lyteUiUtils.resolveDefaultValue('lyte-chat-panel', 'currentUser', {}),
				input: true
			}),
			/**
			 * @componentProperty {array} ltPropTyping=[]
			 * @input
			 * Users currently typing. Each item: { userId, createdBy, avatar? }
			 */
			'ltPropTyping': Lyte.attr('array', {
				'default': _lyteUiUtils.resolveDefaultValue('lyte-chat-panel', 'typing', []),
				input: true
			}),
			/**
			 * @componentProperty {string} ltPropMaxHeight=""
			 * @input
			 */
			'ltPropMaxHeight': Lyte.attr('string', {
				'default': _lyteUiUtils.resolveDefaultValue('lyte-chat-panel', 'maxHeight', ''),
				input: true
			}),
			/**
			 * @componentProperty {number} ltPropUnreadCount=0
			 * @input
			 * @output
			 */
			'ltPropUnreadCount': Lyte.attr('number', {
				'default': _lyteUiUtils.resolveDefaultValue('lyte-chat-panel', 'unreadCount', 0),
				input: true,
				output: true
			}),
			/**
			 * @experimental processedChats
			 */
			'processedChats': Lyte.attr('array', { 'default': [] }),
			/**
			 * @experimental inputValue
			 */
			'inputValue': Lyte.attr('string', { 'default': '' })
		};
	},

	init: function () {
		this._colorMap = {};
		this._colorIdx = 0;
		this._msgContents = {};
		this._onFeedScroll = null;
		this._onInputFocus = null;
		this._typingTimer = null;
		this._isTyping = false;
		this._processChats();
	},

	didConnect: function () {
		var self = this;
		this._applyMaxHeight();
		this._renderMarkdown();
		this._scrollToBottom();
		this._attachListeners();

		this.$node.scrollToBottom = function () {
			self._scrollToBottom();
		};
		this.$node.clearInput = function () {
			self._clearInputDOM();
		};
	},

	didDestroy: function () {
		this._detachListeners();
		delete this.$node.scrollToBottom;
		delete this.$node.clearInput;
	},

	_getColorClass: function (userId) {
		var palette = [
			'lyteChatColor0',
			'lyteChatColor1',
			'lyteChatColor2',
			'lyteChatColor3',
			'lyteChatColor4',
			'lyteChatColor5'
		];
		if (!this._colorMap[userId]) {
			this._colorMap[userId] = palette[this._colorIdx % palette.length];
			this._colorIdx++;
		}
		return this._colorMap[userId];
	},

	_formatDate: function (date) {
		var days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
		var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
		return days[date.getDay()] + ', ' + this._pad(date.getDate()) + ' ' + months[date.getMonth()] + ' ' + date.getFullYear();
	},

	_formatTime: function (date) {
		var h = date.getHours();
		var m = date.getMinutes();
		var ampm = h >= 12 ? 'pm' : 'am';
		h = h % 12 || 12;
		return h + ':' + this._pad(m) + ampm;
	},

	_pad: function (n) {
		return n < 10 ? '0' + n : '' + n;
	},

	_getInitial: function (name) {
		return name ? name.charAt(0).toUpperCase() : '?';
	},

	_processChats: function () {
		var chats = this.getData('ltPropChats') || [];
		var groups = [];
		var currentGroup = null;
		var prevDateKey = null;
		var prevUserId = null;
		var newContents = {};
		var msgIdx = 0;
		var i, chat, date, dateKey, id, showHeader;

		for (i = 0; i < chats.length; i++) {
			chat = chats[i];
			date = new Date(chat.createdOn);
			dateKey = date.toDateString();
			showHeader = (dateKey !== prevDateKey) || (chat.userId !== prevUserId);

			if (dateKey !== prevDateKey) {
				currentGroup = {
					dateLabel: this._formatDate(date),
					messages: []
				};
				groups.push(currentGroup);
				prevDateKey = dateKey;
			}

			id = 'cpm-' + msgIdx++;
			newContents[id] = chat.content || '';

			currentGroup.messages.push({
				id: id,
				createdBy: chat.createdBy || '',
				initial: this._getInitial(chat.createdBy),
				avatar: chat.avatar || '',
				timeLabel: this._formatTime(date),
				colorClass: this._getColorClass(chat.userId || chat.createdBy),
				showHeader: showHeader
			});

			prevUserId = chat.userId;
		}

		this._msgContents = newContents;
		this.setData('processedChats', groups);
	},

	_renderMarkdown: function () {
		var contentEls = this.$node.querySelectorAll('.lyteChatMsgContent[data-msg-id]');
		var i, el, id, content;
		for (i = 0; i < contentEls.length; i++) {
			el = contentEls[i];
			id = el.getAttribute('data-msg-id');
			content = this._msgContents[id];
			if (content !== undefined) {
				el.innerHTML = '';
				el.appendChild($L.markdown(content));
			}
		}
	},

	_scrollToBottom: function () {
		var feed = this.$node.querySelector('.lyteChatFeed');
		if (feed) {
			feed.scrollTop = feed.scrollHeight;
		}
	},

	_clearInputDOM: function () {
		this.setData('inputValue', '');
		var input = this.$node.querySelector('.lyteChatInputField');
		if (input) {
			input.value = '';
		}
	},

	_sendMessage: function () {
		var value = this.getData('inputValue').trim();
		if (!value) {
			return;
		}
		var currentUser = this.getData('ltPropCurrentUser') || {};
		var newChat = {
			userId: currentUser.userId || '',
			createdBy: currentUser.createdBy || '',
			avatar: currentUser.avatar || '',
			content: value,
			createdOn: new Date().toISOString()
		};
		clearTimeout(this._typingTimer);
		this._fireTyping(false);
		Lyte.arrayUtils(this.getData('ltPropChats'), 'push', newChat);
		if (this.getMethods('onSend')) {
			/**
			 * @method onSend
			 * @version 1.0.0
			 * @param {string} value
			 * @param {object} newChat
			 * @param {object} component
			 */
			this.executeMethod('onSend', value, newChat, this.$node);
		}
		this._clearInputDOM();
	},

	_attachListeners: function () {
		var self = this;
		var feed = this.$node.querySelector('.lyteChatFeed');
		var input = this.$node.querySelector('.lyteChatInputField');

		this._onFeedScroll = function () {
			if (self._isAtBottom()) {
				self._markAllRead();
			}
		};
		this._onInputFocus = function () {
			if (self._isAtBottom()) {
				self._markAllRead();
			}
		};

		if (feed) {
			feed.addEventListener('scroll', this._onFeedScroll);
		}
		if (input) {
			input.addEventListener('focus', this._onInputFocus);
		}
	},

	_detachListeners: function () {
		var feed = this.$node.querySelector('.lyteChatFeed');
		var input = this.$node.querySelector('.lyteChatInputField');

		if (feed && this._onFeedScroll) {
			feed.removeEventListener('scroll', this._onFeedScroll);
		}
		if (input && this._onInputFocus) {
			input.removeEventListener('focus', this._onInputFocus);
		}
	},

	_isAtBottom: function () {
		var feed = this.$node.querySelector('.lyteChatFeed');
		if (!feed) {
			return true;
		}
		return feed.scrollTop + feed.clientHeight >= feed.scrollHeight - 10;
	},

	_markAllRead: function () {
		if (this.getData('ltPropUnreadCount') === 0) {
			return;
		}
		this.setData('ltPropUnreadCount', 0);
		if (this.getMethods('onRead')) {
			/**
			 * @method onRead
			 * @version 1.0.0
			 * @param {object} component
			 */
			this.executeMethod('onRead', this.$node);
		}
	},

	_fireTyping: function (isTyping) {
		if (this._isTyping === isTyping) {
			return;
		}
		this._isTyping = isTyping;
		if (this.getMethods('onTyping')) {
			/**
			 * @method onTyping
			 * @version 1.0.0
			 * @param {boolean} isTyping
			 * @param {object} component
			 */
			this.executeMethod('onTyping', isTyping, this.$node);
		}
	},

	_applyMaxHeight: function () {
		var maxHeight = this.getData('ltPropMaxHeight');
		this.$node.style.maxHeight = maxHeight || '';
	},

	maxHeightObserver: function () {
		this._applyMaxHeight();
	}.observes('ltPropMaxHeight').on('didConnect'),

	typingObserver: function () {
		if (this.getData('ltPropTyping').length > 0) {
			this._scrollToBottom();
		}
	}.observes('ltPropTyping.[]').on('didConnect'),

	chatsObserver: function () {
		var self = this;
		var wasAtBottom = this._isAtBottom();
		this._processChats();
		setTimeout(function () {
			self._renderMarkdown();
			if (wasAtBottom) {
				self._scrollToBottom();
				self._markAllRead();
			}
		}, 0);
	}.observes('ltPropChats.[]').on('didConnect'),

	actions: {
		handleInput: function (event) {
			var self = this;
			this.setData('inputValue', event.target.value);
			if (event.target.value) {
				this._fireTyping(true);
				clearTimeout(this._typingTimer);
				this._typingTimer = setTimeout(function () {
					self._fireTyping(false);
				}, 2000);
			} else {
				clearTimeout(this._typingTimer);
				this._fireTyping(false);
			}
		},

		handleKeydown: function (event) {
			if (event.key === 'Enter' && !event.shiftKey) {
				event.preventDefault();
				this._sendMessage();
			}
		},

		handleSend: function () {
			this._sendMessage();
		},

		handleUnreadBannerClick: function () {
			this._scrollToBottom();
			this._markAllRead();
		},

		handleAttach: function () {
			if (this.getMethods('onAttach')) {
				/**
				 * @method onAttach
				 * @version 1.0.0
				 * @param {object} component
				 */
				this.executeMethod('onAttach', this.$node);
			}
		}
	},

	scrollToBottom: function () {
		this._scrollToBottom();
	},

	clearInput: function () {
		this._clearInputDOM();
	}
});

/**
 * @syntax nonYielded
 * <lyte-chat-panel></lyte-chat-panel>
 */

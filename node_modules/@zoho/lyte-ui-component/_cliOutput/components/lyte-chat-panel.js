/**
 * Chat panel component that renders a threaded conversation feed
 * @component lyte-chat-panel
 * @version 1.0.0
 */

Lyte.Component.register('lyte-chat-panel', {
_template:"<template tag-name=\"lyte-chat-panel\"> <div class=\"lyteChatPanel {{ltPropClass}}\" ondragenter=\"{{action('handleDragEnter', event)}}\" ondragover=\"{{action('handleDragOver', event)}}\" ondragleave=\"{{action('handleDragLeave', event)}}\" ondrop=\"{{action('handleDrop', event)}}\"> <div class=\"lyteChatFeed\"> <template is=\"for\" items=\"{{processedChats}}\" item=\"group\" index=\"index\"> <div class=\"lyteChatDateSep\"> <span class=\"lyteChatDateLabel\">{{group.dateLabel}}</span> </div> <template is=\"for\" items=\"{{group.messages}}\" item=\"msg\" index=\"index\"> <div class=\"{{if(expHandlers(msg.showHeader,'!'),'lyteChatItem lyteChatItemContinued','lyteChatItem')}}\"> <div class=\"lyteChatAvatarWrap\"> <template is=\"if\" value=\"{{msg.showHeader}}\"><template case=\"true\"> <img class=\"lyteChatAvatar\" src=\"{{msg.avatar}}\" alt=\"{{msg.createdBy}}\"> </template></template> </div> <div class=\"lyteChatBubble\" data-chat-key=\"{{msg.chatKey}}\"> <template is=\"if\" value=\"{{msg.showHeader}}\"><template case=\"true\"> <span class=\"lyteChatSender {{msg.colorClass}}\">{{msg.createdBy}}</span> </template></template> <div class=\"lyteChatMsgContent\" data-msg-id=\"{{msg.id}}\"></div> <span class=\"lyteChatTime\">{{msg.timeLabel}}</span> </div> </div> </template> </template> </div> <template is=\"if\" value=\"{{ltPropTyping.length}}\"><template case=\"true\"> <div class=\"lyteChatTypingArea\"> <template is=\"for\" items=\"{{ltPropTyping}}\" item=\"typer\" index=\"index\"> <div class=\"lyteChatItem lyteChatTypingItem\"> <div class=\"lyteChatAvatarWrap\"> <img class=\"lyteChatAvatar\" src=\"{{typer.avatar}}\" alt=\"{{typer.createdBy}}\"> </div> <div class=\"lyteChatBubble lyteChatTypingBubble\"> <span class=\"lyteChatTypingDot\"></span> <span class=\"lyteChatTypingDot\"></span> <span class=\"lyteChatTypingDot\"></span> </div> </div> </template> </div> </template></template> <template is=\"if\" value=\"{{expHandlers(ltPropUnreadCount,'>',0)}}\"><template case=\"true\"> <div class=\"lyteChatUnreadBanner\" onclick=\"{{action('handleUnreadBannerClick')}}\"> <span class=\"lyteChatUnreadIcon\">↓</span> <span class=\"lyteChatUnreadText\">{{ltPropUnreadCount}} Unread Message{{expHandlers(expHandlers(ltPropUnreadCount,'&gt;',1),'?:','s','')}}</span> </div> </template></template> <template is=\"if\" value=\"{{ltPropAttachments.length}}\"><template case=\"true\"> <div class=\"lyteChatAttachmentRow\"> <template is=\"for\" items=\"{{ltPropAttachments}}\" item=\"att\" index=\"idx\"> <div class=\"lyteChatAttachment\"> <img class=\"lyteChatAttachPreview\" src=\"{{expHandlers(att.thumbnail,'||',att.placeholderSrc)}}\" data-lytecbox-href=\"{{att.colorboxSrc}}\" data-lytecbox-title=\"{{att.name}}\" alt=\"{{att.name}}\"> <template is=\"if\" value=\"{{expHandlers(att.isImage,'!')}}\"><template case=\"true\"> <span class=\"lyteChatAttachFileExt\">{{att.ext}}</span> </template></template> <lyte-button class=\"lyteChatAttachRemoveBtn\" on-click=\"{{action('removeAttachment', idx)}}\"> <template is=\"registerYield\" yield-name=\"text\">×</template> </lyte-button> </div> </template> </div> </template></template> <div class=\"lyteChatInputArea\"> <input type=\"file\" multiple=\"\" class=\"lyteChatFileInput\" onchange=\"{{action('handleFileInputChange', event)}}\"> <lyte-button id=\"lyteChatAttachTrigger\" class=\"lyteChatAttachBtn\" lt-prop-type=\"button\"> <template is=\"registerYield\" yield-name=\"text\">+</template> </lyte-button> <lyte-menu lt-prop-query=\"#lyteChatAttachTrigger\" lt-prop-event=\"click\" lt-prop-yield=\"true\" on-menu-click=\"{{method('handleAttachMenuClick')}}\"> <template is=\"registerYield\" yield-name=\"yield\"> <template is=\"if\" value=\"{{ltPropAttachMenuYield}}\"><template case=\"true\"> <lyte-yield yield-name=\"attachMenu\"></lyte-yield> </template><template case=\"false\"> <lyte-menu-body> <lyte-menu-item data-value=\"attach-files\"> <lyte-menu-label>Attach Files</lyte-menu-label> </lyte-menu-item> <lyte-menu-item data-value=\"grab-screen\"> <lyte-menu-label>Grab Screen</lyte-menu-label> </lyte-menu-item> </lyte-menu-body> </template></template> </template> </lyte-menu> <input class=\"lyteChatInputField\" type=\"text\" placeholder=\"{{ltPropPlaceholder}}\" oninput=\"{{action('handleInput', event)}}\" onkeydown=\"{{action('handleKeydown', event)}}\"> </div> <template is=\"if\" value=\"{{isDragActive}}\"><template case=\"true\"> <div class=\"lyteChatDropOverlay\"> <div class=\"lyteChatDropText\">Drop files to attach</div> </div> </template></template> </div> <lyte-colorbox lt-prop=\"{&quot;selectors&quot;: [&quot;.lyteChatAttachPreview&quot;, &quot;.lyteChatMsgFileImg&quot;]}\" lt-prop-type=\"image\"></lyte-colorbox> </template>",
_dynamicNodes : [{"type":"attr","position":[1]},{"type":"attr","position":[1,1,1]},{"type":"for","position":[1,1,1],"dynamicNodes":[{"type":"text","position":[1,1,0]},{"type":"attr","position":[3]},{"type":"for","position":[3],"dynamicNodes":[{"type":"attr","position":[1]},{"type":"attr","position":[1,1,1]},{"type":"if","position":[1,1,1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}}},{"type":"attr","position":[1,3]},{"type":"attr","position":[1,3,1]},{"type":"if","position":[1,3,1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"},{"type":"text","position":[1,0],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}}},{"type":"attr","position":[1,3,3]},{"type":"text","position":[1,3,5,0]}]}]},{"type":"attr","position":[1,3]},{"type":"if","position":[1,3],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1,1],"caseName":"true"},{"type":"for","position":[1,1],"dynamicNodes":[{"type":"attr","position":[1,1,1]}],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}}},{"type":"attr","position":[1,5]},{"type":"if","position":[1,5],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"},{"type":"text","position":[1,3,0],"caseName":"true"},{"type":"text","position":[1,3,2],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}}},{"type":"attr","position":[1,7]},{"type":"if","position":[1,7],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1,1],"caseName":"true"},{"type":"for","position":[1,1],"dynamicNodes":[{"type":"attr","position":[1,1]},{"type":"attr","position":[1,3]},{"type":"if","position":[1,3],"cases":{"true":{"dynamicNodes":[{"type":"text","position":[1,0],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}}},{"type":"attr","position":[1,5]},{"type":"registerYield","position":[1,5,1],"dynamicNodes":[]},{"type":"componentDynamic","position":[1,5]}],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}}},{"type":"attr","position":[1,9,1]},{"type":"registerYield","position":[1,9,3,1],"dynamicNodes":[]},{"type":"componentDynamic","position":[1,9,3]},{"type":"attr","position":[1,9,5]},{"type":"registerYield","position":[1,9,5,1],"dynamicNodes":[{"type":"attr","position":[1]},{"type":"if","position":[1],"cases":{"true":{"dynamicNodes":[{"type":"insertYield","position":[1],"caseName":"true"}]},"false":{"dynamicNodes":[{"type":"componentDynamic","position":[1,1,1],"caseName":"false"},{"type":"componentDynamic","position":[1,1],"caseName":"false"},{"type":"componentDynamic","position":[1,3,1],"caseName":"false"},{"type":"componentDynamic","position":[1,3],"caseName":"false"},{"type":"componentDynamic","position":[1],"caseName":"false"}]}},"default":{},"_dChild":{"true":{},"false":{}}}]},{"type":"componentDynamic","position":[1,9,5]},{"type":"attr","position":[1,9,7]},{"type":"attr","position":[1,11]},{"type":"if","position":[1,11],"cases":{"true":{"dynamicNodes":[]}},"default":{},"_dChild":{"true":{}}},{"type":"componentDynamic","position":[3]}],
_observedAttributes :["ltPropChats","ltPropPlaceholder","ltPropClass","ltPropCurrentUser","ltPropTyping","ltPropMaxHeight","ltPropUnreadCount","ltPropAttachments","ltPropAttachMenuYield","isDragActive","processedChats","inputValue"],
_observedAttributesType :["array","string","string","object","array","string","number","array","boolean","boolean","array","string"],

	_lyteUtilFunctions: ['scrollToBottom', 'clearInput', 'addImagesToChat'],

	data: function () {
		return {
			/**
			 * @componentProperty {array} ltPropChats=[]
			 * @input
			 * Each item: { userId, createdBy, content, createdOn, avatar?, files? }
			 * files: [{ name, type, url, thumbnail? }]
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
			 * @componentProperty {array} ltPropAttachments=[]
			 * @input
			 * Files staged in the composer before send.
			 * Each item: { name, type, url, thumbnail, isImage, ext, placeholderSrc, colorboxSrc, file, __isObjectUrl }
			 */
			'ltPropAttachments': Lyte.attr('array', {
				'default': _lyteUiUtils.resolveDefaultValue('lyte-chat-panel', 'attachments', []),
				input: true
			}),
			/**
			 * @componentProperty {boolean} ltPropAttachMenuYield=false
			 * @input
			 * When true, the attach menu content is yielded by the consumer instead of the default items.
			 */
			'ltPropAttachMenuYield': Lyte.attr('boolean', {
				'default': _lyteUiUtils.resolveDefaultValue('lyte-chat-panel', 'attachMenuYield', false),
				input: true
			}),
			/**
			 * @experimental isDragActive
			 */
			'isDragActive': Lyte.attr('boolean', { 'default': false }),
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
		this.colorMap = {};
		this.colorIdx = 0;
		this.msgContents = {};
		this.msgChatKeys = {};
		this.msgFiles = {};
		this.onFeedScroll = null;
		this.onInputFocus = null;
		this.typingTimer = null;
		this.isTyping = false;
		this.processChats();
	},

	didConnect: function () {
		var self = this;
		this.applyMaxHeight();
		this.renderMarkdown();
		this.renderChatFiles();
		this.scrollFeedToBottom();
		this.attachListeners();

		this.$node.scrollToBottom = function () {
			self.scrollFeedToBottom();
		};
		this.$node.clearInput = function () {
			self.clearInputDOM();
		};
		this.$node.addImagesToChat = function (chatObj, filesToShow) {
			self.addImagesToChat(chatObj, filesToShow);
		};
	},

	didDestroy: function () {
		this.removeAllAttachments();
		this.detachListeners();
		delete this.$node.scrollToBottom;
		delete this.$node.clearInput;
		delete this.$node.addImagesToChat;
	},

	/* ── Color helpers ── */

	getColorClass: function (userId) {
		var palette = [
			'lyteChatColor0',
			'lyteChatColor1',
			'lyteChatColor2',
			'lyteChatColor3',
			'lyteChatColor4',
			'lyteChatColor5'
		];
		if (!this.colorMap[userId]) {
			this.colorMap[userId] = palette[this.colorIdx % palette.length];
			this.colorIdx++;
		}
		return this.colorMap[userId];
	},

	/* ── Date / time helpers ── */

	formatDate: function (date) {
		var days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
		var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
		return days[date.getDay()] + ', ' + this.pad(date.getDate()) + ' ' + months[date.getMonth()] + ' ' + date.getFullYear();
	},

	formatTime: function (date) {
		var h = date.getHours();
		var m = date.getMinutes();
		var ampm = h >= 12 ? 'pm' : 'am';
		h = h % 12 || 12;
		return h + ':' + this.pad(m) + ampm;
	},

	pad: function (n) {
		return n < 10 ? '0' + n : '' + n;
	},

	getInitial: function (name) {
		return name ? name.charAt(0).toUpperCase() : '?';
	},

	/* ── File helpers ── */

	isImageFile: function (file) {
		var type = file && file.type ? String(file.type).toLowerCase() : '';
		var candidate;

		if (type.indexOf('image/') === 0) {
			return true;
		}

		candidate = (
			(file && file.url) ||
			(file && file.thumbnail) ||
			(file && file.name) ||
			''
		).toLowerCase();

		return /\.(avif|bmp|gif|ico|jpe?g|png|svg|webp)(\?|#|$)/.test(candidate);
	},

	getFileExt: function (file) {
		var name = (file && file.name) ? file.name : '';
		var parts = name.split('.');
		return parts.length > 1 ? parts[parts.length - 1].slice(0, 5).toUpperCase() : 'FILE';
	},

	getFilePlaceholderSrc: function (file) {
		var ext = this.getFileExt(file);
		var svg = '<svg xmlns="htt' + 'p://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">'
			+ '<rect width="200" height="200" rx="12" fill="#e8eaf0"/>'
			+ '<rect x="60" y="50" width="80" height="100" rx="6" fill="#fff" stroke="#c5cae9" stroke-width="2"/>'
			+ '<rect x="60" y="50" width="80" height="100" rx="6" fill="#fff"/>'
			+ '<polyline points="120,50 120,80 140,80" fill="none" stroke="#c5cae9" stroke-width="2"/>'
			+ '<polygon points="120,50 140,80 120,80" fill="#e8eaf0" stroke="#c5cae9" stroke-width="1"/>'
			+ '<text x="100" y="128" font-size="18" font-weight="bold" text-anchor="middle" fill="#5c6bc0" font-family="sans-serif">'
			+ ext
			+ '</text>'
			+ '</svg>';
		return 'data:image/svg+xml,' + encodeURIComponent(svg);
	},

	buildAttachmentsFromFiles: function (files) {
		if (!files || !files.length) {
			return [];
		}
		var list = [];
		var i, file, isImg, objectUrl, ext, placeholderSrc;

		for (i = 0; i < files.length; i++) {
			file = files[i];
			if (!file) {
				continue;
			}
			isImg = file.type && file.type.indexOf('image/') === 0;
			objectUrl = URL.createObjectURL(file);
			ext = this.getFileExt(file);
			placeholderSrc = isImg ? null : this.getFilePlaceholderSrc(file);

			list.push({
				name: file.name || 'Attachment',
				type: file.type || '',
				size: file.size || 0,
				url: objectUrl,
				thumbnail: isImg ? objectUrl : null,
				placeholderSrc: placeholderSrc,
				colorboxSrc: isImg ? objectUrl : placeholderSrc,
				isImage: isImg,
				ext: ext,
				file: file,
				__isObjectUrl: true
			});
		}
		return list;
	},

	revokeAttachmentUrl: function (attachment) {
		if (attachment && attachment.__isObjectUrl && attachment.url) {
			try {
				URL.revokeObjectURL(attachment.url);
			} catch (e) {
				// ignore
			}
		}
	},

	removeAllAttachments: function () {
		var attachments = this.getData('ltPropAttachments') || [];
		var i;

		for (i = 0; i < attachments.length; i++) {
			this.revokeAttachmentUrl(attachments[i]);
		}

		this.setData('ltPropAttachments', []);
		this.reinitColorbox();
	},

	/* ── Chat key ── */

	getChatKey: function (chat, index) {
		return chat && chat.id != null ? String(chat.id) : ('idx-' + index);
	},

	buildLoadingFilesFromAttachments: function (attachments) {
		var list = [];
		var i, attachment;
		for (i = 0; i < attachments.length; i++) {
			attachment = attachments[i];
			if (!attachment) {
				continue;
			}
			list.push({
				name: attachment.name || 'Attachment',
				type: attachment.type || '',
				isImage: attachment.isImage || false,
				isLoading: true
			});
		}
		return list;
	},

	/* ── Chat processing ── */

	processChats: function () {
		var chats = this.getData('ltPropChats') || [];
		var groups = [];
		var currentGroup = null;
		var prevDateKey = null;
		var prevUserId = null;
		var newContents = {};
		var newChatKeys = {};
		var newMsgFiles = {};
		var msgIdx = 0;
		var i, chat, date, dateKey, id, showHeader, chatKey;

		for (i = 0; i < chats.length; i++) {
			chat = chats[i];
			date = new Date(chat.createdOn);
			dateKey = date.toDateString();
			showHeader = (dateKey !== prevDateKey) || (chat.userId !== prevUserId);
			chatKey = this.getChatKey(chat, i);

			if (dateKey !== prevDateKey) {
				currentGroup = {
					dateLabel: this.formatDate(date),
					messages: []
				};
				groups.push(currentGroup);
				prevDateKey = dateKey;
			}

			id = 'cpm-' + msgIdx++;
			newContents[id] = chat.content || '';
			newChatKeys[id] = chatKey;
			newMsgFiles[id] = Array.isArray(chat.files) ? chat.files : null;

			currentGroup.messages.push({
				id: id,
				chatKey: chatKey,
				createdBy: chat.createdBy || '',
				initial: this.getInitial(chat.createdBy),
				avatar: chat.avatar || '',
				timeLabel: this.formatTime(date),
				colorClass: this.getColorClass(chat.userId || chat.createdBy),
				showHeader: showHeader
			});

			prevUserId = chat.userId;
		}

		this.msgContents = newContents;
		this.msgChatKeys = newChatKeys;
		this.msgFiles = newMsgFiles;
		this.setData('processedChats', groups);
	},

	/* ── Rendering ── */

	renderMarkdown: function () {
		var contentEls = this.$node.querySelectorAll('.lyteChatMsgContent[data-msg-id]');
		var i, el, id, content;
		for (i = 0; i < contentEls.length; i++) {
			el = contentEls[i];
			id = el.getAttribute('data-msg-id');
			content = this.msgContents[id];
			if (content !== undefined) {
				el.innerHTML = '';
				el.appendChild($L.markdown(content));
			}
		}
	},

	getFilesForRender: function (msgId) {
		return this.msgFiles[msgId] || [];
	},

	buildChatFilesNode: function (files) {
		var container, i, file, isImg, item, loadingNode, image, imageSrc, fileNode;

		if (!files || !files.length) {
			return null;
		}

		container = document.createElement('div');
		container.className = 'lyteChatFiles';

		for (i = 0; i < files.length; i++) {
			file = files[i];
			isImg = file && (file.isImage || this.isImageFile(file));
			item = document.createElement('div');
			item.className = 'lyteChatFile';

			if (file.isLoading) {
				item.className += ' is-loading';
				loadingNode = document.createElement('span');
				loadingNode.className = 'lyteChatFileLoader';
				loadingNode.setAttribute('aria-hidden', 'true');
				item.appendChild(loadingNode);
			} else if (isImg && (file.url || file.thumbnail)) {
				imageSrc = file.thumbnail || file.url;
				image = document.createElement('img');
				image.className = 'lyteChatMsgFileImg';
				image.src = imageSrc;
				image.alt = file.name || 'Attachment';
				image.setAttribute('data-lytecbox-href', file.url || imageSrc);
				image.setAttribute('data-lytecbox-title', file.name || 'Attachment');
				item.appendChild(image);
			} else {
				var placeholderSrc = file.placeholderSrc || this.getFilePlaceholderSrc(file);

				image = document.createElement('img');
				image.className = 'lyteChatMsgFileImg lyteChatMsgFilePlaceholder';
				image.src = placeholderSrc;
				image.alt = file.name || 'File';
				image.setAttribute('data-lytecbox-href', placeholderSrc);
				image.setAttribute('data-lytecbox-title', file.name || 'File');
				item.appendChild(image);

				if (file.url) {
					fileNode = document.createElement('a');
					fileNode.className = 'lyteChatFileLink';
					fileNode.href = file.url;
					fileNode.target = '_blank';
					fileNode.rel = 'noopener noreferrer';
					fileNode.textContent = file.name || 'File';
					item.appendChild(fileNode);
				} else {
					fileNode = document.createElement('span');
					fileNode.className = 'lyteChatFileLink';
					fileNode.textContent = file.name || 'File';
					item.appendChild(fileNode);
				}
			}

			container.appendChild(item);
		}

		return container;
	},

	renderChatFiles: function () {
		var contentEls = this.$node.querySelectorAll('.lyteChatMsgContent[data-msg-id]');
		var i, el, id, files, bubble, existingFilesNode, filesNode;

		for (i = 0; i < contentEls.length; i++) {
			el = contentEls[i];
			id = el.getAttribute('data-msg-id');
			files = this.getFilesForRender(id);

			if (!files.length) {
				continue;
			}

			bubble = el.parentNode;
			existingFilesNode = bubble.querySelector('.lyteChatFiles');
			if (existingFilesNode) {
				existingFilesNode.remove();
			}

			filesNode = this.buildChatFilesNode(files);
			if (filesNode) {
				bubble.insertBefore(filesNode, el);
			}
		}

		this.reinitColorbox();
	},

	updateRenderedChatFilesByKey: function (chatKey) {
		var bubble = this.$node.querySelector('.lyteChatBubble[data-chat-key="' + chatKey + '"]');
		var contentEl, existingFilesNode, files, filesNode, msgId, id;

		if (!bubble) {
			return;
		}

		msgId = null;
		for (id in this.msgChatKeys) {
			if (this.msgChatKeys[id] === chatKey) {
				msgId = id;
				break;
			}
		}

		contentEl = bubble.querySelector('.lyteChatMsgContent');
		existingFilesNode = bubble.querySelector('.lyteChatFiles');
		if (existingFilesNode) {
			existingFilesNode.remove();
		}

		files = (msgId && this.msgFiles[msgId]) || [];

		if (!files.length) {
			this.reinitColorbox();
			return;
		}

		filesNode = this.buildChatFilesNode(files);
		if (filesNode && contentEl) {
			bubble.insertBefore(filesNode, contentEl);
		}

		this.reinitColorbox();
	},

	/* ── Screengrab helper ── */

	dataUrlToBlob: function (dataUrl) {
		var parts = dataUrl.split(',');
		var mime = parts[0].match(/:(.*?);/)[1];
		var binaryStr = atob(parts[1]);
		var len = binaryStr.length;
		var arr = new Uint8Array(len);
		var i;
		for (i = 0; i < len; i++) {
			arr[i] = binaryStr.charCodeAt(i);
		}
		return new Blob([arr], { type: mime });
	},

	/* ── Colorbox ── */

	reinitColorbox: function () {
		var colorbox = this.$node.querySelector('lyte-colorbox');
		if (colorbox && colorbox.reinitialize) {
			colorbox.reinitialize();
		}
	},

	/* ── Scroll ── */

	scrollFeedToBottom: function () {
		var feed = this.$node.querySelector('.lyteChatFeed');
		if (feed) {
			feed.scrollTop = feed.scrollHeight;
		}
	},

	scrollFeedToBottomAnimated: function () {
		var feed = this.$node.querySelector('.lyteChatFeed');
		if (feed) {
			$L(feed).scrollTo({ top: feed.scrollHeight }, { duration: 300 });
		}
	},

	/* ── Input ── */

	clearInputDOM: function () {
		this.setData('inputValue', '');
		var input = this.$node.querySelector('.lyteChatInputField');
		if (input) {
			input.value = '';
		}
	},

	sendMessage: function () {
		var value = this.getData('inputValue').trim();
		var attachments = (this.getData('ltPropAttachments') || []).slice();

		if (!value && !attachments.length) {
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

		clearTimeout(this.typingTimer);
		this.fireTyping(false);

		if (attachments.length) {
			newChat.files = this.buildLoadingFilesFromAttachments(attachments);
		}

		var self = this;
		Lyte.arrayUtils(this.getData('ltPropChats'), 'push', newChat);
		setTimeout(function () {
			self.scrollFeedToBottom();
		}, 0);

		if (this.getMethods('onSend')) {
			/**
			 * @method onSend
			 * @version 1.0.0
			 * @param {string} value
			 * @param {object} newChat
			 * @param {array} attachments - raw File objects from composer
			 * @param {object} component
			 */
			this.executeMethod('onSend', value, newChat, attachments, this.$node);
		}

		this.clearInputDOM();

		if (attachments.length) {
			this.removeAllAttachments();
		}
	},

	/* ── Listeners ── */

	attachListeners: function () {
		var self = this;
		var feed = this.$node.querySelector('.lyteChatFeed');
		var input = this.$node.querySelector('.lyteChatInputField');

		this.onFeedScroll = function () {
			if (self.isAtBottom()) {
				self.markAllRead();
			}
		};
		this.onInputFocus = function () {
			if (self.isAtBottom()) {
				self.markAllRead();
			}
		};

		if (feed) {
			feed.addEventListener('scroll', this.onFeedScroll);
		}
		if (input) {
			input.addEventListener('focus', this.onInputFocus);
		}
	},

	detachListeners: function () {
		var feed = this.$node.querySelector('.lyteChatFeed');
		var input = this.$node.querySelector('.lyteChatInputField');

		if (feed && this.onFeedScroll) {
			feed.removeEventListener('scroll', this.onFeedScroll);
		}
		if (input && this.onInputFocus) {
			input.removeEventListener('focus', this.onInputFocus);
		}
	},

	isAtBottom: function () {
		var feed = this.$node.querySelector('.lyteChatFeed');
		if (!feed) {
			return true;
		}
		return feed.scrollTop + feed.clientHeight >= feed.scrollHeight - 10;
	},

	markAllRead: function () {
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

	fireTyping: function (isTyping) {
		if (this.isTyping === isTyping) {
			return;
		}
		this.isTyping = isTyping;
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

	applyMaxHeight: function () {
		var maxHeight = this.getData('ltPropMaxHeight');
		this.$node.style.maxHeight = maxHeight || '';
	},

	/* ── Observers ── */

	maxHeightObserver: function () {
		this.applyMaxHeight();
	}.observes('ltPropMaxHeight').on('didConnect'),

	typingObserver: function () {
	}.observes('ltPropTyping.[]').on('didConnect'),

	chatsObserver: function () {
		var self = this;
		var wasAtBottom = this.isAtBottom();

		this.processChats();

		setTimeout(function () {
			self.renderMarkdown();
			self.renderChatFiles();
			if (wasAtBottom) {
				self.scrollFeedToBottom();
				self.markAllRead();
			}
		}, 0);
	}.observes('ltPropChats.[]').on('didConnect'),

	/* ── Actions ── */

	actions: {
		handleInput: function (event) {
			var self = this;
			this.setData('inputValue', event.target.value);
			if (event.target.value) {
				this.fireTyping(true);
				clearTimeout(this.typingTimer);
				this.typingTimer = setTimeout(function () {
					self.fireTyping(false);
				}, 2000);
			} else {
				clearTimeout(this.typingTimer);
				this.fireTyping(false);
			}
		},

		handleKeydown: function (event) {
			if (event.key === 'Enter' && !event.shiftKey) {
				event.preventDefault();
				this.sendMessage();
			}
		},

		handleSend: function () {
			this.sendMessage();
		},

		handleUnreadBannerClick: function () {
			this.scrollFeedToBottomAnimated();
			this.markAllRead();
		},

		handleFileInputChange: function (event) {
			var files = event.target.files;
			if (!files || !files.length) {
				return;
			}

			var newAttachments = this.buildAttachmentsFromFiles(files);
			if (!newAttachments.length) {
				return;
			}

			var existing = (this.getData('ltPropAttachments') || []).slice();
			this.setData('ltPropAttachments', existing.concat(newAttachments));
			this.reinitColorbox();

			// Reset so the same file can be selected again
			event.target.value = '';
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
		},

		handleDragEnter: function (event) {
			event.preventDefault();
			this.setData('isDragActive', true);
		},

		handleDragOver: function (event) {
			event.preventDefault();
			if (!this.getData('isDragActive')) {
				this.setData('isDragActive', true);
			}
		},

		handleDragLeave: function (event) {
			var panel = this.$node.querySelector('.lyteChatPanel');
			if (panel && panel.contains(event.relatedTarget)) {
				return;
			}
			this.setData('isDragActive', false);
		},

		handleDrop: function (event) {
			event.preventDefault();
			this.setData('isDragActive', false);

			var files = event.dataTransfer && event.dataTransfer.files;
			if (!files || !files.length) {
				return;
			}

			var newAttachments = this.buildAttachmentsFromFiles(files);
			if (!newAttachments.length) {
				return;
			}

			var existing = (this.getData('ltPropAttachments') || []).slice();
			this.setData('ltPropAttachments', existing.concat(newAttachments));
			this.reinitColorbox();

			if (this.getMethods('onFilesDrop')) {
				/**
				 * @method onFilesDrop
				 * @version 1.0.0
				 * @param {array} newAttachments
				 * @param {object} component
				 */
				this.executeMethod('onFilesDrop', newAttachments, this.$node);
			}
		},

		removeAttachment: function (idx) {
			var attachments = (this.getData('ltPropAttachments') || []).slice();
			var removed = attachments.splice(idx, 1);

			if (removed.length) {
				this.revokeAttachmentUrl(removed[0]);
			}

			this.setData('ltPropAttachments', attachments);
			this.reinitColorbox();
		}
	},

	methods: {
		handleAttachMenuClick: function ( value ) {
			var self = this;
			if (value === 'attach-files') {
				var fileInput = this.$node.querySelector('.lyteChatFileInput');
				if (fileInput) {
					fileInput.click();
				}
			} else if (value === 'grab-screen') {
				$L.screenGrab({ dom: document.body }).then(function (result) {
					var dataUrl = result.canvas.toDataURL('image/png');
					var blob = self.dataUrlToBlob(dataUrl);
					var objectUrl = URL.createObjectURL(blob);
					var attachment = {
						name: 'screenshot' + ( new Date() ).toString() + '.png',
						type: 'image/png',
						size: blob.size,
						url: objectUrl,
						thumbnail: objectUrl,
						placeholderSrc: null,
						colorboxSrc: objectUrl,
						isImage: true,
						ext: 'PNG',
						file: new File( [blob], "image.png", { type: blob.type } ),
						__isObjectUrl: true
					};
					var existing = (self.getData('ltPropAttachments') || []).slice();
					existing.push(attachment);
					self.setData('ltPropAttachments', existing);
					self.reinitColorbox();
				});
			}
		}
	},

	/* ── Utility functions (public API) ── */

	scrollToBottom: function () {
		this.scrollFeedToBottom();
	},

	clearInput: function () {
		this.clearInputDOM();
	},

	/**
	 * Called by the consumer after files have been uploaded to the server.
	 * Replaces the loading placeholders in the chat bubble with the resolved file data.
	 * @param {object} chatObj - The chat object reference (the one pushed into ltPropChats on send)
	 * @param {array} filesToShow - Array of { name, type, url, thumbnail? } from the server
	 */
	addImagesToChat: function (chatObj, filesToShow) {
		var chats, i, chatKey, msgId, id;

		filesToShow = Array.isArray(filesToShow) ? filesToShow : [];

		if (!chatObj) {
			return;
		}

		chats = this.getData('ltPropChats') || [];
		chatKey = null;

		for (i = 0; i < chats.length; i++) {
			if (chats[i] === chatObj) {
				chatKey = this.getChatKey(chatObj, i);
				break;
			}
		}

		if (!chatKey) {
			return;
		}

		msgId = null;
		for (id in this.msgChatKeys) {
			if (this.msgChatKeys[id] === chatKey) {
				msgId = id;
				break;
			}
		}

		if (!msgId) {
			return;
		}

		// Update the source object so future processChats calls pick up resolved files
		chatObj.files = filesToShow.length ? filesToShow : null;
		this.msgFiles[msgId] = filesToShow.length ? filesToShow : null;

		this.updateRenderedChatFilesByKey(chatKey);
	}
});

/**
 * @syntax nonYielded
 * <lyte-chat-panel></lyte-chat-panel>
 */

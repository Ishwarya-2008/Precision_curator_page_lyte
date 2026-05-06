Lyte.Component.register('lyte-comment', {
_template:"<template tag-name=\"lyte-comment\" onclick=\"{{action('comment_click',event)}}\" onkeydown=\"{{action('comment_keydown', event)}}\" onmouseenter=\"{{action('comment_mouseenter',event)}}\" onmouseleave=\"{{action('comment_mouseleave',event)}}\"> <template is=\"if\" value=\"{{ltPropPinnedComment}}\"><template case=\"true\"> <span class=\"lyteNoteUnpinIcon\"></span> <lyte-yield yield-name=\"lyte-pinned-note\" value=\"{{value}}\"></lyte-yield> </template><template case=\"false\"> <lyte-comment-header> <template is=\"if\" value=\"{{ltPropImage}}\"><template case=\"true\"> <span class=\"lyteCommentProfileImage\" data-method=\"onProfileClick\"> <img src=\"{{ltPropImage}}\" onerror=\"{{action('error')}}\"> </span> </template><template case=\"false\"><template is=\"if\" value=\"{{ltPropImageText}}\"><template case=\"true\"> <span class=\"lyteCommentProfileImageText\" data-method=\"onProfileClick\">{{ltPropImageText}}</span> </template></template></template></template><template is=\"for\" items=\"{{ltPropHeader}}\" item=\"item\" index=\"index\"> <template is=\"if\" value=\"{{expHandlers(item.type,'===','yield')}}\"><template case=\"true\"> <lyte-yield yield-name=\"lyte-header-item\" item=\"{{item}}\"></lyte-yield> </template><template case=\"false\"> <span class=\"{{item.name}}\" data-method=\"onHeaderClick\" lt-prop-tooltip-config=\"{{ltPropTooltipConfig}}\" lt-prop-tooltip-class=\"lyteCommentHeaderTooltip\" lt-prop-title=\"{{item.title}}\">{{item.value}}</span> </template></template> </template> </lyte-comment-header> <lyte-comment-content class=\"{{commentType}}\"> <template is=\"if\" value=\"{{render}}\"><template case=\"true\"> <lyte-note-editor class=\"lyteEditorHide\" lt-prop-auto-height=\"{{ltPropAutoHeight}}\" lt-prop-value=\"{{lbind(ltPropValue)}}\" lt-prop-edit-mode=\"{{lbind(ltPropEditMode)}}\" lt-prop-title=\"{{ltPropTitle}}\" render=\"true\" lt-prop-track-changes=\"{{ltPropTrackChanges}}\" lt-prop-buttons=\"{{ltPropButtons}}\" lt-prop-footer-icons=\"{{ltPropFooterIcons}}\" on-trigger=\"{{method('onTrigger')}}\" lt-prop-text-editor=\"{{ltPropTextEditor}}\" lt-prop-background=\"{{ltPropStyle.background}}\" lt-prop-editor-panel=\"{{ltPropEditorPanel}}\" lt-prop-editor-panel-expanded=\"{{ltPropEditorPanelExpanded}}\" lt-prop-file-upload=\"{{ltPropFileUpload}}\" lt-prop-attachments=\"{{ltPropAttachments}}\" lt-prop-border=\"{{ltPropStyle.border}}\" lt-prop-editor-animation=\"{{ltPropEditorAnimation}}\" on-switch=\"{{method('modeswitch')}}\" animation-height=\"{{height}}\" lt-prop-tooltip-config=\"{{ltPropTooltipConfig}}\" lt-prop-text=\"{{ltPropText}}\" lt-prop-voice-note=\"{{ltPropVoiceNote}}\" lt-prop-voice-note-props=\"{{ltPropVoiceNoteProps}}\" lt-prop-editor-props=\"{{ltPropEditorProps}}\" lt-prop-title-yield=\"{{ltPropTitleYield}}\" data-index=\"{{dataIndex}}\" data-id=\"{{id}}\" on-toggle-icon=\"{{method('onToggleIcon')}}\"> <template is=\"registerYield\" yield-name=\"lyte-comment-title\" from-parent=\"\"></template> <template is=\"registerYield\" yield-name=\"lyte-editor-footer\" from-parent=\"\"></template> </lyte-note-editor> </template></template> <div class=\"lyteCommentValue\"> <div class=\"lyteEditorContent\" style=\"{{lyteNoteStyle(ltPropStyle)}}\"> <template is=\"if\" value=\"{{ltPropContentHeaderYield}}\"><template case=\"true\"> <lyte-yield yield-name=\"lyte-content-header\" id=\"{{id}}\"></lyte-yield> </template></template> <template is=\"if\" value=\"{{ltPropVoiceNote}}\"><template case=\"true\"> <a href=\"{{ltPropVoiceNote.src}}\" class=\"lyteCommentAttachmentDownload\" download=\"{{ltPropVoiceNote.name}}\" onclick=\"{{action('download', event)}}\"></a> <template is=\"if\" value=\"{{value}}\"><template case=\"true\"> <div class=\"lyteCommentText\" onmouseenter=\"{{action('comment_click',event,'data-mouseover')}}\" onmouseleave=\"{{action('comment_click',event,'data-mouseout')}}\"> {{unescape(value, undefined,sanitizer.attr)}} </div> </template></template> <lyte-voicenote lt-prop=\"{{stringify(ltPropVoiceNoteProps)}}\" lt-prop-aria=\"true\" lt-prop-tabindex=\"{{ltPropTabindex}}\" id=\"{{ltPropVoiceNote.id}}\" lt-prop-src=\"{{ltPropVoiceNote.src}}\"></lyte-voicenote> </template><template case=\"false\"> <div class=\"lyteCommentText\" onmouseover=\"{{action('comment_click',event,'data-mouseover')}}\" onmouseout=\"{{action('comment_click',event,'data-mouseout')}}\"> {{unescape(value, undefined,sanitizer.attr)}} </div> </template></template> <template is=\"if\" value=\"{{ltPropCheckIn}}\"><template case=\"true\"> <lyte-yield yield-name=\"lyte-note-checkin\" lt-prop-check-in=\"{{ltPropCheckIn}}\"></lyte-yield> </template></template> <div class=\"lyteCommentAttachments\"> <template is=\"for\" items=\"{{ltPropAttachments}}\" item=\"item\" index=\"index\"> <div id=\"{{item.id}}\" data-index=\"{{index}}\" tabindex=\"{{ltPropTabindex}}\" class=\"lyteCommentAttachmentPreview {{id}}_preview\" data-method=\"onPreviewClick\" data-lytecbox-title=\"{{item.name}}\" data-lytecbox-href=\"{{item.src}}\" data-lytecbox-type=\"{{item.ctype}}\" data-lytecbox-dlink=\"{{item.src}}\"> <template is=\"if\" value=\"{{expHandlers(item.fileType,'==',&quot;image&quot;)}}\"><template case=\"true\"> <img class=\"lytecommentAttachment_image\" src=\"{{item.src}}\"> </template><template case=\"false\"> <div class=\"lyteCommentNonImageAttachWrap lytecommentAttachment_{{item.fileType}}\" style=\"--lyte-note-attachment-url:url('{{item.src}}')\"></div> </template></template> <span class=\"lyteCommentAttachmentSize\">{{lyteUiFileSize(item.size,\"\", 1)}}</span> <a href=\"{{item.src}}\" class=\"lyteCommentAttachmentDownload\" download=\"{{item.name}}\" onclick=\"{{action('download', event, this)}}\"></a> <lyte-text class=\"lyteCommentAttachmentName\" lt-prop-value=\"{{item.name}}\" lt-prop-text=\"{{if(item.title, false, true)}}\" lt-prop-title=\"{{expHandlers(item.title,'||',item.name)}}\" lt-prop-tooltip-config=\"{{ltPropTooltipConfig}}\" lt-prop-tooltip-class=\"lyteCommentFileNameTooltip\"></lyte-text> </div> </template> </div> </div> <template is=\"if\" value=\"{{moreOptions}}\"><template case=\"true\"> <span class=\"lyteNoteCommentMoreOptions\" tabindex=\"{{ltPropTabindex}}\" role=\"button\" onfocus=\"{{action('option_focus', this)}}\" onblur=\"{{action('option_blur', this)}}\" onkeydown=\"{{action('option_keydown', this, event)}}\"></span> </template></template> </div> </lyte-comment-content> <lyte-comment-footer> <div class=\"lyteCommentEmojiWrapper\"> <template is=\"for\" items=\"{{ltPropEmoji}}\" item=\"item\" index=\"index\"> <template is=\"if\" value=\"{{expHandlers(expHandlers(emojiExpanded,'||',expHandlers(ltPropMaxReactions,'===',Infinity)),'||',expHandlers(index,'<',ltPropMaxReactions))}}\"><template case=\"true\"> <template is=\"if\" value=\"{{expHandlers(ltPropHovercardActionOn,'==','container')}}\"><template case=\"true\"> <lyte-emoji-container tabindex=\"{{ltPropTabindex}}\" id=\"{{item.id}}\" aria-label=\"{{item.name}}\" role=\"button\" data-index=\"{{index}}\" class=\"{{lyteUiCommentEmoji(item.class,item.selected,item.count)}}\" data-method=\"onCommentEmoji\" data-value=\"{{item.value}}\" data-count=\"{{item.count}}\" data-hover=\"hovercard_show\" onmouseenter=\"{{action('comment_click',event,'data-hover')}}\" onfocus=\"{{action('comment_click',event,'data-hover')}}\" onblur=\"{{action('hideHoverCard', event)}}\"> <lyte-emoji-holder onmouseleave=\"{{action('mouseleave')}}\" onmouseenter=\"{{action('mouseenter',this,index)}}\">{{unescape(item.value)}}</lyte-emoji-holder> <lyte-emoji-count tabindex=\"{{ltPropTabindex}}\">{{item.count}}</lyte-emoji-count> </lyte-emoji-container> </template><template case=\"false\"> <lyte-emoji-container tabindex=\"{{ltPropTabindex}}\" id=\"{{item.id}}\" aria-label=\"{{item.name}}\" role=\"button\" data-index=\"{{index}}\" class=\"{{lyteUiCommentEmoji(item.class,item.selected,item.count)}}\" data-method=\"onCommentEmoji\" data-value=\"{{item.value}}\" data-count=\"{{item.count}}\"> <lyte-emoji-holder onmouseleave=\"{{action('mouseleave')}}\" onmouseenter=\"{{action('mouseenter',this,index)}}\">{{unescape(item.value)}}</lyte-emoji-holder> <lyte-emoji-count tabindex=\"{{ltPropTabindex}}\" data-hover=\"hovercard_show\" onmouseenter=\"{{action('comment_click',event,'data-hover')}}\" onfocus=\"{{action('comment_click',event,'data-hover')}}\" onblur=\"{{action('hideHoverCard', event)}}\">{{item.count}}</lyte-emoji-count> </lyte-emoji-container> </template></template> </template></template> </template><template is=\"if\" value=\"{{expHandlers(expHandlers(expHandlers(emojiExpanded,'!'),'&amp;&amp;',expHandlers(ltPropMaxReactions,'!==',Infinity)),'&amp;&amp;',expHandlers(ltPropEmoji.length,'>',ltPropMaxReactions))}}\"><template case=\"true\"> <span class=\"lyteNoteEmojiMore\" tabindex=\"{{ltPropTabindex}}\" role=\"button\" onclick=\"{{action('emojiMoreClick')}}\">+{{expHandlers(ltPropEmoji.length,'-',ltPropMaxReactions)}} more..</span> </template></template> </div> <template is=\"if\" value=\"{{expHandlers(ltPropFooter.length,'||',ltPropCreatedTime)}}\"><template case=\"true\"> <div class=\"lyteCommentOtherFooter\"> <template is=\"if\" value=\"{{ltPropCreatedTime}}\"><template case=\"true\"> <span class=\"lyteCommentTime\" lt-prop-title=\"{{createdTime.tooltip}}\" lt-prop-tooltip-config=\"{{ltPropTooltipConfig}}\" lt-prop-tooltip-class=\"lyteCommentFooterTooltip\">{{createdTime.display}}</span> </template></template> <template is=\"for\" items=\"{{ltPropFooter}}\" item=\"item\" index=\"index\"> <span tabindex=\"{{ltPropTabindex}}\" class=\"{{item.name}}\" data-method=\"onFooterClick\" lt-prop-tooltip-config=\"{{ltPropTooltipConfig}}\" lt-prop-tooltip-class=\"lyteCommentFooterTooltip\" lt-prop-title=\"{{item.title}}\">{{item.value}}</span> </template> </div> </template></template> </lyte-comment-footer> <template is=\"if\" value=\"{{ltPropReply.length}}\"><template case=\"true\"> <lyte-comment-reply> <template is=\"if\" value=\"{{ltPropReplyYield}}\"><template case=\"true\"> <lyte-yield class=\"lyteReplyHeader\" data-id=\"{{id}}\" data-index=\"{{dataIndex}}\" yield-name=\"lyte-reply-header\" lt-prop-reply=\"{{ltPropReply}}\"></lyte-yield> </template></template><template is=\"for\" items=\"{{ltPropReply}}\" item=\"item\" index=\"index\"> <lyte-comment id=\"{{item.id}}\" lt-prop-auto-height=\"{{ltPropAutoHeight}}\" class=\"lyteCommentRply {{item.class}}\" lt-prop-image=\"{{item.image}}\" lt-prop-created-time=\"{{item.createdTime}}\" lt-prop-track-changes=\"{{ltPropTrackChanges}}\" lt-prop-header=\"{{item.header}}\" lt-prop-edit=\"{{item.edit}}\" lt-prop-delete=\"{{item.delete}}\" lt-prop-value=\"{{lbind(item.value)}}\" data-index=\"{{concat(index)}}\" on-time-conversion=\"{{method('onTimeConversion')}}\" lt-prop-reply=\"{{item.reply}}\" lt-prop-footer=\"{{item.footer}}\" lt-prop-emoji=\"{{item.emoji}}\" lt-prop-edit-mode=\"{{lbind(item.editmode)}}\" lt-prop-buttons=\"{{ltPropButtons}}\" lt-prop-footer-icons=\"{{ltPropFooterIcons}}\" on-trigger=\"{{method('onTrigger')}}\" lt-prop-text-editor=\"{{ltPropTextEditor}}\" lt-prop-style=\"{{item.style}}\" lt-prop-editor-panel=\"{{ltPropEditorPanel}}\" lt-prop-editor-panel-expanded=\"{{ltPropEditorPanelExpanded}}\" lt-prop-file-upload=\"{{ltPropFileUpload}}\" lt-prop-attachments=\"{{item.attachments}}\" lt-prop-editor-animation=\"{{ltPropEditorAnimation}}\" lt-prop-tooltip-config=\"{{ltPropTooltipConfig}}\" lt-prop-text=\"{{ltPropText}}\" lt-prop-voice-note=\"{{item.voiceNote}}\" lt-prop-voice-note-props=\"{{ltPropVoiceNoteProps}}\" lt-prop-check-in=\"{{item.checkIn}}\" lt-prop-pin=\"{{item.pin}}\" sanitizer=\"{{sanitizer}}\" lt-prop-editor-props=\"{{ltPropEditorProps}}\" lt-prop-title-yield=\"{{ltPropTitleYield}}\" lt-prop-content-header-yield=\"{{ltPropContentHeaderYield}}\" lt-prop-image-text=\"{{item.imageText}}\" lt-prop-max-reactions=\"{{ltPropMaxReactions}}\" lt-prop-hovercard-action-on=\"{{ltPropHovercardActionOn}}\" on-before-reaction-expand=\"{{method('onBeforeReactionExpand')}}\" on-before-comment-download=\"{{method('beforeDownload')}}\" on-custom-show-more=\"{{method('onShowMore')}}\" on-expand=\"{{method('onExpand')}}\" on-toggle-icon=\"{{method('onToggleIcon')}}\"> <template is=\"registerYield\" yield-name=\"lyte-note-checkin\" from-parent=\"\"></template> <template is=\"registerYield\" yield-name=\"lyte-reply-header\" from-parent=\"\"></template> <template is=\"registerYield\" yield-name=\"lyte-reply-footer\" from-parent=\"\"></template> <template is=\"registerYield\" yield-name=\"lyte-comment-title\" from-parent=\"\"></template> <template is=\"registerYield\" yield-name=\"lyte-editor-footer\" from-parent=\"\"></template> <template is=\"registerYield\" yield-name=\"lyte-header-item\" from-parent=\"\"></template> <template is=\"registerYield\" yield-name=\"lyte-content-header\" from-parent=\"\"></template> </lyte-comment> </template><template is=\"if\" value=\"{{ltPropReplyYield}}\"><template case=\"true\"> <lyte-yield class=\"lyteReplyFooter\" data-id=\"{{id}}\" data-index=\"{{dataIndex}}\" yield-name=\"lyte-reply-footer\" lt-prop-reply=\"{{ltPropReply}}\"></lyte-yield> </template></template> </lyte-comment-reply> </template></template></template></template> </template>",
_dynamicNodes : [{"type":"attr","position":[1]},{"type":"if","position":[1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[3],"caseName":"true"},{"type":"insertYield","position":[3],"caseName":"true"}]},"false":{"dynamicNodes":[{"type":"attr","position":[1,1],"caseName":"false"},{"type":"if","position":[1,1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1,1],"caseName":"true"}]},"false":{"dynamicNodes":[{"type":"attr","position":[0],"caseName":"false"},{"type":"if","position":[0],"cases":{"true":{"dynamicNodes":[{"type":"text","position":[1,0],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}},"caseName":"false"}]}},"default":{},"_dChild":{"true":{},"false":{}},"caseName":"false"},{"type":"attr","position":[1,2],"caseName":"false"},{"type":"for","position":[1,2],"dynamicNodes":[{"type":"attr","position":[1]},{"type":"if","position":[1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"},{"type":"insertYield","position":[1],"caseName":"true"}]},"false":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"false"},{"type":"text","position":[1,0],"caseName":"false"}]}},"default":{},"_dChild":{"true":{},"false":{}}}],"caseName":"false"},{"type":"componentDynamic","position":[1],"caseName":"false"},{"type":"attr","position":[3],"caseName":"false"},{"type":"attr","position":[3,1],"caseName":"false"},{"type":"if","position":[3,1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"},{"type":"registerYield","position":[1,1],"dynamicNodes":[],"caseName":"true"},{"type":"registerYield","position":[1,3],"dynamicNodes":[],"caseName":"true"},{"type":"componentDynamic","position":[1],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}},"caseName":"false"},{"type":"attr","position":[3,3,1],"attr":{"style":{"name":"style","helperInfo":{"name":"lyteNoteStyle","args":["ltPropStyle"]}}},"caseName":"false"},{"type":"attr","position":[3,3,1,1],"caseName":"false"},{"type":"if","position":[3,3,1,1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"},{"type":"insertYield","position":[1],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}},"caseName":"false"},{"type":"attr","position":[3,3,1,3],"caseName":"false"},{"type":"if","position":[3,3,1,3],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"},{"type":"attr","position":[3],"caseName":"true"},{"type":"if","position":[3],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"},{"type":"text","position":[1,1],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}},"caseName":"true"},{"type":"attr","position":[5],"caseName":"true"},{"type":"componentDynamic","position":[5],"caseName":"true"}]},"false":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"false"},{"type":"text","position":[1,1],"caseName":"false"}]}},"default":{},"_dChild":{"true":{},"false":{}},"caseName":"false"},{"type":"attr","position":[3,3,1,5],"caseName":"false"},{"type":"if","position":[3,3,1,5],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"},{"type":"insertYield","position":[1],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}},"caseName":"false"},{"type":"attr","position":[3,3,1,7,1],"caseName":"false"},{"type":"for","position":[3,3,1,7,1],"dynamicNodes":[{"type":"attr","position":[1]},{"type":"attr","position":[1,1]},{"type":"if","position":[1,1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"}]},"false":{"dynamicNodes":[{"type":"attr","position":[1],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'--lyte-note-attachment-url:url(''","item.src","'')'"]}}},"caseName":"false"}]}},"default":{},"_dChild":{"true":{},"false":{}}},{"type":"text","position":[1,3,0]},{"type":"attr","position":[1,5]},{"type":"attr","position":[1,7]},{"type":"componentDynamic","position":[1,7]}],"caseName":"false"},{"type":"attr","position":[3,3,3],"caseName":"false"},{"type":"if","position":[3,3,3],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}},"caseName":"false"},{"type":"componentDynamic","position":[3],"caseName":"false"},{"type":"attr","position":[5,1,1],"caseName":"false"},{"type":"for","position":[5,1,1],"dynamicNodes":[{"type":"attr","position":[1]},{"type":"if","position":[1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"},{"type":"if","position":[1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"},{"type":"attr","position":[1,1],"caseName":"true"},{"type":"text","position":[1,1,0],"caseName":"true"},{"type":"componentDynamic","position":[1,1],"caseName":"true"},{"type":"attr","position":[1,3],"caseName":"true"},{"type":"text","position":[1,3,0],"caseName":"true"},{"type":"componentDynamic","position":[1,3],"caseName":"true"},{"type":"componentDynamic","position":[1],"caseName":"true"}]},"false":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"false"},{"type":"attr","position":[1,1],"caseName":"false"},{"type":"text","position":[1,1,0],"caseName":"false"},{"type":"componentDynamic","position":[1,1],"caseName":"false"},{"type":"attr","position":[1,3],"caseName":"false"},{"type":"text","position":[1,3,0],"caseName":"false"},{"type":"componentDynamic","position":[1,3],"caseName":"false"},{"type":"componentDynamic","position":[1],"caseName":"false"}]}},"default":{},"_dChild":{"true":{},"false":{}},"caseName":"true"}]}},"default":{},"_dChild":{"true":{}}}],"caseName":"false"},{"type":"attr","position":[5,1,2],"caseName":"false"},{"type":"if","position":[5,1,2],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"},{"type":"text","position":[1,1],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}},"caseName":"false"},{"type":"attr","position":[5,3],"caseName":"false"},{"type":"if","position":[5,3],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1,1],"caseName":"true"},{"type":"if","position":[1,1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"},{"type":"text","position":[1,0],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}},"caseName":"true"},{"type":"attr","position":[1,3],"caseName":"true"},{"type":"for","position":[1,3],"dynamicNodes":[{"type":"attr","position":[1]},{"type":"text","position":[1,0]}],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}},"caseName":"false"},{"type":"componentDynamic","position":[5],"caseName":"false"},{"type":"attr","position":[7],"caseName":"false"},{"type":"if","position":[7],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1,1],"caseName":"true"},{"type":"if","position":[1,1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"},{"type":"insertYield","position":[1],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}},"caseName":"true"},{"type":"attr","position":[1,2],"caseName":"true"},{"type":"for","position":[1,2],"dynamicNodes":[{"type":"attr","position":[1]},{"type":"registerYield","position":[1,1],"dynamicNodes":[]},{"type":"registerYield","position":[1,3],"dynamicNodes":[]},{"type":"registerYield","position":[1,5],"dynamicNodes":[]},{"type":"registerYield","position":[1,7],"dynamicNodes":[]},{"type":"registerYield","position":[1,9],"dynamicNodes":[]},{"type":"registerYield","position":[1,11],"dynamicNodes":[]},{"type":"registerYield","position":[1,13],"dynamicNodes":[]},{"type":"componentDynamic","position":[1]}],"caseName":"true"},{"type":"attr","position":[1,3],"caseName":"true"},{"type":"if","position":[1,3],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"},{"type":"insertYield","position":[1],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}},"caseName":"true"},{"type":"componentDynamic","position":[1],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}},"caseName":"false"}]}},"default":{},"_dChild":{"true":{},"false":{}}}],
_templateAttributes :{"type":"attr","position":[]},
_observedAttributes :["ltPropImage","ltPropHeader","ltPropEdit","ltPropDelete","ltPropEmoji","ltPropFooter","ltPropCreatedTime","ltPropValue","ltPropEditMode","ltPropReply","ltPropButtons","ltPropCount","ltPropTextEditor","ltPropEditorPanel","ltPropEditorPanelExpanded","ltPropFileUpload","ltPropAttachments","ltPropStyle","ltPropEditorAnimation","ltPropTooltipConfig","ltPropText","ltPropVoiceNote","ltPropVoiceNoteProps","ltPropCheckIn","ltPropPin","ltPropPinnedComment","ltPropReplyYield","ltPropContentHeaderYield","ltPropEditorProps","ltPropImageText","ltPropTabindex","ltPropTrackChanges","ltPropTitle","ltPropFooterIcons","ltPropMaxReactions","ltPropHovercardActionOn","ltPropAutoHeight","createdTime","sanitizer","value","height","commentType","isReacted","moreOptions","firstReaction","emojiExpanded","id","dataIndex"],
_observedAttributesType :["string","array","boolean","boolean","array","array","string","string","boolean","array","array","number","object","object","boolean","object","array","object","string","string","object","object","object","object","boolean","boolean","boolean","boolean","object","string","number","boolean","boolean","array","number","string","boolean","object","object","string","number","string","boolean","boolean","object","boolean","string","string"],


	didConnect: function () {
		this.$node.resetTime = this.reset_time.bind(this);

		this.detect_keywords();
	},

	detect_keywords: function () {
		var elem = this.$node.getElementsByClassName('lyteCommentText')[0];
		if (elem) {
			var notecomp = this.$node.closest('lyte-notecomp');
			if (notecomp) {
				notecomp.component.detect_keywords(elem);
			}
		}
	},

	init: function () {
		var str = '',
			data = this.data;

		if (data.ltPropVoiceNote) {
			str = "lyteNoteVoiceNoteComment";
		} else if (data.ltPropCheckIn) {
			str = "lyteNoteCheckinComment";
		}

		this.setData('commentType', str);

		if (data.ltPropEditorProps.emoji && data.ltPropEmoji && data.ltPropEmoji.length) {
			this.setData('firstReaction', data.ltPropEmoji[0]);
		}
	},

	obs: function () {
		if (this.data.ltPropPinnedComment) {
			return;
		}
		this.reset_time();
	}.observes('ltPropCreatedTime').on('init'),

	preview_obs: function () {
		if (this.data.ltPropPinnedComment) {
			return;
		}
		this.preview_obs_check();
	}.observes('ltPropAttachments.[]').on("init"),

	emoji_obs: function () {
		var __data = this.data;

		if (__data.ltPropPinnedComment || !__data.ltPropEditorProps.emoji) {
			return;
		}
		var emoji = __data.ltPropEmoji;

		if (emoji && emoji.length) {
			this.setData('isReacted', emoji.length > 1 || emoji[0].count);
		}
	}.observes('ltPropEmoji.[]', 'firstReaction.count').on('init'),

	more_options: function () {
		if (this.data.ltPropPinnedComment) {
			return;
		}
		var data = this.data;
		this.setData('moreOptions', data.isReacted || data.ltPropPin || data.ltPropDelete || data.ltPropEdit);
	}.observes('isReacted', 'ltPropPin', 'ltPropEdit', 'ltPropDelete').on('init'),

	preview_obs_check: function () {
		var data = this.data.ltPropAttachments || [],
			obj = {
				image: "photo"
			},
			_utils = Lyte.objectUtils,
			frame_arr = ["pdf", "video", "audio"];

		data.forEach(function (item) {
			var _type = (item.fileType || "image").toLowerCase(),
				_value = obj[_type];

			if (!_value) {
				if (frame_arr.indexOf(_type) != -1) {
					_value = "iframe/" + _type;
				} else {
					_value = "custom/" + _type;
				}
			}

			_utils(item, "add", "ctype", _value);
		}.bind(this));
	},

	edit_modeobs: function (arg) {
		if (this.data.ltPropPinnedComment) {
			return;
		}

		var is_edit = this.data.ltPropEditMode;

		if (is_edit) {
			var hgt = $L('.lyteEditorContent', this.$node).get(0).offsetHeight;
			this.setData('height', hgt);

			this.setData('render', !0);

			var cls_name = "lyteEditorHide",
				editor = $L('lyte-note-editor', this.$node).eq(0);

			editor.removeClass(cls_name).next().addClass(cls_name);

		}

	}.observes('ltPropEditMode').on('didConnect'),

	reset_time: function () {
		var data = this.data,
			time = data.ltPropCreatedTime,
			str,
			callback = 'onTimeConversion';

		if (!time) {
			return;
		}

		if (this.getMethods(callback)) {
			var str = this.executeMethod(callback, time, 'comment');

			this.setData('createdTime', str);
		}
	},

	convert_to_string: function (value) {
		var ret;
		try {
			var json = JSON.parse(value),
				ret = _lyteUiEditor.jsonToString(json, this.data.ltPropTextEditor);
		} catch (e) {
			ret = value;
		}
		return ret;
	},

	convert_mention: function (arg) {
		this.setData('value', this.checkcount(this.convertback_mention(this.convert_to_string(this.data.ltPropValue)), this.data.ltPropPinnedComment ? Infinity : this.data.ltPropCount));

		arg && this.detect_keywords();

	}.observes('ltPropValue', 'ltPropCount').on('init'),

	convertback_mention: function (text) {
		return text.replace(/@\[(.+?):(.+?)\]/g, function (final, match1, match2) {
			return '<span data-method = "onMentionClick" data-mouseover = "onMentionEnter" data-mouseout = "onMentionLeave" class = "lyteCommentUserMention" data-id = "' + match2 + '">' + match1 + '</span>'
		})

			// regex used in crm - shank

			.replace(/([\w](['A-Za-z0-9._%\-+]*@[A-Za-z0-9-]+(\.[a-zA-Z0-9-]{1,22}){0,9}\.[a-zA-Z]{2,22}))/g, '<a class = \'lyteNoteEmail\' href = \'mailto:$1\'>$1</a>');

		// took this from https://stackoverflow.com/questions/3809401/what-is-a-good-regular-expression-to-match-a-url

		// .replace( /(https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|www\.[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9]+\.[^\s]{2,}|www\.[a-zA-Z0-9]+\.[^\s]{2,})/g, '<a class = \'lyteNoteLink\' href = \'$1\' target = \'_blank\'>$1</a>' );
	},

	checkcount: function (text, count) {
		if (count == Infinity) {
			return text + ' <span data-method = "less" class = "lyteCommentMoreString">' + (this.data.ltPropText.less != null ? this.data.ltPropText.less : _lyteUiUtils.i18n("less", "note", "Less")) + '</span>';
		}

		var ret = _lyteUiEditor.limitFilter(text, count, true) || {};

		var showMore = true;
		if (this.getMethods('onCustomShowMore')) {
			var result = this.executeMethod('onCustomShowMore', text, ret.length, this.$node);
			if (result === false || result === void 0) {
				showMore = false;
			}
		}

		var appendMore = function( htmlStr, moreTxt ) {
			var match = htmlStr.match( /(<\/[a-zA-Z0-9]+>\s*)*$/ ),
				index = htmlStr.length;

			if ( match && match[ 0 ] ) {
				var blockTags = [ "p", "div", "li", "ul", "ol", "h1", "h2", "h3", "h4", "h5", "h6", "blockquote", "td", "tr", "table" ],
					tagRegex = /<\/([a-zA-Z0-9]+)>\s*/g,
					tagMatch;

				while ( ( tagMatch = tagRegex.exec( match[ 0 ] ) ) !== null ) {
					if ( blockTags.indexOf( tagMatch[ 1 ].toLowerCase() ) !== -1 ) {
						index = match.index + tagMatch.index;
						break;
					}
				}
			}

			return htmlStr.slice( 0, index ) + '...<span data-method = "more" class = "lyteCommentMoreString">' + moreTxt + '</span>' + htmlStr.slice( index );
		};

		if (count == ret.length) {
			if (!showMore) {
				return text;
			}
			return appendMore( ret.html, this.data.ltPropText.more );
		}

		if (showMore) {
			return appendMore( ret.html, this.data.ltPropText.more );
		}

		return ret.html;
	},

	data: function () {
		return {
			ltPropImage: Lyte.attr('string', { default: '' }),

			ltPropHeader: Lyte.attr('array', { default: [] }),

			ltPropEdit: Lyte.attr('boolean', { default: true }),

			ltPropDelete: Lyte.attr('boolean', { default: true }),

			ltPropEmoji: Lyte.attr('array', { default: [] }),

			ltPropFooter: Lyte.attr('array', { default: [] }),

			ltPropCreatedTime: Lyte.attr('string', { default: '' }),

			ltPropValue: Lyte.attr('string', { default: "", hideAttr: true }),

			ltPropEditMode: Lyte.attr('boolean', { default: false }),

			ltPropReply: Lyte.attr('array', { default: [] }),

			ltPropButtons: Lyte.attr('array', { default: [], hideAttr: true }),

			ltPropCount: Lyte.attr('number', { default: 250 }),

			ltPropTextEditor: Lyte.attr('object', { default: {} }),

			ltPropEditorPanel: Lyte.attr('object', { default: {} }),

			ltPropEditorPanelExpanded: Lyte.attr('boolean', { default: false }),

			ltPropFileUpload: Lyte.attr('object', { default: {} }),

			ltPropAttachments: Lyte.attr('array', { default: [] }),

			ltPropStyle: Lyte.attr('object', { default: {} }),

			ltPropEditorAnimation: Lyte.attr('string', { default: 'fade' }),

			ltPropTooltipConfig: Lyte.attr("string", { default: '{}' }),

			ltPropText: Lyte.attr("object", {
				default: {
					fileUpload: _lyteUiUtils.i18n("upload.file", "note", "File upload"),
					storage: _lyteUiUtils.i18n("storage", "note", "Storage"),
					more: _lyteUiUtils.i18n("more", "note", "More"),
					less: _lyteUiUtils.i18n("less", "note", "Less")
				}
			}),

			ltPropVoiceNote: Lyte.attr('object'),

			ltPropVoiceNoteProps: Lyte.attr('object', { default: {} }),

			ltPropCheckIn: Lyte.attr("object"),

			ltPropPin: Lyte.attr('boolean', { default: false }),

			ltPropPinnedComment: Lyte.attr('boolean', { default: false }),

			ltPropReplyYield: Lyte.attr('boolean', { default: false }),

			ltPropContentHeaderYield: Lyte.attr('boolean', { default: false }),

			ltPropEditorProps: Lyte.attr('object', {
				default: {
					background: true,
					attachment: true,
					emoji: true,
					editorpanel: true
				}
			}),

			ltPropImageText: Lyte.attr('string', { default: "" }),

			ltPropTabindex: Lyte.attr('number', { default: 0 }),

			ltPropTrackChanges: Lyte.attr('boolean', { default: false }),

			ltPropTitle: Lyte.attr('boolean', { default: false }),

			ltPropFooterIcons: Lyte.attr('array', { default: [{ icon: 'attachment', label: 'Attach files' }, { icon: 'emoji', label: 'Open emoji panel' }, { icon: 'editorpanel', label: 'Formatting options' }, { icon: 'yield' }] }),

			ltPropMaxReactions: Lyte.attr('number', { default: Infinity }),
			ltPropHovercardActionOn : Lyte.attr( 'string', { default : 'count' } ),

			ltPropAutoHeight : Lyte.attr( 'boolean', { default : false } ),

			// systemData

			createdTime: Lyte.attr('object', { default: {} }),

			sanitizer: Lyte.attr('object', {}),

			value: Lyte.attr('string', { default: '', hideAttr: true }),

			height: Lyte.attr('number', { default: 0 }),

			commentType: Lyte.attr('string'),

			isReacted: Lyte.attr('boolean'),

			moreOptions: Lyte.attr('boolean'),

			firstReaction: Lyte.attr('object'),

			emojiExpanded: Lyte.attr('boolean', { default: false }),

			id: Lyte.attr('string', { default: "" }),
			dataIndex: Lyte.attr('string', { default: "" })
		}
	},

	actions: {
		comment_click: function (evt, name) {
			var method_name = this.get_method_name(evt.target, name || 'data-method');
			if (method_name) {
				switch (method_name.method) {
					case 'more': {
						return this.more();
					}
						break;
					case 'less': {
						return this.less();
					}
						break;
					default: {
						this.throwEvent('common_action', method_name.method, evt, method_name.target, this.$node);
					}
				}
			}
		},

		cancel: function (editor) {
			this.throwEvent('cancel_comment', editor, this.$node);
			return false;
		},

		save: function (editor) {
			this.throwEvent('update_comment', editor, this.$node);
			return false;
		},

		mouseenter: function (_this, index) {
			if (index == 0) {
				this._timeout = setTimeout(function () {
					this.throwEvent('show_emoji', _this);
				}.bind(this), 100);
			}
		},

		mouseleave: function () {
			this.didDestroy();
		},

		download: function (evt, _this) {

			if (this.getMethods('onBeforeCommentDownload')) {
				let data = this.data

				let id = evt.target.parentElement && evt.target.parentElement.id;

				let ret = this.executeMethod('onBeforeCommentDownload', data.id, data.ltPropAttachments, id, evt, this.$node);

				if (ret === false) {
					event.preventDefault();
					return ret;
				}
			}

			evt.stopPropagation();
			evt.stopImmediatePropagation();
			return false;
		},

		error: function () {
			if (this.data.ltPropImageText) {
				this.setData('ltPropImage', '');
			}
		},

		option_focus: function (elem) {
			$L(elem).css('opacity', 1);
		},

		option_blur: function (elem) {
			$L(elem).css('opacity', 0);
		},

		comment_mouseenter: function () {
			$L(this.$node).find('.lyteNoteCommentMoreOptions').css('opacity', 1);
		},

		comment_mouseleave: function () {
			$L(this.$node).find('.lyteNoteCommentMoreOptions').css('opacity', 0);
		},

		comment_keydown: function (evt) {
			if (evt.keyCode == 32 || evt.keyCode == 13) {
				var method_name = this.get_method_name(evt.target, 'data-method');
				if (method_name) {
					switch (method_name.method) {
						case 'more': {
							return this.more();
						}
							break;
						case 'less': {
							return this.less();
						}
							break;
						default: {
							this.throwEvent('common_action', method_name.method, evt, method_name.target, this.$node);
						}
					}
				}
			}
		},

		hideHoverCard: function (evt) {
			this.throwEvent('hideHoverCard', evt);
		},

		emojiMoreClick: function () {
			var cb = 'onBeforeReactionExpand';
			if (this.getMethods(cb)) {
				var ret = this.executeMethod(cb, this.$node);
				if (ret === false) {
					return;
				}
			}
			this.setData('emojiExpanded', true);
		},

		option_keydown: function (_this, evt) {
			if (evt.keyCode == 32 || evt.keyCode == 13) {
				_this.click();
			}
		}
	},

	more: function () {
		var cb = 'onExpand',
			_expand = function (value) {
				this.setData('ltPropValue', value);
				this._savedCount = this.data.ltPropCount;
				this.setData('ltPropCount', Infinity);
			}.bind(this);

		if (this.getMethods(cb)) {
			var ret = this.executeMethod(cb, this.$node);

			if (ret && ret.then) {
				ret.then(_expand);
			} else if (typeof ret == 'string') {
				_expand(ret);
			}

		} else {
			this._savedCount = this.data.ltPropCount;
			this.setData('ltPropCount', Infinity);
		}
	},

	less: function () {
		var node = this.$node,
			req = node.getBoundingClientRect().top < 0;

		this.setData('ltPropCount', this._savedCount != null ? this._savedCount : 250);

		if( req ) {
			setTimeout( function() {
				node.scrollIntoView();
			}, 0 );
		}
	},

	didDestroy: function () {
		clearTimeout(this._timeout);
		delete this._timeout;
	},

	methods: {
		onTimeConversion: function () {
		},
		onTrigger: function (value, position, editor) {
			if (this.getMethods('onTrigger')) {
				return this.executeMethod('onTrigger', value, position, editor);
			}
		},

		modeswitch: function (value, _editor) {
			if (!value) {
				var cls = 'lyteEditorHide';
				$L(_editor).addClass(cls).next().removeClass(cls);
			}
		},

		beforeDownload: function () {
			if (this.getMethods('onBeforeCommentDownload')) {
				return this.executeMethod('onBeforeCommentDownload', arguments[0], arguments[1], arguments[2]);
			}
		},

		onShowMore : function() {
			if( this.getMethods( 'onCustomShowMore' ) ){
				var args = Array.from( arguments );
				args.unshift( 'onCustomShowMore' );
				return this.executeMethod.apply( this, args );
			}
		},

		onExpand : function() {
			if( this.getMethods( 'onCustomExpand' ) ){
				var args = Array.from( arguments );
				args.unshift( 'onCustomExpand' );
				return this.executeMethod.apply( this, args );
			}
		},

		onBeforeReactionExpand : function() {
			if( this.getMethods( 'onBeforeReactionExpand' ) ){
				return this.executeMethod( 'onBeforeReactionExpand', arguments[ 0 ] );
			}
		}
	},

	get_method_name: function (target, name) {

		var fn = function (elem, query) {
			if (elem.closest) {
				return elem.closest(query);
			}
			return $L(elem).closest(query).get(0);
		},
			comment = fn(target, 'lyte-comment');

		if (comment == this.$node) {
			var element = fn(target, '[' + name + ']:not([' + name + '=""])');

			if (element) {
				return {
					method: $L(element).attr(name),
					target: element
				}
			}
		}
	}
});


Lyte.Component.registerHelper('lyteNoteStyle', function (background, border) {

	if (!background) {
		return "";
	}

	var obj;

	if (border && background) {
		obj = {
			background: background,
			border: border
		}
	} else {
		if (background.constructor == String) {
			return "background:" + background;
		}
		obj = {
			background: background.background,
			border: background.border
		}
	}

	return _lyteUiEditor.inlineStyle(obj);
});

Lyte.Component.registerHelper('lyteUiCommentEmoji', function (className, selected, count) {
	var str = className || '';

	if (selected) {
		str += ' lyteEmojiSelected';
	}

	if (count != void 0) {
		str += (' lyte_emoji_reactions_' + count);
	}

	return str.trim();
});
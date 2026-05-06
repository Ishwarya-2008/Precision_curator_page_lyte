// Store the global click handler reference so it can be removed on component destroy
var _lyteNotificationGlobalClickHandler = function (event) {
	if (_lyteUiUtils && _lyteUiUtils.notificationStack) {
		if (event.target === document.documentElement) {
			var wrappers = $L('.lyteNotificationCenterWrapper');
			if (wrappers.length) {
				wrappers.addClass('lyteNotificationSlideOut');
			}
		}
	}
};
window.addEventListener('click', _lyteNotificationGlobalClickHandler);

Lyte.Component.register("lyte-notification-center", {
_template:"<template tag-name=\"lyte-notification-center\" lyte-notification-center=\"\"> <template is=\"if\" value=\"{{ltPropBindToBody}}\"><template case=\"true\"> <lyte-wormhole on-before-append=\"{{method(&quot;beforeWormholeAppend&quot;)}}\" lt-prop-show=\"{{ltPropShowWormhole}}\"> <template is=\"registerYield\" yield-name=\"lyte-content\"> <div class=\"lyteNotificationCenter\"> <div class=\"lyteNotificationPopDiv\"> <template is=\"for\" items=\"{{notificationStackArr}}\" item=\"array\" index=\"index\"> <template is=\"if\" value=\"{{expHandlers(array.length,'>',0)}}\"><template case=\"true\"> <template is=\"if\" value=\"{{expHandlers(array.length,'>',1)}}\"><template case=\"true\"> <lyte-button class=\"lyteNotificationPopCancelBtn\" onclick=\"{{action('cancelPopAction',event,this,index,ind)}}\"> <template is=\"registerYield\" yield-name=\"text\"> </template> </lyte-button> </template></template> <div class=\"lyteNotificationPopUpCenterWrapper\"> <template items=\"{{array}}\" item=\"item\" index=\"ind\" is=\"for\"> <template is=\"if\" value=\"{{ltPropYield}}\"><template case=\"true\"> <div class=\"lyteNotificationPopUpItem\"> <div class=\"lyteNotificationPopCloseIcon\" onclick=\"{{action('removePopItem',item,this,index,ind)}}\"> </div> <lyte-yield yield-name=\"notify\" list-value=\"{{item}}\"></lyte-yield> </div> </template></template> </template> </div> </template></template> </template> </div> <template is=\"if\" value=\"{{ltPropShowPanel}}\"><template case=\"true\"> <template is=\"for\" items=\"{{ltPropData}}\" item=\"array\" index=\"index\"> <template is=\"if\" value=\"{{expHandlers(array.length,'>',0)}}\"><template case=\"true\"> <div class=\"lyteNotificationParentContainer\"> <template is=\"if\" value=\"{{expHandlers(array.length,'>=',2)}}\"><template case=\"true\"><div class=\"lyteNotificationbtnWrapper\"> <template is=\"if\" value=\"{{ltPropActionBtn.showLess}}\"><template case=\"true\"> <lyte-button class=\"lyteNotificationShowLessBtn\" onclick=\"{{action('showLessAction',event,this)}}\"> <template is=\"registerYield\" yield-name=\"text\"> Show less </template> </lyte-button> </template></template> <template is=\"if\" value=\"{{ltPropActionBtn.cancelAll}}\"><template case=\"true\"> <lyte-button class=\"lyteNotificationCancelBtn\" onclick=\"{{action('cancelAction',event,this,index,ind)}}\"> <template is=\"registerYield\" yield-name=\"text\"> </template> </lyte-button> </template></template> </div></template></template> <div class=\"lyteNotificationClearWrapper\" onclick=\"{{action('clearClosedNotification',item,this,index)}}\"> <span class=\"lyteNotificationClosedClearIcon\"></span> </div> <div class=\"lyteNotificationCenterWrapper\" onclick=\"{{action('expandAction',event,this,array)}}\"> <template items=\"{{array}}\" item=\"item\" index=\"ind\" is=\"for\"> <template is=\"if\" value=\"{{ltPropYield}}\"><template case=\"true\"> <div class=\"lyteNotificationItem\"> <div class=\"lyteNotificationCloseIcon\" onclick=\"{{action('removeItem',item,this,index,ind)}}\"></div> <lyte-yield yield-name=\"notify\" list-value=\"{{item}}\"></lyte-yield> </div> </template></template> </template> </div> </div> </template></template> </template> </template></template> </div> </template> </lyte-wormhole> </template></template> </template>",
_dynamicNodes : [{"type":"attr","position":[1]},{"type":"if","position":[1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"},{"type":"registerYield","position":[1,1],"dynamicNodes":[{"type":"attr","position":[1,1,1]},{"type":"for","position":[1,1,1],"dynamicNodes":[{"type":"attr","position":[1]},{"type":"if","position":[1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"},{"type":"if","position":[1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"},{"type":"registerYield","position":[1,1],"dynamicNodes":[],"caseName":"true"},{"type":"componentDynamic","position":[1],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}},"caseName":"true"},{"type":"attr","position":[3,1],"caseName":"true"},{"type":"for","position":[3,1],"dynamicNodes":[{"type":"attr","position":[1]},{"type":"if","position":[1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1,1],"caseName":"true"},{"type":"attr","position":[1,3],"caseName":"true"},{"type":"insertYield","position":[1,3],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}}}],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}}}]},{"type":"attr","position":[1,3]},{"type":"if","position":[1,3],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"},{"type":"for","position":[1],"dynamicNodes":[{"type":"attr","position":[1]},{"type":"if","position":[1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1,1],"caseName":"true"},{"type":"if","position":[1,1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[0,1],"caseName":"true"},{"type":"if","position":[0,1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"},{"type":"registerYield","position":[1,1],"dynamicNodes":[],"caseName":"true"},{"type":"componentDynamic","position":[1],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}},"caseName":"true"},{"type":"attr","position":[0,3],"caseName":"true"},{"type":"if","position":[0,3],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"},{"type":"registerYield","position":[1,1],"dynamicNodes":[],"caseName":"true"},{"type":"componentDynamic","position":[1],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}},"caseName":"true"}]}},"default":{},"_dChild":{"true":{}},"caseName":"true"},{"type":"attr","position":[1,3],"caseName":"true"},{"type":"attr","position":[1,5],"caseName":"true"},{"type":"attr","position":[1,5,1],"caseName":"true"},{"type":"for","position":[1,5,1],"dynamicNodes":[{"type":"attr","position":[1]},{"type":"if","position":[1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1,1],"caseName":"true"},{"type":"attr","position":[1,3],"caseName":"true"},{"type":"insertYield","position":[1,3],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}}}],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}}}],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}}}],"caseName":"true"},{"type":"componentDynamic","position":[1],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}}}],
_observedAttributes :["ltPropShow","ltPropBindToBody","ltPropData","ltPropYield","ltPropDuration","ltPropCloseOnBodyClick","ltPropActionBtn","ltPropShowWormhole","notificationStackArr","ltPropShowPanel","ltPropDefaultState","ltPropAnimation","ltPropWrapperClass","ltPropPosition","timeoutActive"],
_observedAttributesType :["boolean","boolean","array","boolean","string","boolean","object","boolean","array","boolean","string","string","string","string","boolean"],


	// ─── Named constants (replaces all magic numbers) ─────────────────────────
	_CONST: {
		STACK_OFFSET_PX      : 8,      // px translateY per stacked item
		SCALE_DECREMENT      : 0.04,   // scale reduction per stacked item
		VISIBLE_STACK_COUNT  : 3,      // max items shown in collapsed stack
		COLLAPSE_EXTRA_PX    : 25,     // extra height added to collapsed parent
		SINGLE_ITEM_EXTRA_PX : 15,     // extra height for single-item state
		ITEM_GAP_PX          : 10,     // gap between expanded items
		EXPAND_OFFSET_PX     : 37.5,   // initial top offset when expanding
		BTN_HIDE_DELAY_MS    : 100,    // delay before hiding button wrapper
		SIBLING_NUDGE_DELAY  : 10,     // ms for next-sibling margin nudge
		CLOSE_TRANSITION_MS  : 300,    // ms matching CSS transition duration
		SLIDE_ITEM_GAP_PX    : 15,     // gap used in showMore height calc
		ANIMATION_DELAY_MS   : 100,    // delay for pop/slide animations
		AUTO_HIDE_DELAY_MS   : 200,    // delay before clearing closed item
	},

	// Lyte Attr
	data: function () {
		return {
			/** @componentProperty {boolean} ltPropShow @default false */
			ltPropShow: Lyte.attr('boolean', { default: false }),
			/** @componentProperty {boolean} ltPropBindToBody @default false */
			ltPropBindToBody: Lyte.attr('boolean', { default: false }),
			/** @componentProperty {array} ltPropData @default [] */
			ltPropData: Lyte.attr('array', { default: [], watch: true }),
			/** @componentProperty {boolean} ltPropYield @default false */
			ltPropYield: Lyte.attr("boolean", { "default": false }),
			/** @componentProperty {string} ltPropDuration - auto-dismiss seconds */
			ltPropDuration: Lyte.attr('string'),
			/** @componentProperty {boolean} ltPropCloseOnBodyClick @default false */
			ltPropCloseOnBodyClick: Lyte.attr('boolean', { default: false }),
			/** @componentProperty {object} ltPropActionBtn @default {} */
			ltPropActionBtn: Lyte.attr('object', { default: {} }),
			/** @componentProperty {boolean} ltPropShowWormhole @default false */
			ltPropShowWormhole: Lyte.attr('boolean', { default: false }),
			/** @componentProperty {array} notificationStackArr @default [] */
			notificationStackArr: Lyte.attr('array', { default: [], watch: true }),
			/** @componentProperty {boolean} ltPropShowPanel @default false */
			ltPropShowPanel: Lyte.attr('boolean', { default: false }),
			/** @componentProperty {string} ltPropDefaultState @default 'close' */
			ltPropDefaultState: Lyte.attr('string', { default: 'close' }),
			/** @componentProperty {string} ltPropAnimation @default 'fade' */
			ltPropAnimation: Lyte.attr('string', { default: 'fade' }),
			/** @componentProperty {string} ltPropWrapperClass */
			ltPropWrapperClass: Lyte.attr('string'),
			/** @componentProperty {string} ltPropPosition @default 'topRight' */
			ltPropPosition: Lyte.attr('string', { default: "topRight" }),
			/** @componentProperty {boolean} timeoutActive @default false */
			timeoutActive: Lyte.attr('boolean', { default: false }),
		}
	},

	didConnect: function () {
		// Deep copy is REQUIRED — sharing a reference with ltPropData causes
		// dataObserver mutations to retrigger ltPropData.* → infinite call stack.
		this.setData('notificationStackArr', Lyte.deepCopyObject(this.getData('ltPropData')));
		this.$node.showLess = this._showLess.bind(this);
		this.$node.openAll  = this._openAll  ? this._openAll.bind(this)  : undefined;
		if (this.getData('ltPropDuration')) {
			this.setData('timeoutActive', true);
		}
	},

	actions: {

		/**
		 * Collapses an opened notification group back to a stacked view.
		 */
		showLessAction: function (evt, node) {
			var C = this._CONST;
			var parentNode = $L(node).closest('.lyteNotificationParentContainer');
			if (!parentNode.length) { return; }

			parentNode.removeClass('lyteNotificationOpened');
			var notificationElements = parentNode.find('.lyteNotificationItem');
			if (!notificationElements.length) { return; }

			var firstItemHeight = notificationElements[0].getBoundingClientRect().height;

			if ($L('.lyteNotificationParentContainer').length > 1) {
				parentNode[0].style.height = (firstItemHeight + C.COLLAPSE_EXTRA_PX) + 'px';
			}

			// Build scale array
			var scaleArr = this._buildScaleArray(notificationElements.length);

			// Snapshot current top positions synchronously, then animate
			var topValues = this._snapshotTopValues(notificationElements);
			this._applyAbsolutePositions(notificationElements, topValues);

			// Trigger CSS collapse animation
			$L(notificationElements).css('transform', '');

			this.delay(C.SIBLING_NUDGE_DELAY).then(function () {
				$L(notificationElements).css('transition', '');
				$L(notificationElements).css('top', '0px');
				$L(node).closest('.lyteNotificationbtnWrapper').addClass('lyteNotificationHideBtnWrapper');
			});

			this.delay(C.CLOSE_TRANSITION_MS).then(function () {
				parentNode.addClass('lyteNotificationClosed');
			});

			this._applyStackTransforms(notificationElements, scaleArr, firstItemHeight);
		},

		cancelAction: function (evt, node, index) {
			if (this.getMethods('onCancelAll')) {
				this.executeMethod('onCancelAll', evt, node);
			}
			if ($L(this.childComp).find('.lyteNotificationOpened').length) {
				Lyte.arrayUtils(this.getData('ltPropData'), 'removeAt', index);
			}
		},

		/**
		 * Expands a collapsed notification group or handles individual item expand.
		 */
		expandAction: function (evt, node, item) {
			var C = this._CONST;
			var isCloseIcon = $L(evt.target).hasClass("lyteNotificationCloseIcon");
			if (isCloseIcon) {
				evt.preventDefault();
				return;
			}

			var parentNode      = $L(node).closest('.lyteNotificationParentContainer');
			var isClosed        = parentNode.hasClass('lyteNotificationClosed');

			if (!(item.length > 1 || isClosed)) { return; }

			// Hide all other open btn wrappers
			$L('.lyteNotificationClosed').find('.lyteNotificationbtnWrapper')
				.addClass('lyteNotificationHideBtnWrapper');

			var notifParentJL   = $L(node);
			var showLessBtn     = parentNode.find('.lyteNotificationHideBtnWrapper');
			var btnWrapper      = parentNode.find('.lyteNotificationbtnWrapper');
			var notifChildren   = node.children;

			if (!(showLessBtn.length || (!btnWrapper.length && parentNode.length))) { return; }

			this.setData('ltPropDefaultState', 'open');
			parentNode.find('.lyteNotificationbtnWrapper').removeClass('lyteNotificationHideBtnWrapper');
			node.style.height = '';
			parentNode[0].style.height = notifChildren[0].getBoundingClientRect().height + 'px';

			parentNode.removeClass('lyteNotificationClosed').addClass('lyteNotificationOpened');

			var gap           = C.ITEM_GAP_PX;
			var initialOffset = C.EXPAND_OFFSET_PX;
			var prevHeight    = initialOffset;
			var totalHeight   = initialOffset;
			var calculateHeight = [];

			var self = this;
			var elems = notifChildren;
			for (var i = 0; i < elems.length; i++) {
				elems[i].style.position = 'absolute';
				elems[i].style.height   = '';
				calculateHeight.push(prevHeight);
				prevHeight  += elems[i].getBoundingClientRect().height + gap;
				totalHeight += elems[i].getBoundingClientRect().height + gap;
			}

			$L(elems).css('opacity', '');
			notifParentJL.closest('.lyteNotificationParentContainer')[0].style.height = totalHeight + 'px';

			for (var j = 0; j < elems.length; j++) {
				elems[j].style.transform = '';
				elems[j].style.height    = '';
				elems[j].style.top       = calculateHeight[j] + "px";
			}

			this.delay(C.CLOSE_TRANSITION_MS).then(function () {
				$L(elems).css('transition', '');
				$L(elems).css('transform', '');
				$L(elems).css('position', 'relative');
				$L(elems).css('top', '0');
			});
		},

		clearClosedNotification: function (ele, node, Arrindex, index) {
			var C       = this._CONST;
			var jlNode  = $L(node);
			jlNode.addClass('lyteNotificationHideClear');

			var data                  = this.getData('ltPropData');
			var parentNode            = jlNode.closest('.lyteNotificationParentContainer');
			if (!parentNode.length) { return; }

			var parentNodeHeight      = parentNode[0].getBoundingClientRect().height;
			var notificationWrapper   = parentNode.find('.lyteNotificationCenterWrapper');
			var nextSibling           = parentNode[0].nextElementSibling;

			notificationWrapper.addClass('lyteNotificationClear');

			this.delay(C.AUTO_HIDE_DELAY_MS).then(function () {
				Lyte.arrayUtils(data[Arrindex], 'removeAt', index);
				if (nextSibling) {
					nextSibling.style.transition = 'none';
					nextSibling.style.marginTop  = parentNodeHeight + 'px';
					setTimeout(function () {
						nextSibling.style.transition = '';
						nextSibling.style.marginTop  = '';
					}, C.SIBLING_NUDGE_DELAY);
				}
			});
		},

		/**
		 * Removes an item from the notification center with smooth height animation.
		 */
		removeItem: async function (ele, node, Arrindex, index) {
			var C           = this._CONST;
			var jlNode      = $L(node);
			var parentNode  = jlNode.closest('.lyteNotificationParentContainer')[0];
			if (!parentNode) { return; }

			var jlParent    = $L(parentNode);
			var buttonWrapper = jlParent.find('.lyteNotificationbtnWrapper');

			parentNode.style.height = parentNode.getBoundingClientRect().height + 'px';
			var centerWrapper = jlNode.closest('.lyteNotificationCenterWrapper')[0];
			if (centerWrapper) { centerWrapper.style.height = ''; }

			var itemCount   = jlParent.find('.lyteNotificationItem').length;
			var removeEle   = jlNode.closest('.lyteNotificationItem')[0];
			if (!removeEle) { return; }

			var decreaseHeight = removeEle.getBoundingClientRect().height;
			var nextSibling    = removeEle.nextElementSibling;
			var self           = this;

			try {
				await this.waitForTransition(removeEle, 'transform');

				if (nextSibling) {
					nextSibling.style.transition = 'none';
					nextSibling.style.marginTop  = decreaseHeight + "px";
					await self.delay(C.SIBLING_NUDGE_DELAY);
					nextSibling.style.transition = '';
					nextSibling.style.marginTop  = '0px';
					if (itemCount === 2) {
						self.hideButtonWrapper(buttonWrapper, parentNode, decreaseHeight);
					} else {
						self.adjustParentHeight(parentNode, decreaseHeight);
					}
				} else {
					var nextParentNode = parentNode.nextElementSibling;
					if (itemCount === 1 && nextParentNode) {
						await self.handleSingleItem(parentNode, nextParentNode, decreaseHeight);
					} else if (itemCount === 2 && nextParentNode) {
						nextParentNode.style.marginTop = decreaseHeight + 'px';
						self.hideButtonWrapper(buttonWrapper, parentNode, decreaseHeight);
						await self.delay(C.SIBLING_NUDGE_DELAY);
						nextParentNode.style.marginTop = '0';
					} else if (itemCount > 2 && nextParentNode) {
						nextParentNode.style.transition = '';
						nextParentNode.style.marginTop  = decreaseHeight + 'px';
						await self.delay(C.SIBLING_NUDGE_DELAY);
						nextParentNode.style.marginTop  = '0';
						self.adjustParentHeight(parentNode, decreaseHeight);
					} else if (itemCount === 2) {
						self.hideButtonWrapper(buttonWrapper, parentNode, decreaseHeight);
					}
				}

			} catch (error) {
				console.error("removeItem: error during transition:", error);
			} finally {
				if (this.getMethods('onClose')) {
					this.executeMethod('onClose', ele, node);
				}
				// Refresh wrapper height
				var cw = jlNode.closest('.lyteNotificationCenterWrapper')[0];
				if (cw) { cw.style.height = cw.getBoundingClientRect().height + 'px'; }
				Lyte.arrayUtils(self.getData('ltPropData')[Arrindex], 'removeAt', index);
			}
		},

		removePopItem: function (ele, node, Arrindex, index) {
			var position = this.getData('ltPropPosition');
			if (this.getMethods('onClose')) {
				this.executeMethod('onClose', ele, node);
			}
			Lyte.arrayUtils(this.getData('notificationStackArr')[Arrindex], 'removeAt', index);

			var hiddenItems = $L('.lyteNotificationHidden');
			var isTop = (position === 'topLeft' || position === 'topRight');

			for (var i = 0; i < hiddenItems.length; i++) {
				var hiddenEl = hiddenItems[i];
				if (isTop) {
					var prevSibling   = hiddenEl.previousElementSibling;
					if (!prevSibling) { continue; }
					var rect          = prevSibling.getBoundingClientRect();
					var space         = window.innerHeight - rect.bottom;
					if (space > rect.height) {
						$L(hiddenEl).removeClass('lyteNotificationHidden');
					}
				}
			}
		},

		cancelPopAction: function (ele, node, Arrindex, index) {
			if (this.getMethods('onCancelAll')) {
				this.executeMethod('onCancelAll', ele, node);
			}
			this.setData('timeoutActive', false);
			Lyte.arrayUtils(this.getData('notificationStackArr'), 'replaceAt', Arrindex, [[]]);
		}
	},

	methods: {
		beforeWormholeAppend: function (arg) {
			if (this.childComp)          { delete this.childComp; }
			if (this.notificationWrapper) { delete this.notificationWrapper; }
			this.childComp          = arg;
			this.notificationWrapper = $L(this.childComp).find(".lyteNotificationCenter")[0];
		}
	},

	// ─── Utility / helper functions ───────────────────────────────────────────

	/** Returns a Promise that resolves after `ms` milliseconds */
	delay: function (ms) {
		return new Promise(function (resolve) { setTimeout(resolve, ms); });
	},

	/**
	 * Adds the slide-out CSS class, waits for the transition to finish,
	 * then resolves. Uses once-listener to avoid memory leak.
	 */
	waitForTransition: function (element, propertyName) {
		return new Promise(function (resolve) {
			function handleTransitionEnd(event) {
				if (event.target === element && event.propertyName === propertyName) {
					element.removeEventListener('transitionend', handleTransitionEnd);
					resolve();
				}
			}
			element.addEventListener('transitionend', handleTransitionEnd);
			$L(element).addClass('lyteNotificationSlideOut');
		});
	},

	/** Reduces parent height by `decrease` pixels */
	adjustParentHeight: function (parentNode, decrease) {
		parentNode.style.height = (parentNode.getBoundingClientRect().height - decrease) + 'px';
	},

	/** Hides button wrapper and collapses parent to single-item height */
	hideButtonWrapper: function (buttonWrapper, parentNode, decreaseHeight) {
		var C = this._CONST;
		if (!buttonWrapper.length) { return; }
		var bw = buttonWrapper[0];
		bw.style.height    = bw.getBoundingClientRect().height + 'px';
		bw.style.width     = bw.getBoundingClientRect().width  + 'px';
		parentNode.style.gap = 'unset';

		this.delay(C.BTN_HIDE_DELAY_MS).then(function () {
			buttonWrapper.addClass('lyteNotificationBtnWrapperHidden');
			parentNode.style.height = (decreaseHeight + C.SINGLE_ITEM_EXTRA_PX) + 'px';
		});
	},

	/** Slides next parent into view when the only item in a group is removed */
	handleSingleItem: function (parentNode, nextParentNode, decreaseHeight) {
		var C = this._CONST;
		parentNode.style.position       = 'absolute';
		nextParentNode.style.marginTop  = decreaseHeight + 'px';

		return this.delay(C.SIBLING_NUDGE_DELAY).then(function () {
			nextParentNode.style.transition = '';
			nextParentNode.style.transform  = '';
			nextParentNode.style.marginTop  = '0';
			parentNode.style.height         = (decreaseHeight + C.SINGLE_ITEM_EXTRA_PX) + 'px';
		});
	},

	/**
	 * Builds an array of scale values for the stacked appearance.
	 * e.g. [1.00, 0.96, 0.92, ...]
	 */
	_buildScaleArray: function (count) {
		var C      = this._CONST;
		var arr    = [];
		var scale  = 1;
		for (var i = 0; i < count; i++) {
			arr.push(Number(scale).toFixed(2));
			scale -= C.SCALE_DECREMENT;
		}
		return arr;
	},

	/** Snapshots element `offsetTop` values before repositioning */
	_snapshotTopValues: function (elements) {
		var tops = [];
		for (var i = 0; i < elements.length; i++) {
			tops.push(elements[i].offsetTop);
		}
		return tops;
	},

	/** Sets position:absolute and locked top/width on each element */
	_applyAbsolutePositions: function (elements, topValues) {
		for (var i = 0; i < elements.length; i++) {
			elements[i].style.position = 'absolute';
			elements[i].style.top      = topValues[i] + 'px';
			elements[i].style.width    = '100%';
		}
	},

	/**
	 * Applies the stacked translateY+scaleX transforms to up to VISIBLE_STACK_COUNT items.
	 * Items beyond that are collapsed to height 0 via CSS class.
	 */
	_applyStackTransforms: function (elements, scaleArr, firstItemHeight) {
		var C = this._CONST;
		for (var i = 0; i < elements.length; i++) {
			elements[i].style.height = firstItemHeight + 'px';
			if (i < C.VISIBLE_STACK_COUNT) {
				elements[i].style.transform = "translateY(" + (i * C.STACK_OFFSET_PX) + "px) scaleX(" + scaleArr[i] + ")";
				elements[i].style.zIndex    = elements.length - i;
			} else {
				// Collapse hidden items - height animation handled by CSS transition
				elements[i].style.height = '0px';
			}
		}
	},

	showMore: function () {
		var C              = this._CONST;
		var wormholeNode   = $L(this.childComp);
		var parentElement  = wormholeNode.find('.lyteNotificationCenterWrapper');
		parentElement.removeClass('lyteNotificationClosed');
		parentElement.closest('.lyteNotificationParentContainer').addClass('lyteNotificationOpened');

		var notificationElems = wormholeNode.find('.lyteNotificationItem');
		if (notificationElems.length > 1) {
			wormholeNode.find('.lyteNotificationbtnWrapper').addClass('lyteNotificationHideBtnWrapper');
		}

		var totalHeight = 0;
		for (var i = 0; i < notificationElems.length; i++) {
			totalHeight += notificationElems[i].getBoundingClientRect().height;
			if (i < notificationElems.length - 1) { totalHeight += C.SLIDE_ITEM_GAP_PX; }
		}
		parentElement.closest('.lyteNotificationCenterWrapper')[0].style.height = totalHeight + 'px';
	},

	_close: function () {
		if (!$L(this.childComp).find('.lyteNotificationOpened').length) { return; }
		var C       = this._CONST;
		var self    = this;
		var items   = $L(this.childComp).find('.lyteNotificationItem');
		var removed = 0;

		for (var i = 0; i < items.length; i++) {
			(function (idx) {
				self.delay(idx * C.CLOSE_TRANSITION_MS).then(function () {
					items[idx].style.transform = 'translateX(100%)';
					return self.delay(C.CLOSE_TRANSITION_MS);
				}).then(function () {
					if (idx === items.length - 1) {
						var btnWrap = $L(self.childComp).find('.lyteNotificationbtnWrapper')[0];
						if (btnWrap) { btnWrap.style.display = "none"; }
					}
					Lyte.arrayUtils(self.getData('ltPropData')[0], 'removeAt', idx - removed++);
				});
			})(i);
		}
	},

	disClose: function () {
		var C             = this._CONST;
		var actionBtn     = this.getData('ltPropActionBtn');
		var wormholeNode  = $L(this.childComp);

		wormholeNode.find(".lyteNotificationParentContainer")
			.removeClass('lyteNotificationClosed')
			.addClass('lyteNotificationOpened');

		var notificationElements = wormholeNode.find('.lyteNotificationItem');
		notificationElements.css('position', 'absolute');

		var bw = wormholeNode.find('.lyteNotificationbtnWrapper');
		if (notificationElements.length === 1) {
			if (!actionBtn) {
				bw.addClass('lyteNotificationHideBtnWrapper');
			}
		} else if (actionBtn) {
			bw.removeClass('lyteNotificationHideBtnWrapper');
		}

		var prevHeight = C.EXPAND_OFFSET_PX;
		var calculateHeight = [];

		for (var i = 0; i < notificationElements.length; i++) {
			notificationElements[i].style.height = 'auto';
			calculateHeight.push(prevHeight);
			prevHeight += notificationElements[i].getBoundingClientRect().height + C.ITEM_GAP_PX;
		}

		for (var j = 0; j < notificationElements.length; j++) {
			notificationElements[j].style.transform = '';
			notificationElements[j].style.top       = calculateHeight[j] + "px";
		}
	},

	showNotifications: function () {
		if (this.getData('ltPropShow')) {
			if (this.childComp) {
				$L(this.childComp).removeClass('lyteNotificationsHidden');
			}
			this.setData('ltPropBindToBody', true);
			this.setData('ltPropShowWormhole', true);
		} else {
			if (this.childComp) {
				$L(this.childComp).addClass('lyteNotificationsHidden');
			}
		}
	}.observes('ltPropShow'),

	showPanel: function (arg) {
		if (this.getMethods('onBeforeShowPanel')) {
			this.executeMethod('onBeforeShowPanel', arg);
		}
		this._toggleNotification();
	}.observes('ltPropShowPanel'),

	dataObserver: function (arg) {
		var position = this.getData('ltPropPosition');

		if (arg.insertedItems) {
			var stackArr = this.getData('notificationStackArr');
			if (!stackArr) { return; }

			// Determine whether this is a top-level group insert or a nested item insert.
			//   - Top-level: user pushed a new notification group array into ltPropData
			//     (e.g. Lyte.arrayUtils(ltPropData, 'insertAt', 0, [[item]])).
			//     stackArr[arg.index] does not yet exist → mirror the insert directly
			//     onto notificationStackArr so the popup template receives the new group.
			//   - Nested: user pushed a new item into an existing group
			//     (e.g. Lyte.arrayUtils(ltPropData[n], 'insertAt', 0, [item])).
			//     stackArr[arg.index] is an existing sub-array → insert into it.
			var subArr = stackArr[arg.index];

			if (!subArr) {
				// ── Top-level group insert ──────────────────────────────────────
				// Mirror the new group into notificationStackArr. This triggers
				// popUpObserver (arg.type === 'insertAt') to show the popup.
				Lyte.arrayUtils(stackArr, 'insertAt', arg.index, arg.insertedItems);
			} else {
				// ── Nested item insert into an existing group ───────────────────
				// Optionally hide overflow items in the popup before inserting.
				if (subArr.length && this.childComp) {
					var popWrapper = $L(this.childComp).find('.lyteNotificationPopUpCenterWrapper')[0];
					if (popWrapper && popWrapper.children.length) {
						var allChildren = popWrapper.children;
						var isBottom    = (position === 'bottomRight' || position === 'bottomLeft');

						for (var i = allChildren.length - 1; i >= 0; i--) {
							var node = allChildren[i];
							var rect = node.getBoundingClientRect();
							var hidden = isBottom
								? rect.top < rect.height
								: (window.innerHeight - rect.bottom) < rect.height;
							if (hidden) {
								$L(node).addClass('lyteNotificationHidden');
							}
						}
					}
				}
				Lyte.arrayUtils(subArr, 'insertAt', arg.index, arg.insertedItems);
			}
		}

		if (this.getMethods('onBeforeShow')) {
			this.executeMethod('onBeforeShow', arg.insertedItems);
		}
	}.observes('ltPropData', "ltPropData.*"),

	popUpObserver: function (arg) {
		// Fire for both top-level group inserts (arg.type === 'insertAt') and
		// nested item inserts that bubble up as 'deepChange' to the parent array.
		if (!arg.insertedItems) { return; }
		if (arg.type !== 'insertAt' && arg.type !== 'deepChange') { return; }

		var C                      = this._CONST;
		var cancelDuration         = this.getData('ltPropDuration');
		var animationType          = this.getData('ltPropAnimation');
		var wrapperClass           = this.getData('ltPropWrapperClass');
		var messageDisplayPosition = this.getData('ltPropPosition');
		var timeoutFlag            = this.getData('timeoutActive');
		var self                   = this;

		// Position configuration map - eliminates repeated if-chains
		var positionConfig = {
			topRight    : { top:   '30px', right:  '15px', bottom: null,   left: null,   flex: 'column' },
			bottomRight : { top:   null,   right:  '15px', bottom: '30px', left: null,   flex: 'column-reverse' },
			topLeft     : { top:   '30px', right:  null,   bottom: null,   left: '15px', flex: 'column' },
			bottomLeft  : { top:   null,   right:  null,   bottom: '30px', left: '15px', flex: 'column-reverse' }
		};

		this.delay(0).then(function () {
			if (!self.childComp) { return; }

			var element   = $L('.lyteNotificationPopUpItem');
			if (!element.length) { return; }

			var parentEle = $L(self.childComp).find('.lyteNotificationCenter');
			if (!parentEle.length) { return; }

			// NOTE: Do NOT call setData('timeoutActive') here — it would
			// override the ltPropDuration-based initialisation in didConnect
			// and cause observers to fire on every notification insertion.

			// Apply position styles from config map
			var config = positionConfig[messageDisplayPosition];
			if (config && parentEle[0]) {
				var pe = parentEle[0];
				pe.style.top    = config.top    || '';
				pe.style.bottom = config.bottom || '';
				pe.style.right  = config.right  || '';
				pe.style.left   = config.left   || '';
				var popWrapper = parentEle.find('.lyteNotificationPopUpCenterWrapper')[0];
				if (popWrapper) { popWrapper.style.flexDirection = config.flex; }
			}

			if (wrapperClass) {
				$L(element[0]).closest('.lyteNotificationCenter').addClass(wrapperClass);
			}

			// Apply entry animations using CSS classes
			var item0 = element[0];
			if (animationType === 'fade') {
				item0.style.opacity = '1';

			} else if (animationType === 'pop') {
				$L(item0).addClass('lyteNotificationPopUpItemActive');
				self.delay(C.ANIMATION_DELAY_MS).then(function () {
					$L(item0).removeClass('lyteNotificationPopUpItemActive');
					item0.style.opacity = '1';
				});

			} else if (animationType === 'slideFromRight') {
				var isLeft = (messageDisplayPosition === 'topLeft' || messageDisplayPosition === 'bottomLeft');
				if (isLeft) {
					item0.style.transform = 'translateX(-120%)';
					self.delay(C.ANIMATION_DELAY_MS).then(function () {
						item0.style.opacity   = '1';
						item0.style.transform = 'translateX(0)';
					});
				} else {
					$L(item0).addClass('lyteNotificationSlideItemActive');
					self.delay(C.ANIMATION_DELAY_MS).then(function () {
						item0.style.opacity = '1';
						$L(item0).removeClass('lyteNotificationSlideItemActive');
					});
				}
			}

			// Auto-dismiss after duration - use once-listeners to avoid leaks
			if (cancelDuration && timeoutFlag) {
				var freshElements = $L('.lyteNotificationPopUpItem');
				for (var i = 0; i < freshElements.length; i++) {
					(function (el) {
						self.delay(cancelDuration * 1000).then(function () {
							el.style.opacity = '0';
							function onFadeEnd(event) {
								if (event.propertyName === 'opacity') {
									el.removeEventListener('transitionend', onFadeEnd);
									var removeNode = self.getData('notificationStackArr')[arg.index];
									if (removeNode && removeNode.length) {
										Lyte.arrayUtils(removeNode, 'removeAt', removeNode.length - 1);
									}
								}
							}
							el.addEventListener('transitionend', onFadeEnd);
						});
					})(freshElements[i]);
				}
			}

			if (self.getMethods('onShow')) {
				self.executeMethod('onShow', element, arg.insertedItems);
			}
		});
	}.observes('notificationStackArr', 'notificationStackArr.*'),

	_toggleNotification: function () {
		var C              = this._CONST;
		var data           = this.getData('ltPropData');
		if (!data || !data.length) { return; }

		var parentContainers = $L('.lyteNotificationParentContainer');
		parentContainers.addClass('lyteNotificationClosed');
		$L('.lyteNotificationbtnWrapper').addClass('lyteNotificationHideBtnWrapper');

		var self = this;

		for (var i = 0; i < parentContainers.length; i++) {
			var currentParent     = parentContainers[i];
			var jlCurrent         = $L(currentParent);
			var notificationElems = jlCurrent.find('.lyteNotificationCenterWrapper').children();
			var centerWrapper     = jlCurrent.find('.lyteNotificationCenterWrapper')[0];

			if (!notificationElems.length || !centerWrapper) { continue; }

			var firstItemHeight = notificationElems[0].getBoundingClientRect().height;
			centerWrapper.style.height = (firstItemHeight + C.COLLAPSE_EXTRA_PX) + 'px';

			var scaleArr = self._buildScaleArray(notificationElems.length);

			// Attach once-only transitionend to remove active class
			(function (cw) {
				function onTransEnd(event) {
					if (event.propertyName === 'transform') {
						cw.removeEventListener('transitionend', onTransEnd);
						$L(cw).removeClass('showPanelActive');
					}
				}
				cw.addEventListener('transitionend', onTransEnd);
				$L(cw).addClass('showPanelActive');
			})(centerWrapper);

			self._applyStackTransforms(notificationElems, scaleArr, firstItemHeight);

			if (self.getMethods('onShowPanel')) {
				self.executeMethod('onShowPanel', currentParent, notificationElems);
			}
		}
	},

	_showLess: function () {
		var C            = this._CONST;
		var openedNodes  = $L('.lyteNotificationOpened');
		if (!openedNodes.length) { return; }

		var self = this;

		for (var i = 0; i < openedNodes.length; i++) {
			(function (openNode) {
				var jlOpen         = $L(openNode);
				var openItems      = jlOpen.find('.lyteNotificationItem');
				if (!openItems.length) { return; }

				var firstItemHeight = openItems[0].getBoundingClientRect().height;
				var scaleArr        = self._buildScaleArray(openItems.length);
				var topValues       = self._snapshotTopValues(openItems);

				self._applyAbsolutePositions(openItems, topValues);

				$L(openItems).css('transform', '');
				$L(openItems).css('transition', '');
				$L(openItems).css('top', '0px');
				jlOpen.find('.lyteNotificationbtnWrapper').addClass('lyteNotificationHideBtnWrapper');

				self._applyStackTransforms(openItems, scaleArr, firstItemHeight);

				openNode.style.height = (firstItemHeight + C.COLLAPSE_EXTRA_PX) + 'px';
				jlOpen.removeClass('lyteNotificationOpened').addClass('lyteNotificationClosed');
			})(openedNodes[i]);
		}
	},

	didDestroy: function () {
		// Remove the global click handler that was registered at module load time
		window.removeEventListener('click', _lyteNotificationGlobalClickHandler);

		if (this.childComp) {
			if (typeof this.childComp.remove === 'function') {
				this.childComp.remove();
			}
			delete this.childComp;
		}
		if (this.notificationWrapper) {
			delete this.notificationWrapper;
		}

		this.setData('ltPropShow',          false);
		this.setData('ltPropBindToBody',    false);
		this.setData('ltPropShowWormhole',  false);
	}

});
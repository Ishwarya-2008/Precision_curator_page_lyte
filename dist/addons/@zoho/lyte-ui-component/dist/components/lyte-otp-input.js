/**
 * Renders an OTP / PIN input with individual character cells
 * @component lyte-otp-input
 * @version 1.0.0
 */

Lyte.Component.register('lyte-otp-input', {
_template:"<template tag-name=\"lyte-otp-input\" lyte-otp-input=\"\"> <div class=\"lyteOtpWrapper {{ltPropClass}}\" role=\"group\" aria-label=\"{{ltPropAriaLabel}}\" onpaste=\"{{action('handlePaste', event)}}\"> <template is=\"for\" items=\"{{cells}}\" item=\"cell\" index=\"index\"> <input class=\"lyteOtpCell\" autocomplete=\"one-time-code\" data-otp-index=\"{{index}}\" placeholder=\"{{ltPropPlaceholder}}\" tabindex=\"{{ltPropTabIndex}}\" oninput=\"{{action('handleInput', event, index)}}\" onkeydown=\"{{action('handleKeydown', event, index)}}\" onfocus=\"{{action('handleFocus', event, index)}}\"> <template is=\"if\" value=\"{{expHandlers(expHandlers(ltPropSeparatorAt,'&amp;&amp;',expHandlers(index,'===',expHandlers(ltPropSeparatorAt,'-',1))),'&amp;&amp;',expHandlers(index,'<',expHandlers(cells.length,'-',1)))}}\"><template case=\"true\"> <span class=\"lyteOtpSeparator\" aria-hidden=\"true\">{{ltPropSeparator}}</span> </template></template> </template> </div> </template>",
_dynamicNodes : [{"type":"attr","position":[1]},{"type":"attr","position":[1,1]},{"type":"for","position":[1,1],"dynamicNodes":[{"type":"attr","position":[1]},{"type":"attr","position":[3]},{"type":"if","position":[3],"cases":{"true":{"dynamicNodes":[{"type":"text","position":[1,0],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}}}]}],
_observedAttributes :["ltPropLength","ltPropValue","ltPropType","ltPropMask","ltPropDisabled","ltPropReadOnly","ltPropInvalid","ltPropAutoFocus","ltPropPlaceholder","ltPropSeparator","ltPropSeparatorAt","ltPropClass","ltPropTabIndex","ltPropAriaLabel","cells"],
_observedAttributesType :["number","string","string","boolean","boolean","boolean","boolean","boolean","string","string","number","string","number","string","array"],

	_lyteUtilFunctions: ['focus', 'clear', 'setValue'],

	data: function () {
		return {
			/**
			 * @componentProperty {number} ltPropLength=6
			 * @input
			 */
			'ltPropLength': Lyte.attr('number', {
				'default': _lyteUiUtils.resolveDefaultValue('lyte-otp-input', 'length', 6),
				input: true
			}),
			/**
			 * @componentProperty {string} ltPropValue=""
			 * @input
			 * @output
			 */
			'ltPropValue': Lyte.attr('string', {
				'default': _lyteUiUtils.resolveDefaultValue('lyte-otp-input', 'value', ''),
				input: true,
				output: true
			}),
			/**
			 * @componentProperty {string} ltPropType=number
			 * @input
			 */
			'ltPropType': Lyte.attr('string', {
				'default': _lyteUiUtils.resolveDefaultValue('lyte-otp-input', 'type', 'number'),
				input: true
			}),
			/**
			 * @componentProperty {boolean} ltPropMask=false
			 * @input
			 */
			'ltPropMask': Lyte.attr('boolean', {
				'default': _lyteUiUtils.resolveDefaultValue('lyte-otp-input', 'mask', false),
				input: true
			}),
			/**
			 * @componentProperty {boolean} ltPropDisabled=false
			 * @input
			 */
			'ltPropDisabled': Lyte.attr('boolean', {
				'default': _lyteUiUtils.resolveDefaultValue('lyte-otp-input', 'disabled', false),
				input: true
			}),
			/**
			 * @componentProperty {boolean} ltPropReadOnly=false
			 * @input
			 */
			'ltPropReadOnly': Lyte.attr('boolean', {
				'default': _lyteUiUtils.resolveDefaultValue('lyte-otp-input', 'readOnly', false),
				input: true
			}),
			/**
			 * @componentProperty {boolean} ltPropInvalid=false
			 * @input
			 */
			'ltPropInvalid': Lyte.attr('boolean', {
				'default': _lyteUiUtils.resolveDefaultValue('lyte-otp-input', 'invalid', false),
				input: true
			}),
			/**
			 * @componentProperty {boolean} ltPropAutoFocus=false
			 * @input
			 */
			'ltPropAutoFocus': Lyte.attr('boolean', {
				'default': _lyteUiUtils.resolveDefaultValue('lyte-otp-input', 'autoFocus', false),
				input: true
			}),
			/**
			 * @componentProperty {string} ltPropPlaceholder=""
			 * @input
			 */
			'ltPropPlaceholder': Lyte.attr('string', {
				'default': _lyteUiUtils.resolveDefaultValue('lyte-otp-input', 'placeholder', ''),
				input: true
			}),
			/**
			 * @componentProperty {string} ltPropSeparator=-
			 * @input
			 */
			'ltPropSeparator': Lyte.attr('string', {
				'default': _lyteUiUtils.resolveDefaultValue('lyte-otp-input', 'separator', '-'),
				input: true
			}),
			/**
			 * @componentProperty {number} ltPropSeparatorAt=0
			 * @input
			 */
			'ltPropSeparatorAt': Lyte.attr('number', {
				'default': _lyteUiUtils.resolveDefaultValue('lyte-otp-input', 'separatorAt', 0),
				input: true
			}),
			/**
			 * @componentProperty {string} ltPropClass=""
			 * @input
			 */
			'ltPropClass': Lyte.attr('string', {
				'default': _lyteUiUtils.resolveDefaultValue('lyte-otp-input', 'class', ''),
				input: true
			}),
			/**
			 * @componentProperty {number} ltPropTabIndex=0
			 * @input
			 */
			'ltPropTabIndex': Lyte.attr('number', {
				'default': 0,
				input: true
			}),
			/**
			 * @componentProperty {string} ltPropAriaLabel=OTP Input
			 * @input
			 */
			'ltPropAriaLabel': Lyte.attr('string', {
				'default': _lyteUiUtils.resolveDefaultValue('lyte-otp-input', 'ariaLabel', 'OTP Input'),
				input: true
			}),
			/**
			 * @experimental cells
			 */
			'cells': Lyte.attr('array', { 'default': [] })
		};
	},

	init: function () {
		this._buildCells();
	},

	didConnect: function () {
		var self = this;
		var inputs = this._getInputs();
		var type = this.getData('ltPropType');
		var masked = this.getData('ltPropMask');
		var disabled = this.getData('ltPropDisabled');
		var readOnly = this.getData('ltPropReadOnly');
		var inputmode = (type === 'number') ? 'numeric' : 'text';
		var i;

		for (i = 0; i < inputs.length; i++) {
			inputs[i].type = masked ? 'password' : 'text';
			inputs[i].setAttribute('inputmode', inputmode);
			inputs[i].disabled = disabled;
			inputs[i].readOnly = readOnly;
			inputs[i].setAttribute('aria-label', 'Character ' + (i + 1) + ' of ' + inputs.length);
		}

		this._syncValueToDOM(this.getData('ltPropValue'));

		if (this.getData('ltPropInvalid')) {
			this.$node.classList.add('lyteOtpInvalid');
		}

		if (this.getData('ltPropAutoFocus')) {
			setTimeout(function () {
				self._focusFirstEmpty();
			}, 0);
		}

		this.$node.focus = function () {
			self._focusFirstEmpty();
		};
		this.$node.clear = function () {
			self._clearAll();
		};
		this.$node.setValue = function (value) {
			self._setValueInternal(value);
		};
	},

	didDestroy: function () {
		delete this.$node.focus;
		delete this.$node.clear;
		delete this.$node.setValue;
	},

	_getInputs: function () {
		return this.$node.querySelectorAll('.lyteOtpCell');
	},

	_buildCells: function () {
		var len = this.getData('ltPropLength');
		var newCells = [];
		var i;
		for (i = 0; i < len; i++) {
			newCells.push({});
		}
		this.setData('cells', newCells);
	},

	_syncValueToDOM: function (value) {
		var inputs = this._getInputs();
		var str = value || '';
		var i;
		for (i = 0; i < inputs.length; i++) {
			inputs[i].value = str[i] || '';
		}
	},

	_collectValue: function () {
		var inputs = this._getInputs();
		var str = '';
		var i;
		for (i = 0; i < inputs.length; i++) {
			str += inputs[i].value;
		}
		return str;
	},

	_focusFirstEmpty: function () {
		var inputs = this._getInputs();
		var i;
		for (i = 0; i < inputs.length; i++) {
			if (!inputs[i].value) {
				inputs[i].focus();
				return;
			}
		}
		if (inputs.length) {
			inputs[inputs.length - 1].focus();
		}
	},

	_clearAll: function () {
		var inputs = this._getInputs();
		var i;
		for (i = 0; i < inputs.length; i++) {
			inputs[i].value = '';
		}
		this.setData('ltPropValue', '');
		if (this.getMethods('onChange')) {
			this.executeMethod('onChange', '', this.$node);
		}
	},

	_setValueInternal: function (value) {
		this._syncValueToDOM(value || '');
		var combined = this._collectValue();
		this.setData('ltPropValue', combined);
	},

	_isValidChar: function (ch, type) {
		if (type === 'number') {
			return /[0-9]/.test(ch);
		}
		if (type === 'alphanumeric') {
			return /[a-zA-Z0-9]/.test(ch);
		}
		return ch.length === 1;
	},

	_checkAllFilled: function (inputs) {
		var i;
		for (i = 0; i < inputs.length; i++) {
			if (!inputs[i].value) {
				return false;
			}
		}
		return true;
	},

	lengthObserver: function () {
		var self = this;
		this._buildCells();
		setTimeout(function () {
			var inputs = self._getInputs();
			var type = self.getData('ltPropType');
			var masked = self.getData('ltPropMask');
			var disabled = self.getData('ltPropDisabled');
			var readOnly = self.getData('ltPropReadOnly');
			var inputmode = (type === 'number') ? 'numeric' : 'text';
			var i;
			for (i = 0; i < inputs.length; i++) {
				inputs[i].type = masked ? 'password' : 'text';
				inputs[i].setAttribute('inputmode', inputmode);
				inputs[i].disabled = disabled;
				inputs[i].readOnly = readOnly;
				inputs[i].setAttribute('aria-label', 'Character ' + (i + 1) + ' of ' + inputs.length);
			}
			self._syncValueToDOM(self.getData('ltPropValue'));
		}, 0);
	}.observes('ltPropLength').on('didConnect'),

	valueObserver: function () {
		var newVal = this.getData('ltPropValue');
		var current = this._collectValue();
		if (newVal !== current) {
			this._syncValueToDOM(newVal);
		}
	}.observes('ltPropValue').on('didConnect'),

	invalidObserver: function () {
		if (this.getData('ltPropInvalid')) {
			this.$node.classList.add('lyteOtpInvalid');
		} else {
			this.$node.classList.remove('lyteOtpInvalid');
		}
	}.observes('ltPropInvalid').on('didConnect'),

	maskObserver: function () {
		var masked = this.getData('ltPropMask');
		var inputs = this._getInputs();
		var i;
		for (i = 0; i < inputs.length; i++) {
			inputs[i].type = masked ? 'password' : 'text';
		}
	}.observes('ltPropMask').on('didConnect'),

	disabledObserver: function () {
		var disabled = this.getData('ltPropDisabled');
		var inputs = this._getInputs();
		var i;
		for (i = 0; i < inputs.length; i++) {
			inputs[i].disabled = disabled;
		}
	}.observes('ltPropDisabled').on('didConnect'),

	readOnlyObserver: function () {
		var readOnly = this.getData('ltPropReadOnly');
		var inputs = this._getInputs();
		var i;
		for (i = 0; i < inputs.length; i++) {
			inputs[i].readOnly = readOnly;
		}
	}.observes('ltPropReadOnly').on('didConnect'),

	actions: {
		handleInput: function (event, index) {
			var raw = event.target.value;
			var type = this.getData('ltPropType');
			var inputs = this._getInputs();
			var i;
			var combined;

			// Mobile OTP autofill delivers the entire code as a multi-char string
			// into the focused cell — distribute it across cells like a paste.
			if (raw.length > 1) {
				var cellIdx = index;
				for (i = 0; i < raw.length && cellIdx < inputs.length; i++) {
					if (this._isValidChar(raw[i], type)) {
						inputs[cellIdx].value = raw[i];
						cellIdx++;
					}
				}
				// Restore the current cell to its single character
				event.target.value = inputs[index].value;
				combined = this._collectValue();
				this.setData('ltPropValue', combined);
				// Focus first empty cell, or last cell if all filled
				var focusTarget = inputs.length - 1;
				for (i = index; i < inputs.length; i++) {
					if (!inputs[i].value) {
						focusTarget = i;
						break;
					}
				}
				inputs[focusTarget].focus();
				if (this.getMethods('onInput')) {
					this.executeMethod('onInput', event, index, inputs[index].value, this.$node);
				}
				if (this.getMethods('onChange')) {
					this.executeMethod('onChange', combined, this.$node);
				}
				if (this._checkAllFilled(inputs)) {
					if (this.getMethods('onComplete')) {
						this.executeMethod('onComplete', combined, this.$node);
					}
				}
				return;
			}

			var filtered = '';
			for (i = 0; i < raw.length; i++) {
				if (this._isValidChar(raw[i], type)) {
					filtered = raw[i];
				}
			}
			event.target.value = filtered;

			combined = this._collectValue();
			this.setData('ltPropValue', combined);

			if (filtered && index < inputs.length - 1) {
				inputs[index + 1].focus();
			}

			if (this.getMethods('onInput')) {
				/**
				 * @method onInput
				 * @version 1.0.0
				 * @param {object} event
				 * @param {number} index
				 * @param {string} value
				 * @param {object} component
				 */
				this.executeMethod('onInput', event, index, filtered, this.$node);
			}
			if (this.getMethods('onChange')) {
				/**
				 * @method onChange
				 * @version 1.0.0
				 * @param {string} value
				 * @param {object} component
				 */
				this.executeMethod('onChange', combined, this.$node);
			}
			if (filtered && this._checkAllFilled(inputs)) {
				if (this.getMethods('onComplete')) {
					/**
					 * @method onComplete
					 * @version 1.0.0
					 * @param {string} value
					 * @param {object} component
					 */
					this.executeMethod('onComplete', combined, this.$node);
				}
			}
		},

		handleKeydown: function (event, index) {
			var key = event.key;
			var inputs = this._getInputs();
			var combined;

			if (key === 'Backspace') {
				if (!event.target.value) {
					if (index > 0) {
						inputs[index - 1].value = '';
						inputs[index - 1].focus();
						combined = this._collectValue();
						this.setData('ltPropValue', combined);
						if (this.getMethods('onChange')) {
							this.executeMethod('onChange', combined, this.$node);
						}
					}
					event.preventDefault();
				}
			} else if (key === 'Delete') {
				event.target.value = '';
				combined = this._collectValue();
				this.setData('ltPropValue', combined);
				if (this.getMethods('onChange')) {
					this.executeMethod('onChange', combined, this.$node);
				}
				event.preventDefault();
			} else if (key === 'ArrowLeft') {
				if (index > 0) {
					inputs[index - 1].focus();
				}
				event.preventDefault();
			} else if (key === 'ArrowRight') {
				if (index < inputs.length - 1) {
					inputs[index + 1].focus();
				}
				event.preventDefault();
			} else if (key === 'Home') {
				inputs[0].focus();
				event.preventDefault();
			} else if (key === 'End') {
				inputs[inputs.length - 1].focus();
				event.preventDefault();
			} else if (key.length === 1 && event.target.value) {
				event.target.select();
			}
		},

		handlePaste: function (event) {
			event.preventDefault();
			var clipboardData = event.clipboardData || window.clipboardData;
			var pasteText = clipboardData ? clipboardData.getData('text') : '';
			var type = this.getData('ltPropType');
			var inputs = this._getInputs();
			var length = inputs.length;
			var focusedInput = this.$node.querySelector('.lyteOtpCell:focus');
			var startIndex = 0;
			var i;

			if (focusedInput) {
				var idxAttr = focusedInput.getAttribute('data-otp-index');
				startIndex = idxAttr !== null ? parseInt(idxAttr) : 0;
			}

			var cellIdx = startIndex;
			for (i = 0; i < pasteText.length && cellIdx < length; i++) {
				if (this._isValidChar(pasteText[i], type)) {
					inputs[cellIdx].value = pasteText[i];
					cellIdx++;
				}
			}

			var combined = this._collectValue();
			this.setData('ltPropValue', combined);

			var focusTarget = length - 1;
			for (i = startIndex; i < length; i++) {
				if (!inputs[i].value) {
					focusTarget = i;
					break;
				}
			}
			inputs[focusTarget].focus();

			if (this.getMethods('onChange')) {
				this.executeMethod('onChange', combined, this.$node);
			}
			if (this.getMethods('onPaste')) {
				/**
				 * @method onPaste
				 * @version 1.0.0
				 * @param {object} event
				 * @param {object} component
				 */
				this.executeMethod('onPaste', event, this.$node);
			}
			if (this._checkAllFilled(inputs)) {
				if (this.getMethods('onComplete')) {
					this.executeMethod('onComplete', combined, this.$node);
				}
			}
		},

		handleFocus: function (event, index) {
			event.target.select();
		}
	},

	focus: function () {
		this._focusFirstEmpty();
	},

	clear: function () {
		this._clearAll();
	},

	setValue: function (value) {
		this._setValueInternal(value);
	}
});

/**
 * @syntax nonYielded
 * <lyte-otp-input></lyte-otp-input>
 */

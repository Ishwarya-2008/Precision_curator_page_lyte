Lyte.Component.register("lyte-speed-dial", {
_template:"<template class=\"lyteSpeedDialComp\" tag-name=\"lyte-speed-dial\" lyte-speed-dial=\"\"> <div class=\"lyteSpeedDial\" style=\"--lyte-speed-dial-icon-size : {{ltPropIconSize}}px;\"> <div class=\"lyteSpeedDialIconWrapper lyteSpeedDialButtonIcon\"> <img class=\"lyteSpeedDialMainIcon\" src=\"{{ltPropSpeedButton.src}}\" alt=\"{{ltPropSpeedButton.name}}\" onclick=\"{{action('speedIconClick',this)}}\"> </div> <template is=\"if\" value=\"{{ltPropSpeedShow}}\"><template case=\"true\"> <template items=\"{{ltPropIcons}}\" item=\"item\" index=\"index\" is=\"for\"> <div id=\"{{index}}\" class=\"lyteSpeedDialIconWrapper\" lt-prop-title=\"{{if(ifEquals(ltPropTooltipShow,true),item.name,'')}}\" lt-prop-tooltip-config=\"{{ltPropTooltipConfig}}\" style=\"--lyte-speed-dial-icon-index: {{index}}\" onmouseover=\"{{action('onOver',this)}}\" onclick=\"{{action('iconClick',this)}}\"> <img src=\"{{item.src}}\" class=\"lyteSpeedDialIcon\" alt=\"{{item.name}}\"> </div> </template> </template></template> </div> </template>",
_dynamicNodes : [{"type":"attr","position":[1],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'--lyte-speed-dial-icon-size : '","ltPropIconSize","'px;'"]}}}},{"type":"attr","position":[1,1,1]},{"type":"attr","position":[1,3]},{"type":"if","position":[1,3],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"},{"type":"for","position":[1],"dynamicNodes":[{"type":"attr","position":[1],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'--lyte-speed-dial-icon-index: '","index"]}}}},{"type":"attr","position":[1,1]}],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}}}],
_observedAttributes :["ltPropSpeedShow","ltPropIcons","ltPropIconSize","ltPropSpeedButton","ltPropPlacement"],
_observedAttributesType :["boolean","array","number","object","string"],

	data : function(){
		return {
            ltPropSpeedShow : Lyte.attr('boolean',{default:false}),
			ltPropIcons: Lyte.attr('array', { default: [] }),
			ltPropIconSize: Lyte.attr('number', { default: 40 }),
			ltPropSpeedButton: Lyte.attr('object', { default: { offset: [0, 0] } }),
			ltPropPlacement: Lyte.attr('string', { default: 'bottom' })
		}		
	},

	// Constants for placement types
	_CIRCLE_PLACEMENTS: ['circle', 'leftSemiCircle', 'rightSemiCircle', 'topSemiCircle', 'bottomSemiCircle', 'topLeftCorner', 'topRightCorner', 'bottomLeftCorner', 'bottomRightCorner'],

	// Configuration for circle data settings
	_PLACEMENT_CONFIG: {
		circle: { degree: 360, negativeDeg: 90 },
		topLeftCorner: { degree: 90, negativeDeg: 0, useQuarter: true },
		topRightCorner: { degree: 90, negativeDeg: 90, useQuarter: true },
		bottomLeftCorner: { degree: 90, negativeDeg: -90, useQuarter: true },
		bottomRightCorner: { degree: 90, negativeDeg: -180, useQuarter: true },
		leftSemiCircle: { degree: 180, negativeDeg: 90, useHalf: true },
		rightSemiCircle: { degree: 180, negativeDeg: -90, useHalf: true },
		topSemiCircle: { degree: 180, negativeDeg: 180, useHalf: true },
		bottomSemiCircle: { degree: 180, negativeDeg: 0, useHalf: true }
	},
	actions : {
			iconClick : function (node){
				 if(this.getMethods('onItemClick')){
					this.executeMethod('onItemClick',this.getData('ltPropIcons')[node.id]);
			   	 }
			},
		    speedIconClick : function(node){
				var mainIcon = $L('.lyteSpeedDialMainIcon', this.$node);
				if(mainIcon[0] && mainIcon[0].classList.contains('lyteSpeedDialButtonIconRotated')){
					mainIcon.removeClass('lyteSpeedDialButtonIconRotated');
				}
                this.speedShowFunction(node);
		    },
			onOver : function(node){
				if(this.getMethods('onOver')){
					this.executeMethod('onOver',this.getData('ltPropIcons')[node.id]);
				}
			}
	},
	didConnect : function(){
		var speedButton = this.getData('ltPropSpeedButton');
		if(!speedButton || !speedButton.offset) {
			return;
		}
		var speedDial = $L('.lyteSpeedDial', this.$node)[0];
		if(speedDial) {
			speedDial.style.top = speedButton.offset[0] + 'px';
			speedDial.style.left = speedButton.offset[1] + 'px';
		}
	},
	didDestroy : function(){
		if(this.getMethods("onBeforeDestroy")){
			this.executeMethod("onBeforeDestroy",this);
		}	
	},
	/**
	 * Sets CSS custom properties for circle placement positioning
	 * @param {string} preference - The placement type
	 * @param {number} fullCircleRadius - Radius for full circle
	 * @param {number} halfCircleRadius - Radius for semi-circle
	 * @param {number} quarterCircleRadius - Radius for quarter circle
	 */
    circleDataAdd : function(preference, fullCircleRadius, halfCircleRadius, quarterCircleRadius){
		var config = this._PLACEMENT_CONFIG[preference];
		if(!config) {
			return;
		}

		var radius = preference === 'circle' ? fullCircleRadius : 
					 config.useQuarter ? quarterCircleRadius : halfCircleRadius;

		this.$node.style.setProperty('--lyte-speed-dial-circle-total-degree', config.degree);
		this.$node.style.setProperty('--lyte-speed-dial-circle-radius', radius);
		this.$node.style.setProperty('--lyte-speed-dial-negative-deg', config.negativeDeg);
	},

	/**
	 * Toggles the speed dial visibility with placement calculations
	 */
	speedShowFunction : function(node){
		if (this.$node.getData('ltPropSpeedShow')) {
			var onBeforeCloseVal = true;
			if(this.getMethods('onBeforeClose')){
				onBeforeCloseVal = this.executeMethod('onBeforeClose');
			}
			if(onBeforeCloseVal !== false){
				this.$node.setData('ltPropSpeedShow', false);
			}
			
		}else{
			var onBeforeShowVal = true;
			if(this.getMethods('onBeforeShow')){
				onBeforeShowVal = this.executeMethod('onBeforeShow');
			}
			if(onBeforeShowVal !== false){
				var mainIcon = $L('.lyteSpeedDialMainIcon', this.$node);
				if(mainIcon.length) {
					mainIcon.addClass('lyteSpeedDialButtonIconRotated');
				}

				var speedButton = this.getData('ltPropSpeedButton');
				if(!speedButton || !speedButton.offset) {
					return;
				}
				
				var top = speedButton.offset[0];
				var left = speedButton.offset[1];
	
				var icons = this.getData('ltPropIcons');
				this.$node.style.setProperty('--lyte-speed-dial-icon-count', icons.length - 1);
				
				var availablePositions = this.getActualPosition(500, 50, [top, left], this.getData('ltPropPlacement'));
				
				var lyteSpeedDial = $L('.lyteSpeedDial', this.$node);
				if(!lyteSpeedDial.length) {
					return;
				}

				// Remove all alignment classes
				lyteSpeedDial.removeClass('lyteSpeedDialIconLeftAlign', 'lyteSpeedDialIconTopAlign', 'lyteSpeedDialIconRightAlign', 'lyteSpeedDialIconBottomAlign', 'lyteSpeedDialIconCircleAlign');

				// Apply appropriate alignment class
				var alignmentMap = {
					right: 'lyteSpeedDialIconRightAlign',
					left: 'lyteSpeedDialIconLeftAlign',
					top: 'lyteSpeedDialIconTopAlign',
					bottom: 'lyteSpeedDialIconBottomAlign'
				};

				if(alignmentMap[availablePositions]) {
					lyteSpeedDial.addClass(alignmentMap[availablePositions]);
				} else {
					// Circle or any other placement
					if(availablePositions === 'circle') {
						this.$node.style.setProperty('--lyte-speed-dial-icon-count', icons.length);
					}
					lyteSpeedDial.addClass('lyteSpeedDialIconCircleAlign');
				}

				this.$node.setData('ltPropSpeedShow', true);
			}			
		}
	},
	/**
	 * Calculates the best available position for the speed dial based on viewport constraints
	 * @param {number} popLength - Initial popup length (overridden by calculation)
	 * @param {number} popHeight - Popup height (unused)
	 * @param {Array} obj - [top, left] offset position
	 * @param {string} preference - Preferred placement position
	 * @returns {string} The actual placement position to use
	 */
	getActualPosition : function(popLength, popHeight, obj, preference){
		 var width = this.getData('ltPropIconSize');
		 var height = this.getData('ltPropIconSize');
		 var icons = this.getData('ltPropIcons');
		 popLength = icons.length * (20 + width);
			
		 var fullCircleRadius = popLength / (2 * Math.PI) + (width / 2);
		 var halfCircleRadius = popLength / Math.PI;
		 var quarterCircleRadius = halfCircleRadius * 2;

		 if(fullCircleRadius < 70){
			fullCircleRadius = 70;
		 }

		 var wLength = window.innerWidth;
		 var wHeight = window.innerHeight;

		 var tarTop = obj[0] - (height / 2);
		 var tarLeft = obj[1] - (width / 2);
		 var tarRight = wLength - (tarLeft + width);
		 var tarBottom = wHeight - (tarTop + height);

		 // Simplified boolean expressions
		 var results = {
			 top: tarTop >= popLength,
			 left: tarLeft >= popLength,
			 right: tarRight >= popLength,
			 bottom: tarBottom >= popLength,
			 circle: tarBottom >= fullCircleRadius && tarLeft >= fullCircleRadius && 
					 tarRight >= fullCircleRadius && tarTop >= fullCircleRadius,
		   
			 leftSemiCircle: tarBottom >= halfCircleRadius && tarLeft >= halfCircleRadius && tarTop >= halfCircleRadius,
			 rightSemiCircle: tarBottom >= halfCircleRadius && tarRight >= halfCircleRadius && tarTop >= halfCircleRadius,
			 topSemiCircle: tarLeft >= halfCircleRadius && tarRight >= halfCircleRadius && tarTop >= halfCircleRadius,
			 bottomSemiCircle: tarBottom >= halfCircleRadius && tarLeft >= halfCircleRadius && tarRight >= halfCircleRadius,
		     
			 topLeftCorner: tarBottom >= quarterCircleRadius && tarRight >= quarterCircleRadius,
			 topRightCorner: tarBottom >= quarterCircleRadius && tarLeft >= quarterCircleRadius,
			 bottomLeftCorner: tarTop >= quarterCircleRadius && tarRight >= quarterCircleRadius,
			 bottomRightCorner: tarTop >= quarterCircleRadius && tarLeft >= quarterCircleRadius
		 };

		 // Check if preferred position is available
		 if(results.hasOwnProperty(preference) && results[preference]){
			 if(this._CIRCLE_PLACEMENTS.indexOf(preference) !== -1){
				 this.circleDataAdd(preference, fullCircleRadius, halfCircleRadius, quarterCircleRadius);
			 }
			 return preference;
		 }

		 // Find first available position
		 for(var key in results){
			 if(results[key]){
				 if(this._CIRCLE_PLACEMENTS.indexOf(key) !== -1){
					 this.circleDataAdd(key, fullCircleRadius, halfCircleRadius, quarterCircleRadius);
				 }
				 return key;
			 }
		 }

		 return "bottom";
	},
	_placementChange : function(){
		this.setData('ltPropSpeedShow', false);
		this.speedShowFunction();
	}.observes('ltPropPlacement')
});

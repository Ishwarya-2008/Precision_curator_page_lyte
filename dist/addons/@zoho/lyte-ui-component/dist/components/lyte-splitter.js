/**
 * Renders a resizeable rows and columns
 * @component lyte-splitter
 * @version 2.2.0
 * @methods onResizeEnd
 */
 Lyte.Component.register("lyte-splitter", {
_template:"<template tag-name=\"lyte-splitter\" lyte-splitter=\"\"> <lyte-yield class=\"lyteSplitterWrapper\" yield-name=\"splitter\"></lyte-yield> </template>",
_dynamicNodes : [{"type":"insertYield","position":[1]}],
_observedAttributes :["ltPropResize","ltPropCollapsible","ltPropUnit","handleSize","columnElementCount","rowElementCount"],
_observedAttributesType :["boolean","boolean","string","number","number","number"],

	data: function () {
	  return {
		/**
		 * @componentProperty {boolean} ltPropResize
		 * @default true
		 *
		 */
  
		ltPropResize: Lyte.attr("boolean", {
		  default: true
		}),
  
		/**
		 * @componentProperty {boolean} ltPropCollapsible
		 * @default true
		 *
		 */
  
		ltPropCollapsible: Lyte.attr("boolean", {
		  default: true
		}),
		ltPropUnit: Lyte.attr("string", {
		  default: "percent"
		}),
		handleSize: Lyte.attr("number", {
		  default: 8
		}),
		columnElementCount: Lyte.attr("number", {
		  default: 0
		}),
		rowElementCount: Lyte.attr("number", {
		  default: 0
		})
	  };
	},
	getDefaultUnit: function (element) {
	  var splitterComponent = this;
	  var splitterElement = element;
  
	  if (splitterElement && splitterElement.tagName === "LYTE-SPLITTER") {
		splitterComponent = splitterElement.component || splitterComponent;
	  } else if (splitterElement) {
		splitterElement = $L(splitterElement).closest("lyte-splitter")[0];
		splitterComponent =
		  (splitterElement && splitterElement.component) || splitterComponent;
	  }
  
	  if (!splitterComponent) {
		return "%";
	  }
  
	  var splitterUnit = splitterComponent.getData("ltPropUnit");
	  return splitterUnit === "pixel" || splitterUnit === "px" ? "px" : "%";
	},
	parseUnit: function (value, fallbackUnit) {
	  if (typeof value === "string") {
		if (value.indexOf("px") !== -1) {
		  return "px";
		}
		if (value.indexOf("%") !== -1) {
		  return "%";
		}
	  }
  
	  return fallbackUnit || "%";
	},
	getNumericValue: function (value) {
	  var parsedValue = parseFloat(value);
	  return isNaN(parsedValue) ? 0 : parsedValue;
	},
	normalizeNumber: function (value) {
	  if (!isFinite(value)) {
		return value;
	  }
  
	  var normalizedValue = parseFloat(value.toFixed(4));
	  return Math.abs(normalizedValue) < 0.0001 ? 0 : normalizedValue;
	},
	formatValue: function (value, unit) {
	  return this.normalizeNumber(value) + unit;
	},
	convertValue: function (value, fromUnit, toUnit, availableSpace) {
	  if (fromUnit === toUnit || !availableSpace) {
		return value;
	  }
  
	  if (fromUnit === "%" && toUnit === "px") {
		return (value / 100) * availableSpace;
	  }
  
	  if (fromUnit === "px" && toUnit === "%") {
		return (value / availableSpace) * 100;
	  }
  
	  return value;
	},
	getValueInUnit: function (value, targetUnit, availableSpace, fallbackUnit) {
	  var valueUnit = this.parseUnit(value, fallbackUnit || targetUnit);
	  var numericValue = this.getNumericValue(value);
  
	  return this.convertValue(
		numericValue,
		valueUnit,
		targetUnit,
		availableSpace
	  );
	},
	getAvailableSpace: function (container, handleTag, dimensionProperty) {
	  var bounds = container.getBoundingClientRect();
	  var totalSize = bounds[dimensionProperty];
	  var handleCount = $L(container).children(handleTag).length;
	  var availableSpace = totalSize - handleCount * this.getData("handleSize");
  
	  return availableSpace || totalSize || 1;
	},
	getDirectChildren: function (container, tagName) {
	  return Array.prototype.filter.call(container.children, function (child) {
		return child.tagName === tagName.toUpperCase();
	  });
	},
	setSize: function (element, value, unit, observerClass, updateAttribute) {
	  var formattedValue = this.formatValue(value, unit);
  
	  element.style.flexBasis = formattedValue;
	  if (observerClass) {
		element.classList.add(observerClass);
	  }
	  if (updateAttribute) {
		element.setAttribute("lt-prop-size", formattedValue);
	  }
	},
	getConstraintValue: function (
	  element,
	  attrName,
	  targetUnit,
	  availableSpace,
	  fallbackValue
	) {
	  if (!element || !element.hasAttribute(attrName)) {
		return fallbackValue;
	  }
  
	  return this.getValueInUnit(
		element.getAttribute(attrName),
		targetUnit,
		availableSpace,
		targetUnit
	  );
	},
	
	initializeContainerSizes: function (
	  splitterContainer,
	  itemTag,
	  handleTag,
	  dimensionProperty
	) {
	  var childItems = this.getDirectChildren(splitterContainer, itemTag);
  
	  if (!childItems.length) {
		return;
	  }
  
	  var availableSpace = this.getAvailableSpace(
		splitterContainer,
		handleTag,
		dimensionProperty
	  );
	  var defaultUnit = this.getDefaultUnit(splitterContainer);
	  var occupiedPixels = 0;
	  var fillUnit = defaultUnit;
	  var hasPercentSizes = false;
	  var hasPixelSizes = false;
	  var unspecifiedItems = [];
  
	  Array.prototype.forEach.call(
		childItems,
		function (item) {
		  var sizeAttr = item.getAttribute("lt-prop-size");
  
		  if (!sizeAttr) {
			unspecifiedItems.push(item);
			return;
		  }
  
		  var sizeUnit = this.parseUnit(sizeAttr, defaultUnit);
		  var sizeValue = this.getNumericValue(sizeAttr);
  
		  item.style.flexBasis = this.formatValue(sizeValue, sizeUnit);
		  occupiedPixels += this.convertValue(
			sizeValue,
			sizeUnit,
			"px",
			availableSpace
		  );
  
		  if (sizeUnit === "%") {
			hasPercentSizes = true;
		  } else if (sizeUnit === "px") {
			hasPixelSizes = true;
		  }
		},
		this
	  );
  
	  if (!unspecifiedItems.length) {
		return;
	  }
  
	  if (hasPixelSizes && !hasPercentSizes) {
		fillUnit = "px";
	  } else if (hasPercentSizes && !hasPixelSizes) {
		fillUnit = "%";
	  }
  
	  var remainingPixels = Math.max(availableSpace - occupiedPixels, 0);
	  var itemSizeInPixels = remainingPixels / unspecifiedItems.length;
	  var itemSize = this.convertValue(
		itemSizeInPixels,
		"px",
		fillUnit,
		availableSpace
	  );
	  var formattedSize = this.formatValue(itemSize, fillUnit);
  
	  unspecifiedItems.forEach(function (item) {
		item.style.flexBasis = formattedSize;
	  });
	},
	updateObservedSize: function (
	  currentSplitterElement,
	  oldValue,
	  newValue,
	  config
	) {
	  if (currentSplitterElement.classList.contains(config.observerClass)) {
		currentSplitterElement.classList.remove(config.observerClass);
		return;
	  }
  
	  var currentParent = currentSplitterElement.parentElement;
	  var availableSpace = this.getAvailableSpace(
		currentParent,
		config.handleTag,
		config.dimensionProperty
	  );
	  var computedFlexBasis = getComputedStyle(currentSplitterElement).flexBasis;
	  var computedUnit = this.parseUnit(
		computedFlexBasis,
		this.getDefaultUnit(currentSplitterElement)
	  );
	  var targetUnit = this.parseUnit(
		newValue,
		this.parseUnit(oldValue, computedUnit)
	  );
	  var nextSplitterElement = $L(currentSplitterElement).nextAll(
		config.elementTag
	  )[0];
	  var prevSplitterElement = $L(currentSplitterElement).prevAll(
		config.elementTag
	  )[0];
	  var oldSizeValue;
	  var newSizeValue;
	  var diffInSize;
	  var currentFinalValue;
	  var currentMaxSizeValue;
	  var currentMinSizeValue;
	  var diffForNextElement;
	  var diffForPrevElement;
	  var remDiffInSizeAfterNextElementSizeChange;
	  var remDiffInSizeAfterPrevElementSizeChange;
	  var remDiffInSizeAfterBothSideSizeChange;
	  var nextSplitterElementMaxSizeValue = Infinity;
	  var nextSplitterElementMinSizeValue = 0;
	  var nextSplitterElementNewFlexBasis;
	  var nextSplitterElementMaxAvailableSpace;
	  var nextSplitterElementMinAvailableSpace;
	  var nextSplitterElementMaxSpaceReached = false;
	  var nextSplitterElementMinSpaceReached = false;
	  var prevSplitterElementMaxSizeValue = Infinity;
	  var prevSplitterElementMinSizeValue = 0;
	  var prevSplitterElementNewFlexBasis;
	  var prevSplitterElementMaxAvailableSpace;
	  var prevSplitterElementMinAvailableSpace;
	  var prevSplitterElementMaxSpaceReached = false;
	  var prevSplitterElementMinSpaceReached = false;
  
	  if (!oldValue) {
		oldValue = computedFlexBasis;
	  }
  
	  oldSizeValue = this.getValueInUnit(
		oldValue,
		targetUnit,
		availableSpace,
		computedUnit
	  );
	  newSizeValue = this.getValueInUnit(
		newValue,
		targetUnit,
		availableSpace,
		targetUnit
	  );
	  diffInSize = newSizeValue - oldSizeValue;
	  currentFinalValue = newSizeValue;
	  currentMaxSizeValue = this.getConstraintValue(
		currentSplitterElement,
		"lt-prop-max-size",
		targetUnit,
		availableSpace,
		Infinity
	  );
	  currentMinSizeValue = this.getConstraintValue(
		currentSplitterElement,
		"lt-prop-min-size",
		targetUnit,
		availableSpace,
		0
	  );
  
	  if (newSizeValue > currentMaxSizeValue) {
		currentFinalValue = currentMaxSizeValue;
		diffInSize = currentMaxSizeValue - oldSizeValue;
	  }
  
	  if (newSizeValue < currentMinSizeValue) {
		currentFinalValue = currentMinSizeValue;
		diffInSize = currentMinSizeValue - oldSizeValue;
	  }
  
	  diffForNextElement = diffInSize;
	  diffForPrevElement = diffInSize;
  
	  if (nextSplitterElement && prevSplitterElement) {
		diffForNextElement = diffInSize / 2;
		diffForPrevElement = diffInSize / 2;
	  }
  
	  if (nextSplitterElement) {
		var nextSplitterElementFlexBasis = this.getValueInUnit(
		  getComputedStyle(nextSplitterElement).flexBasis,
		  targetUnit,
		  availableSpace,
		  targetUnit
		);
  
		nextSplitterElementMaxSizeValue = this.getConstraintValue(
		  nextSplitterElement,
		  "lt-prop-max-size",
		  targetUnit,
		  availableSpace,
		  Infinity
		);
		nextSplitterElementMinSizeValue = this.getConstraintValue(
		  nextSplitterElement,
		  "lt-prop-min-size",
		  targetUnit,
		  availableSpace,
		  0
		);
		nextSplitterElementNewFlexBasis =
		  nextSplitterElementFlexBasis - diffForNextElement;
  
		if (nextSplitterElementNewFlexBasis > nextSplitterElementMaxSizeValue) {
		  nextSplitterElementMaxAvailableSpace =
			nextSplitterElementMaxSizeValue - nextSplitterElementFlexBasis;
		  nextSplitterElementNewFlexBasis =
			nextSplitterElementFlexBasis + nextSplitterElementMaxAvailableSpace;
		  remDiffInSizeAfterNextElementSizeChange =
			-1 * diffInSize - nextSplitterElementMaxAvailableSpace;
		  nextSplitterElementMaxSpaceReached = true;
		} else if (
		  nextSplitterElementNewFlexBasis < nextSplitterElementMinSizeValue
		) {
		  nextSplitterElementMinAvailableSpace =
			nextSplitterElementFlexBasis - nextSplitterElementMinSizeValue;
		  nextSplitterElementNewFlexBasis = nextSplitterElementMinSizeValue;
		  remDiffInSizeAfterNextElementSizeChange =
			diffInSize - nextSplitterElementMinAvailableSpace;
		  nextSplitterElementMinSpaceReached = true;
		} else {
		  remDiffInSizeAfterNextElementSizeChange = (-1 * diffInSize) / 2;
		}
	  }
  
	  if (remDiffInSizeAfterNextElementSizeChange) {
		if (nextSplitterElementMaxSpaceReached) {
		  diffForPrevElement = -1 * remDiffInSizeAfterNextElementSizeChange;
		} else if (nextSplitterElementMinSpaceReached) {
		  diffForPrevElement = remDiffInSizeAfterNextElementSizeChange;
		}
	  }
  
	  if (prevSplitterElement) {
		var prevSplitterElementFlexBasis = this.getValueInUnit(
		  getComputedStyle(prevSplitterElement).flexBasis,
		  targetUnit,
		  availableSpace,
		  targetUnit
		);
  
		prevSplitterElementMaxSizeValue = this.getConstraintValue(
		  prevSplitterElement,
		  "lt-prop-max-size",
		  targetUnit,
		  availableSpace,
		  Infinity
		);
		prevSplitterElementMinSizeValue = this.getConstraintValue(
		  prevSplitterElement,
		  "lt-prop-min-size",
		  targetUnit,
		  availableSpace,
		  0
		);
		prevSplitterElementNewFlexBasis =
		  prevSplitterElementFlexBasis - diffForPrevElement;
  
		if (prevSplitterElementNewFlexBasis > prevSplitterElementMaxSizeValue) {
		  prevSplitterElementMaxAvailableSpace =
			prevSplitterElementMaxSizeValue - prevSplitterElementFlexBasis;
		  prevSplitterElementNewFlexBasis = prevSplitterElementMaxSizeValue;
		  remDiffInSizeAfterPrevElementSizeChange =
			-1 * diffForPrevElement - prevSplitterElementMaxAvailableSpace;
		  if (remDiffInSizeAfterNextElementSizeChange) {
			remDiffInSizeAfterBothSideSizeChange =
			  remDiffInSizeAfterPrevElementSizeChange;
		  }
		  prevSplitterElementMaxSpaceReached = true;
		} else if (
		  prevSplitterElementNewFlexBasis < prevSplitterElementMinSizeValue
		) {
		  prevSplitterElementMinAvailableSpace =
			prevSplitterElementFlexBasis - prevSplitterElementMinSizeValue;
		  prevSplitterElementNewFlexBasis = prevSplitterElementMinSizeValue;
		  remDiffInSizeAfterPrevElementSizeChange =
			diffForPrevElement - prevSplitterElementMinAvailableSpace;
		  if (remDiffInSizeAfterNextElementSizeChange) {
			remDiffInSizeAfterBothSideSizeChange =
			  remDiffInSizeAfterPrevElementSizeChange;
		  }
		  prevSplitterElementMinSpaceReached = true;
		} else {
		  remDiffInSizeAfterPrevElementSizeChange = 0;
		  if (remDiffInSizeAfterNextElementSizeChange) {
			remDiffInSizeAfterBothSideSizeChange = 0;
		  }
		}
	  }
  
	  if (remDiffInSizeAfterBothSideSizeChange) {
		if (
		  nextSplitterElementMaxSpaceReached &&
		  prevSplitterElementMaxSpaceReached
		) {
		  currentFinalValue =
			currentFinalValue + remDiffInSizeAfterBothSideSizeChange;
		} else if (
		  nextSplitterElementMinSpaceReached &&
		  prevSplitterElementMinSpaceReached
		) {
		  currentFinalValue =
			currentFinalValue - remDiffInSizeAfterBothSideSizeChange;
		} else if (
		  !nextSplitterElementMaxSpaceReached &&
		  prevSplitterElementMaxSpaceReached
		) {
		  if (
			nextSplitterElementNewFlexBasis +
			  remDiffInSizeAfterBothSideSizeChange >
			nextSplitterElementMaxSizeValue
		  ) {
			nextSplitterElementMaxAvailableSpace =
			  nextSplitterElementMaxSizeValue - nextSplitterElementNewFlexBasis;
			nextSplitterElementNewFlexBasis = nextSplitterElementMaxSizeValue;
			currentFinalValue =
			  currentFinalValue +
			  (remDiffInSizeAfterBothSideSizeChange -
				nextSplitterElementMaxAvailableSpace);
		  } else {
			nextSplitterElementNewFlexBasis =
			  nextSplitterElementNewFlexBasis +
			  remDiffInSizeAfterBothSideSizeChange;
		  }
		} else if (
		  !nextSplitterElementMinSpaceReached &&
		  prevSplitterElementMinSpaceReached
		) {
		  if (
			nextSplitterElementNewFlexBasis -
			  remDiffInSizeAfterBothSideSizeChange <
			nextSplitterElementMinSizeValue
		  ) {
			nextSplitterElementMinAvailableSpace =
			  nextSplitterElementNewFlexBasis - nextSplitterElementMinSizeValue;
			nextSplitterElementNewFlexBasis = nextSplitterElementMinSizeValue;
			currentFinalValue =
			  currentFinalValue -
			  (remDiffInSizeAfterBothSideSizeChange -
				nextSplitterElementMinAvailableSpace);
		  } else {
			nextSplitterElementNewFlexBasis =
			  nextSplitterElementNewFlexBasis -
			  remDiffInSizeAfterBothSideSizeChange;
		  }
		}
	  } else if (
		!prevSplitterElement &&
		remDiffInSizeAfterNextElementSizeChange &&
		(nextSplitterElementMaxSpaceReached || nextSplitterElementMinSpaceReached)
	  ) {
		if (nextSplitterElementMaxSpaceReached) {
		  currentFinalValue =
			currentFinalValue + remDiffInSizeAfterNextElementSizeChange;
		} else if (nextSplitterElementMinSpaceReached) {
		  currentFinalValue =
			currentFinalValue - remDiffInSizeAfterNextElementSizeChange;
		}
	  } else if (
		!nextSplitterElement &&
		remDiffInSizeAfterPrevElementSizeChange &&
		(prevSplitterElementMaxSpaceReached || prevSplitterElementMinSpaceReached)
	  ) {
		if (prevSplitterElementMaxSpaceReached) {
		  currentFinalValue =
			currentFinalValue + remDiffInSizeAfterPrevElementSizeChange;
		} else if (prevSplitterElementMinSpaceReached) {
		  currentFinalValue =
			currentFinalValue - remDiffInSizeAfterPrevElementSizeChange;
		}
	  }
  
	  if (nextSplitterElement) {
		nextSplitterElement.style.flexBasis = this.formatValue(
		  nextSplitterElementNewFlexBasis,
		  targetUnit
		);
		if (nextSplitterElement.getAttribute("lt-prop-size")) {
		  nextSplitterElement.classList.add(config.observerClass);
		  nextSplitterElement.setAttribute(
			"lt-prop-size",
			this.formatValue(nextSplitterElementNewFlexBasis, targetUnit)
		  );
		}
	  }
  
	  if (prevSplitterElement) {
		prevSplitterElement.style.flexBasis = this.formatValue(
		  prevSplitterElementNewFlexBasis,
		  targetUnit
		);
		if (prevSplitterElement.getAttribute("lt-prop-size")) {
		  prevSplitterElement.classList.add(config.observerClass);
		  prevSplitterElement.setAttribute(
			"lt-prop-size",
			this.formatValue(prevSplitterElementNewFlexBasis, targetUnit)
		  );
		}
	  }
  
	  currentSplitterElement.classList.add(config.observerClass);
	  currentSplitterElement.setAttribute(
		"lt-prop-size",
		this.formatValue(currentFinalValue, targetUnit)
	  );
	  currentSplitterElement.style.flexBasis = this.formatValue(
		currentFinalValue,
		targetUnit
	  );
	},
	init: function () {
	  var splitterComponent = this;
  
	  this.$node.resize = function (element, size) {
		var currentElement = element;
		var elementTag;
		var handleTag;
		var dimensionProperty;
		var observerClass;
  
		if (element.tagName === "LYTE-ROW-ELEMENT") {
		  if (
			$L(element).closest("lyte-row-splitter").find("lyte-row-element")
			  .length < 2
		  ) {
			return;
		  }
		  elementTag = "lyte-row-element";
		  handleTag = "lyte-row-handle";
		  dimensionProperty = "height";
		  observerClass = "lyteSplitterRowSizePreventObserver";
		  var nextElement = $L(element).nextAll("lyte-row-element").first()[0];
		  if (!nextElement) {
			nextElement = $L(element).prevAll("lyte-row-element").first()[0];
		  }
		} else if (element.tagName === "LYTE-COLUMN-ELEMENT") {
		  if (
			$L(element)
			  .closest("lyte-column-splitter")
			  .find("lyte-column-element").length < 2
		  ) {
			return;
		  }
		  elementTag = "lyte-column-element";
		  handleTag = "lyte-column-handle";
		  dimensionProperty = "width";
		  observerClass = "lyteSplitterColSizePreventObserver";
		  var nextElement = $L(element).nextAll("lyte-column-element").first()[0];
		  if (!nextElement) {
			nextElement = $L(element).prevAll("lyte-column-element").first()[0];
		  }
		}
  
		if (
		  getComputedStyle(currentElement).flexBasis === "auto" ||
		  getComputedStyle(nextElement).flexBasis === "auto"
		) {
		  splitterComponent.initializeContainerSizes(
			currentElement.parentElement,
			elementTag,
			handleTag,
			dimensionProperty
		  );
		}
  
		var availableSpace = splitterComponent.getAvailableSpace(
		  currentElement.parentElement,
		  handleTag,
		  dimensionProperty
		);
		var targetUnit = splitterComponent.parseUnit(
		  size,
		  splitterComponent.parseUnit(
			getComputedStyle(currentElement).flexBasis,
			splitterComponent.getDefaultUnit(currentElement)
		  )
		);
		var currentBasis = splitterComponent.getValueInUnit(
		  getComputedStyle(currentElement).flexBasis,
		  targetUnit,
		  availableSpace,
		  targetUnit
		);
		var nextBasis = splitterComponent.getValueInUnit(
		  getComputedStyle(nextElement).flexBasis,
		  targetUnit,
		  availableSpace,
		  targetUnit
		);
		var pairAvailableSpace = currentBasis + nextBasis;
		var currentMinSize = splitterComponent.getConstraintValue(
		  currentElement,
		  "lt-prop-min-size",
		  targetUnit,
		  availableSpace,
		  0
		);
		var nextMinSize = splitterComponent.getConstraintValue(
		  nextElement,
		  "lt-prop-min-size",
		  targetUnit,
		  availableSpace,
		  0
		);
		var currentMaxSize = splitterComponent.getConstraintValue(
		  currentElement,
		  "lt-prop-max-size",
		  targetUnit,
		  availableSpace,
		  pairAvailableSpace
		);
		var nextMaxSize = splitterComponent.getConstraintValue(
		  nextElement,
		  "lt-prop-max-size",
		  targetUnit,
		  availableSpace,
		  pairAvailableSpace
		);
		var allowedCurrentMin = Math.max(
		  currentMinSize,
		  pairAvailableSpace - nextMaxSize
		);
		var allowedCurrentMax = Math.min(
		  currentMaxSize,
		  pairAvailableSpace - nextMinSize
		);
		var requestedSize = splitterComponent.getValueInUnit(
		  size,
		  targetUnit,
		  availableSpace,
		  targetUnit
		);
		var currentFinalValue = Math.min(
		  Math.max(requestedSize, allowedCurrentMin),
		  allowedCurrentMax
		);
		var nextFinalValue = pairAvailableSpace - currentFinalValue;
  
		splitterComponent.setSize(
		  currentElement,
		  currentFinalValue,
		  targetUnit,
		  observerClass,
		  true
		);
		splitterComponent.setSize(
		  nextElement,
		  nextFinalValue,
		  targetUnit,
		  observerClass,
		  true
		);
	  };
	  this.$node.toggleResize = function (element, bool) {
		if (element.tagName === "LYTE-ROW-ELEMENT") {
		  if (bool) {
			if (element.nextSibling.tagName !== "LYTE-ROW-HANDLE") {
			  var currentParent = element.parentElement;
			  var rowHandle = document.createElement("LYTE-ROW-HANDLE");
			  currentParent.insertBefore(rowHandle, element.nextSibling);
			}
		  } else {
			if (element.nextElementSibling.tagName === "LYTE-ROW-HANDLE") {
			  element.nextElementSibling.remove();
			}
		  }
		} else if (element.tagName === "LYTE-COLUMN-ELEMENT") {
		  if (bool) {
			if (element.nextSibling.tagName !== "LYTE-COLUMN-HANDLE") {
			  var currentParent = element.parentElement;
			  var rowHandle = document.createElement("LYTE-COLUMN-HANDLE");
			  currentParent.insertBefore(rowHandle, element.nextSibling);
			}
		  } else {
			if (element.nextElementSibling.tagName === "LYTE-COLUMN-HANDLE") {
			  element.nextElementSibling.remove();
			}
		  }
		}
	  };
	}
  });
  
  /**
   * @customElement lyte-row-splitter
   */
  
  if (!_lyteUiUtils.registeredCustomElements["lyte-row-splitter"]) {
	_lyteUiUtils.registeredCustomElements["lyte-row-splitter"] = true;
  
	Lyte.createCustomElement("lyte-row-splitter", {
	  constructor: function () {},
	  static: {
		observedAttributes: {
		  /* disable async function */
		  get: function () {
			return [];
		  }
		}
	  }
	});
  }
  
  /**
   * @customElement lyte-column-splitter
   */
  
  if (!_lyteUiUtils.registeredCustomElements["lyte-column-splitter"]) {
	_lyteUiUtils.registeredCustomElements["lyte-column-splitter"] = true;
  
	Lyte.createCustomElement("lyte-column-splitter", {
	  constructor: function () {
		var comp = $L(this).closest("lyte-splitter")[0];
		var unit = comp.getData().ltPropUnit;
		if (unit === "percent" || unit === "%") {
		  $L(this).data().totalAvailableSpace = 100;
		} else if (unit === "pixel" || unit === "px") {
		  $L(this).data().totalAvailableSpace =
			this.getBoundingClientRect().width;
		}
	  },
	  connectedCallback: function () {},
	  static: {
		observedAttributes: {
		  /* disable async function */
		  get: function () {
			return [];
		  }
		}
	  }
	});
  }
  
  /**
   * @customElement lyte-row-element
   */
  
  if (!_lyteUiUtils.registeredCustomElements["lyte-row-element"]) {
	_lyteUiUtils.registeredCustomElements["lyte-row-element"] = true;
  
	Lyte.createCustomElement("lyte-row-element", {
	  constructor: function () {
		var splitterRow = $L(this).closest("lyte-row-splitter").get(0);
		var splitterComponent = $L(this).closest("lyte-splitter")[0].component;
  
		var currentParent = this.parentElement;
		var lyteRowElementsAr = splitterComponent.getDirectChildren(
		  currentParent,
		  "lyte-row-element"
		);
		var lastRowElement = lyteRowElementsAr[lyteRowElementsAr.length - 1];
  
		var currentIndex = lyteRowElementsAr.indexOf(this);
  
		if (this.hasAttribute("lt-prop-size")) {
		  this.classList.add("lyteSplitterRowSizePreventObserver");
		}
		if (
		  !(lastRowElement == this) &&
		  this.getAttribute("lt-prop-resize") !== "false"
		) {
		  if (lyteRowElementsAr[currentIndex + 1]) {
			if (
			  lyteRowElementsAr[currentIndex + 1].getAttribute(
				"lt-prop-resize"
			  ) !== "false"
			) {
			  var rowHandle = document.createElement("LYTE-ROW-HANDLE");
			  currentParent.insertBefore(rowHandle, this.nextSibling);
			}
		  }
		}
		if (lastRowElement == this) {
		  splitterComponent.initializeContainerSizes(
			splitterRow,
			"lyte-row-element",
			"lyte-row-handle",
			"height"
		  );
		}
	  },
	  connectedCallback: function () {
		this.fromMouse = false;
	  },
	  static: {
		observedAttributes: {
		  /* disable async function */
		  get: function () {
			return ["lt-prop-size"];
		  }
		}
	  },
	  updateSizeValue: function (oldValue, newValue) {
		var splitterComponent = $L(this).closest("lyte-splitter")[0].component;
  
		splitterComponent.updateObservedSize(this, oldValue, newValue, {
		  elementTag: "lyte-row-element",
		  handleTag: "lyte-row-handle",
		  dimensionProperty: "height",
		  observerClass: "lyteSplitterRowSizePreventObserver",
		});
	  },
	  attributeChangedCallback: function (attributeName, oldValue, newValue) {
		if (attributeName == "lt-prop-size") {
		  this.updateSizeValue(oldValue, newValue);
		}
	  }
	});
  }
  
  /**
   * @customElement lyte-column-element
   */
  
  if (!_lyteUiUtils.registeredCustomElements["lyte-column-element"]) {
	_lyteUiUtils.registeredCustomElements["lyte-column-element"] = true;
  
	Lyte.createCustomElement("lyte-column-element", {
	  constructor: function () {
		var splitterColumn = $L(this).closest("lyte-column-splitter").get(0);
		var splitterComponent = $L(this).closest("lyte-splitter")[0].component;
  
		var currentParent = this.parentElement;
		var lyteColumnElementsAr = splitterComponent.getDirectChildren(
		  currentParent,
		  "lyte-column-element"
		);
		var lastColumnElement =
		  lyteColumnElementsAr[lyteColumnElementsAr.length - 1];
  
		var currentIndex = lyteColumnElementsAr.indexOf(this);
  
		if (this.hasAttribute("lt-prop-size")) {
		  this.classList.add("lyteSplitterColSizePreventObserver");
		}
		if (
		  !(lastColumnElement == this) &&
		  this.getAttribute("lt-prop-resize") !== "false"
		) {
		  if (lyteColumnElementsAr[currentIndex + 1]) {
			if (
			  lyteColumnElementsAr[currentIndex + 1].getAttribute(
				"lt-prop-resize"
			  ) !== "false"
			) {
			  var columnHandle = document.createElement("LYTE-COLUMN-HANDLE");
			  currentParent.insertBefore(columnHandle, this.nextSibling);
			}
		  }
		}
		if (lastColumnElement == this) {
		  splitterComponent.initializeContainerSizes(
			splitterColumn,
			"lyte-column-element",
			"lyte-column-handle",
			"width"
		  );
		}
	  },
	  connectedCallback: function () {},
	  static: {
		observedAttributes: {
		  /* disable async function */
		  get: function () {
			return ["lt-prop-size"];
		  }
		}
	  },
	  updateSizeValue: function (oldValue, newValue) {
		var splitterComponent = $L(this).closest("lyte-splitter")[0].component;
  
		splitterComponent.updateObservedSize(this, oldValue, newValue, {
		  elementTag: "lyte-column-element",
		  handleTag: "lyte-column-handle",
		  dimensionProperty: "width",
		  observerClass: "lyteSplitterColSizePreventObserver",
		});
	  },
	  attributeChangedCallback: function (attributeName, oldValue, newValue) {
		if (attributeName == "lt-prop-size") {
		  this.updateSizeValue(oldValue, newValue);
		}
	  }
	});
  }
  
  /**
   * @customElement lyte-row-handle
   */
  
  if (!_lyteUiUtils.registeredCustomElements["lyte-row-handle"]) {
	_lyteUiUtils.registeredCustomElements["lyte-row-handle"] = true;
  
	Lyte.createCustomElement("lyte-row-handle", {
	  connectedCallback: function () {
		if (!$L(this).find(".rowHandleIcon")[0]) {
		  var rowHandleIcon = document.createElement("DIV");
		  rowHandleIcon.setAttribute("class", "rowHandleIcon");
		  this.appendChild(rowHandleIcon);
		}
	  },
	  constructor: function () {
		var lyteRowRe = this;
		var currentParent,
		  currentIndex,
		  prevSplitterRow,
		  nextSplitterRow,
		  currentIndex;
		var oldClientY;
		var prevSplitterRowBasis;
		var nextSplitterRowBasis;
		var splitterElement;
		var splitterComponent;
		var prevEleMinSize = 0;
		var nextEleMinSize = 0;
		var prevEleMaxSize = 0;
		var nextEleMaxSize = 0;
		var prevFlexValues = {};
		var nextFlexValues = {};
		var splitterUnit = "px";
		var allRowElements;
		var availableSpace = 0;
		var pairAvailableSpace = 0;
  
		function setPrevRowVals(val, unit) {
		  if (val < 0) {
			return;
		  }
		  splitterComponent.setSize(
			prevSplitterRow,
			val,
			unit,
			"lyteSplitterRowSizePreventObserver",
			true
		  );
		}
		function setNextRowVals(val, unit) {
		  if (val < 0) {
			return;
		  }
		  splitterComponent.setSize(
			nextSplitterRow,
			val,
			unit,
			"lyteSplitterRowSizePreventObserver",
			true
		  );
		}
		function clampValue(value, min, max) {
		  return Math.min(Math.max(value, min), max);
		}
		function updateRowPair(prevValue, nextValue) {
		  setPrevRowVals(prevValue, splitterUnit);
		  setNextRowVals(nextValue, splitterUnit);
		  prevFlexValues.value = prevValue;
		  nextFlexValues.value = nextValue;
		  $L(prevSplitterRow).data("flexValues", prevFlexValues);
		  $L(nextSplitterRow).data("flexValues", nextFlexValues);
		}
  
		lyteRowRe.addEventListener("mousedown", resizeFun);
		function resizeFun(event) {
		  lyteRowRe.classList.add("splitResizing");
  
		  splitterElement = $L(this).closest("lyte-splitter").get(0);
		  splitterComponent = splitterElement.component;
  
		  if (splitterElement.getMethods("onResizeStart")) {
			splitterComponent.executeMethod("onResizeStart");
		  }
  
		  currentParent = lyteRowRe.parentElement;
		  var childArray = Object.keys(currentParent.children).map(function (e) {
			return currentParent.children[e];
		  });
		  currentIndex = childArray.indexOf(lyteRowRe);
		  prevSplitterRow = childArray[currentIndex - 1];
		  nextSplitterRow = childArray[currentIndex + 1];
		  allRowElements = $L(currentParent).children("lyte-row-element");
		  if (
			getComputedStyle(prevSplitterRow).flexBasis === "auto" ||
			getComputedStyle(nextSplitterRow).flexBasis === "auto"
		  ) {
			splitterComponent.initializeContainerSizes(
			  currentParent,
			  "lyte-row-element",
			  "lyte-row-handle",
			  "height"
			);
		  }
		  oldClientY = event.clientY;
		  allRowElements.css("flexGrow", 0);
		  prevSplitterRow.style.flexGrow = nextSplitterRow.style.flexGrow = 0;
		  availableSpace = splitterComponent.getAvailableSpace(
			currentParent,
			"lyte-row-handle",
			"height"
		  );
		  splitterUnit = splitterComponent.parseUnit(
			getComputedStyle(prevSplitterRow).flexBasis,
			splitterComponent.parseUnit(
			  getComputedStyle(nextSplitterRow).flexBasis,
			  splitterComponent.getDefaultUnit(currentParent)
			)
		  );
		  prevSplitterRowBasis = splitterComponent.getValueInUnit(
			getComputedStyle(prevSplitterRow).flexBasis,
			splitterUnit,
			availableSpace,
			splitterUnit
		  );
		  nextSplitterRowBasis = splitterComponent.getValueInUnit(
			getComputedStyle(nextSplitterRow).flexBasis,
			splitterUnit,
			availableSpace,
			splitterUnit
		  );
		  pairAvailableSpace = prevSplitterRowBasis + nextSplitterRowBasis;
		  prevEleMinSize = splitterComponent.getConstraintValue(
			prevSplitterRow,
			"lt-prop-min-size",
			splitterUnit,
			availableSpace,
			0
		  );
		  nextEleMinSize = splitterComponent.getConstraintValue(
			nextSplitterRow,
			"lt-prop-min-size",
			splitterUnit,
			availableSpace,
			0
		  );
		  prevEleMaxSize = splitterComponent.getConstraintValue(
			prevSplitterRow,
			"lt-prop-max-size",
			splitterUnit,
			availableSpace,
			pairAvailableSpace
		  );
		  nextEleMaxSize = splitterComponent.getConstraintValue(
			nextSplitterRow,
			"lt-prop-max-size",
			splitterUnit,
			availableSpace,
			pairAvailableSpace
		  );
		  if (!$L(prevSplitterRow).data("flexValues")) {
			prevFlexValues = {
			  value: getComputedStyle(prevSplitterRow).flexBasis
			};
		  }
		  if (!$L(nextSplitterRow).data("flexValues")) {
			nextFlexValues = {
			  value: getComputedStyle(nextSplitterRow).flexBasis
			};
		  }
		  $L(prevSplitterRow).data("flexValues", prevFlexValues);
		  $L(nextSplitterRow).data("flexValues", nextFlexValues);
  
		  window.addEventListener("mousemove", adjustFun);
		  window.addEventListener("mouseup", removeFun);
		}
		function adjustFun(event) {
		  var clientYchange = oldClientY - event.clientY;
		  var sizeDiff =
			splitterUnit === "px"
			  ? clientYchange
			  : (clientYchange / availableSpace) * 100;
		  var allowedPrevMin = Math.max(
			prevEleMinSize,
			pairAvailableSpace - nextEleMaxSize
		  );
		  var allowedPrevMax = Math.min(
			prevEleMaxSize,
			pairAvailableSpace - nextEleMinSize
		  );
		  var newPrevValue;
		  var newNextValue;
  
		  if (allowedPrevMin > allowedPrevMax) {
			newPrevValue = clampValue(
			  prevSplitterRowBasis,
			  0,
			  pairAvailableSpace
			);
			newNextValue = pairAvailableSpace - newPrevValue;
			updateRowPair(newPrevValue, newNextValue);
			return;
		  }
  
		  newPrevValue = clampValue(
			prevSplitterRowBasis - sizeDiff,
			allowedPrevMin,
			allowedPrevMax
		  );
		  newNextValue = pairAvailableSpace - newPrevValue;
		  updateRowPair(newPrevValue, newNextValue);
		}
		function removeFun() {
		  // lyteRowRe.style.background = "#ddd";
		  lyteRowRe.classList.remove("splitResizing");
		  window.removeEventListener("mousemove", adjustFun);
		  window.removeEventListener("mouseup", removeFun);
		  var prevId = prevSplitterRow.getAttribute("lt-prop-splitter-id");
		  var nextId = nextSplitterRow.getAttribute("lt-prop-splitter-id");
  
		  var returnData = {};
		  returnData[prevId] = {
			element: prevSplitterRow,
			size: prevSplitterRow.getAttribute("lt-prop-size")
		  };
		  returnData[nextId] = {
			element: nextSplitterRow,
			size: nextSplitterRow.getAttribute("lt-prop-size")
		  };
  
		  if (splitterElement.getMethods("onResizeEnd")) {
			splitterComponent.executeMethod("onResizeEnd", returnData);
		  }
		}
	  },
	  static: {
		observedAttributes: {
		  /* disable async function */
		  get: function () {
			return [];
		  }
		}
	  }
	});
  }
  
  /**
   * @customElement lyte-column-handle
   */
  
  if (!_lyteUiUtils.registeredCustomElements["lyte-column-handle"]) {
	_lyteUiUtils.registeredCustomElements["lyte-column-handle"] = true;
  
	Lyte.createCustomElement("lyte-column-handle", {
	  connectedCallback: function () {
		if (!$L(this).find(".columnHandleIcon")[0]) {
		  var columnHandleIcon = document.createElement("DIV");
		  columnHandleIcon.setAttribute("class", "columnHandleIcon");
		  this.appendChild(columnHandleIcon);
		}
	  },
	  constructor: function () {
		var lyteColRe = this;
		var currentParent,
		  currentIndex,
		  prevSplitterCol,
		  nextSplitterCol,
		  currentIndex;
		var oldClientX;
		var prevSplitterColBasis;
		var nextSplitterColBasis;
		var splitterElement;
		var splitterComponent;
		var prevEleMinSize = 0;
		var nextEleMinSize = 0;
		var prevEleMaxSize = 0;
		var nextEleMaxSize = 0;
		var prevFlexValues = {};
		var nextFlexValues = {};
		var splitterUnit = "px";
		var allColumnElements;
		var availableSpace = 0;
		var pairAvailableSpace = 0;
  
		function setPrevColVals(val, unit) {
		  // console.log(prevEleMaxSize , prevEleMinSize);
		  if (val < 0) {
			return;
		  }
		  splitterComponent.setSize(
			prevSplitterCol,
			val,
			unit,
			"lyteSplitterColSizePreventObserver",
			true
		  );
		}
		function setNextColVals(val, unit) {
		  // console.log(nextEleMaxSize , nextEleMinSize);
		  if (val < 0) {
			return;
		  }
		  splitterComponent.setSize(
			nextSplitterCol,
			val,
			unit,
			"lyteSplitterColSizePreventObserver",
			true
		  );
		}
		function clampValue(value, min, max) {
		  return Math.min(Math.max(value, min), max);
		}
		function updateColumnPair(prevValue, nextValue) {
		  setPrevColVals(prevValue, splitterUnit);
		  setNextColVals(nextValue, splitterUnit);
		  prevFlexValues.value = prevValue;
		  nextFlexValues.value = nextValue;
		  $L(prevSplitterCol).data("flexValues", prevFlexValues);
		  $L(nextSplitterCol).data("flexValues", nextFlexValues);
		}
  
		lyteColRe.addEventListener("mousedown", resizeFun);
		function resizeFun(event) {
		  lyteColRe.classList.add("splitResizing");
  
		  splitterElement = $L(lyteColRe).closest("lyte-splitter").get(0);
		  splitterComponent = splitterElement.component;
  
		  if (splitterElement.getMethods("onResizeStart")) {
			splitterComponent.executeMethod("onResizeStart");
		  }
		  currentParent = lyteColRe.parentElement;
		  var childArray = Object.keys(currentParent.children).map(function (e) {
			return currentParent.children[e];
		  });
		  currentIndex = childArray.indexOf(lyteColRe);
		  prevSplitterCol = childArray[currentIndex - 1];
		  nextSplitterCol = childArray[currentIndex + 1];
		  if (_lyteUiUtils.getRTL()) {
			prevSplitterCol = childArray[currentIndex + 1];
			nextSplitterCol = childArray[currentIndex - 1];
		  }
		  allColumnElements = $L(currentParent).children("lyte-column-element");
		  if (
			getComputedStyle(prevSplitterCol).flexBasis === "auto" ||
			getComputedStyle(nextSplitterCol).flexBasis === "auto"
		  ) {
			splitterComponent.initializeContainerSizes(
			  currentParent,
			  "lyte-column-element",
			  "lyte-column-handle",
			  "width"
			);
		  }
		  oldClientX = event.clientX;
		  allColumnElements.css("flexGrow", 0);
		  prevSplitterCol.style.flexGrow = nextSplitterCol.style.flexGrow = 0;
		  availableSpace = splitterComponent.getAvailableSpace(
			currentParent,
			"lyte-column-handle",
			"width"
		  );
		  splitterUnit = splitterComponent.parseUnit(
			getComputedStyle(prevSplitterCol).flexBasis,
			splitterComponent.parseUnit(
			  getComputedStyle(nextSplitterCol).flexBasis,
			  splitterComponent.getDefaultUnit(currentParent)
			)
		  );
		  prevSplitterColBasis = splitterComponent.getValueInUnit(
			getComputedStyle(prevSplitterCol).flexBasis,
			splitterUnit,
			availableSpace,
			splitterUnit
		  );
		  nextSplitterColBasis = splitterComponent.getValueInUnit(
			getComputedStyle(nextSplitterCol).flexBasis,
			splitterUnit,
			availableSpace,
			splitterUnit
		  );
		  pairAvailableSpace = prevSplitterColBasis + nextSplitterColBasis;
		  prevEleMinSize = splitterComponent.getConstraintValue(
			prevSplitterCol,
			"lt-prop-min-size",
			splitterUnit,
			availableSpace,
			0
		  );
		  nextEleMinSize = splitterComponent.getConstraintValue(
			nextSplitterCol,
			"lt-prop-min-size",
			splitterUnit,
			availableSpace,
			0
		  );
		  prevEleMaxSize = splitterComponent.getConstraintValue(
			prevSplitterCol,
			"lt-prop-max-size",
			splitterUnit,
			availableSpace,
			pairAvailableSpace
		  );
		  nextEleMaxSize = splitterComponent.getConstraintValue(
			nextSplitterCol,
			"lt-prop-max-size",
			splitterUnit,
			availableSpace,
			pairAvailableSpace
		  );
		  if (!$L(prevSplitterCol).data("flexValues")) {
			prevFlexValues = {
			  value: getComputedStyle(prevSplitterCol).flexBasis
			};
		  }
		  if (!$L(nextSplitterCol).data("flexValues")) {
			nextFlexValues = {
			  value: getComputedStyle(nextSplitterCol).flexBasis
			};
		  }
		  $L(prevSplitterCol).data("flexValues", prevFlexValues);
		  $L(nextSplitterCol).data("flexValues", nextFlexValues);
  
		  window.addEventListener("mousemove", adjustFun);
		  window.addEventListener("mouseup", removeFun);
		}
		function adjustFun(event) {
		  var clientXchange = oldClientX - event.clientX;
		  var sizeDiff =
			splitterUnit === "px"
			  ? clientXchange
			  : (clientXchange / availableSpace) * 100;
		  var allowedPrevMin = Math.max(
			prevEleMinSize,
			pairAvailableSpace - nextEleMaxSize
		  );
		  var allowedPrevMax = Math.min(
			prevEleMaxSize,
			pairAvailableSpace - nextEleMinSize
		  );
		  var newPrevValue;
		  var newNextValue;
  
		  if (allowedPrevMin > allowedPrevMax) {
			newPrevValue = clampValue(
			  prevSplitterColBasis,
			  0,
			  pairAvailableSpace
			);
			newNextValue = pairAvailableSpace - newPrevValue;
			updateColumnPair(newPrevValue, newNextValue);
			return;
		  }
  
		  newPrevValue = clampValue(
			prevSplitterColBasis - sizeDiff,
			allowedPrevMin,
			allowedPrevMax
		  );
		  newNextValue = pairAvailableSpace - newPrevValue;
		  updateColumnPair(newPrevValue, newNextValue);
		}
		function removeFun() {
		  lyteColRe.classList.remove("splitResizing");
		  // lyteColRe.style.background = "#ddd";
		  // lyteColRe.children[0].style.background = "black";
		  window.removeEventListener("mousemove", adjustFun);
		  window.removeEventListener("mouseup", removeFun);
  
		  var prevId = prevSplitterCol.getAttribute("lt-prop-splitter-id");
		  var nextId = nextSplitterCol.getAttribute("lt-prop-splitter-id");
  
		  var returnData = {};
		  returnData[prevId] = {
			element: prevSplitterCol,
			size: prevSplitterCol.getAttribute("lt-prop-size")
		  };
		  returnData[nextId] = {
			element: nextSplitterCol,
			size: nextSplitterCol.getAttribute("lt-prop-size")
		  };
  
		  if (splitterElement.getMethods("onResizeEnd")) {
			splitterComponent.executeMethod("onResizeEnd", returnData);
		  }
		}
	  },
	  static: {
		observedAttributes: {
		  /* disable async function */
		  get: function () {
			return [];
		  }
		}
	  }
	});
  }
  
  /**
   * @syntax yielded
   *	 <lyte-splitter>
   *	     <template is="registerYield" yield-name="splitter">
   *	       <lyte-column-splitter>
   *	         <lyte-column-element>
   *	           <lyte-row-splitter>
   *	             <lyte-row-element>
   *	               <lyte-column-splitter>
   *	                 <lyte-column-element>C1</lyte-column-element>
   *	               </lyte-column-splitter>
   *	             </lyte-row-element>
   *	             <lyte-row-element>R2</lyte-row-element>
   *	             <lyte-row-element>
   *	               <lyte-column-splitter>
   *	                 <lyte-column-element>
   *	                   <lyte-row-splitter>
   *	                     <lyte-row-element>R1</lyte-row-element>
   *	                   </lyte-row-splitter>
   *	                 </lyte-column-element>
   *	                 <lyte-column-element>C2</lyte-column-element>
   *	               </lyte-column-splitter>
   *	             </lyte-row-element>
   *	           </lyte-row-splitter>
   *	         </lyte-column-element>
   *	         <lyte-column-element>
   *	           <lyte-column-splitter>
   *	             <lyte-column-element>
   *	               <lyte-row-splitter>
   *	                 <lyte-row-element>
   *	                   <lyte-column-splitter>
   *	                     <lyte-column-element>C1</lyte-column-element>
   *	                   </lyte-column-splitter>
   *	                 </lyte-row-element>
   *	                 <lyte-row-element>R2</lyte-row-element>
   *	               </lyte-row-splitter>
   *	             </lyte-column-element>
   *	             <lyte-column-element>C2</lyte-column-element>
   *	             <lyte-column-element>
   *	               <lyte-row-splitter>
   *	                 <lyte-row-element>R1</lyte-row-element>
   *	               </lyte-row-splitter>
   *	             </lyte-column-element>
   *	           </lyte-column-splitter>
   *	         </lyte-column-element>
   *	       </lyte-column-splitter>
   *	     </template>
   *	   </lyte-splitter>
   */
  
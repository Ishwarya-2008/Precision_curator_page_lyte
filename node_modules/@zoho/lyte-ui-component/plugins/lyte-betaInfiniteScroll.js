// IIFE (Immediately Invoked Function Expression) to avoid polluting global scope
(function () {
  // Check if lyteDomObj exists before proceeding
  if (!lyteDomObj) {
    return;
  }

  // No-operation function used as default for optional callbacks
  function noop() {}

  // Utility function to extract keys from an object as an array
  function toArrayKeys(obj) {
    return obj ? Object.keys(obj) : [];
  }

  function hasOwn(obj, key) {
    return !!obj && Object.prototype.hasOwnProperty.call(obj, key);
  }

  function isObjectOfObjects(input) {
    return !!input && typeof input === "object" && !Array.isArray(input);
  }

  function normalizeDataMap(input, allowArray) {
    if (Array.isArray(input)) {
      if (!allowArray) {
        return null;
      }
      var mapped = {};
      for (var i = 0; i < input.length; i++) {
        var row = input[i];
        mapped[i] = isObjectOfObjects(row) ? row : {};
      }
      return mapped;
    }

    if (isObjectOfObjects(input)) {
      return input;
    }

    return {};
  }

  function buildDataMeta(dataMap) {
    var rowKeys = toArrayKeys(dataMap);
    var colKeys = [];
    var rowColKeys = {};
    var seen = {};

    for (var i = 0; i < rowKeys.length; i++) {
      var rKey = rowKeys[i];
      var cols = toArrayKeys(dataMap[rKey]);
      rowColKeys[rKey] = cols;
      for (var j = 0; j < cols.length; j++) {
        var cKey = cols[j];
        if (!seen[cKey]) {
          seen[cKey] = true;
          colKeys.push(cKey);
        }
      }
    }

    return {
      rowKeys: rowKeys,
      colKeys: colKeys,
      rowColKeys: rowColKeys
    };
  }

  // Modulo function that handles negative numbers correctly
  // Used for wrapping/looping in infinite scroll scenarios
  function mod(n, m) {
    return ((n % m) + m) % m;
  }

  // Main plugin method attached to lyteDomObj prototype
  // Implements a 2D infinite scroll with virtual scrolling for large datasets
  lyteDomObj.prototype.betaInfiniteScroll = function (param) {
    // Get the container element (first element in the collection)
    var container = this[0];
    if (!container) {
      return;
    }

    // Handle destroy command to clean up all event listeners and DOM modifications
    if (param === "destroy" || param === "Destroy") {
      // Retrieve the state object stored on the container
      var prev = container._lyteTestInfinite2D;
      if (prev) {
        // Remove scroll event listener
        if (prev.onScroll) {
          container.removeEventListener("scroll", prev.onScroll);
        }
        // Cancel any pending animation frame
        if (prev.rafId) {
          cancelAnimationFrame(prev.rafId);
        }
        // Clear scroll stop detection timer
        if (prev.scrollTimer) {
          clearTimeout(prev.scrollTimer);
        }
        // Remove window resize handler
        if (prev.resizeHandler) {
          window.removeEventListener("resize", prev.resizeHandler);
        }
        // Remove the spacer element from DOM
        if (prev.spacer && prev.spacer.parentNode) {
          prev.spacer.parentNode.removeChild(prev.spacer);
        }
        // Delete the state object
        delete container._lyteTestInfinite2D;
      }
      // Remove public API methods from container
      if (container.scrollToCell) {
        delete container.scrollToCell;
      }
      if (container.rePopulate) {
        delete container.rePopulate;
      }
      return;
    }

    // Initialize params object if not provided
    param = param || {};

    // Buffer settings: extra rows/columns rendered outside viewport for smooth scrolling
    var bufferRows = typeof param.bufferRows === "number" ? param.bufferRows : 2;
    var bufferCols = typeof param.bufferCols === "number" ? param.bufferCols : 2;
    var startAtZero = param.startAtZero !== false;
    var rowScroll = param.rowScroll !== false;
    var columnScroll = param.columnScroll !== false;
    var strict2DVirtualization = rowScroll && columnScroll;
    var rowOnlyMode = !columnScroll;
    var colOnlyMode = columnScroll && !rowScroll;

    // Extract data structure.
    // Strict mode (both-axis virtualization): dataMap must be object-of-objects.
    // Single-axis mode: dataMap can be object-of-objects or array-of-objects.
    var dataMap = normalizeDataMap(param.dataMap || {}, !strict2DVirtualization);
    if (dataMap === null) {
      console.error("betaInfiniteScroll: dataMap must be an object-of-objects when both rowScroll and columnScroll are enabled.");
      return;
    }
    var meta = buildDataMeta(dataMap);
    var rowKeys = meta.rowKeys;
    var colKeys = meta.colKeys;

    // CSS selectors for row and cell elements
    var rowSelector = param.rowSelector || null;
    var cellSelector = param.cellSelector || null;

    // Object to populate with current visible data (for data binding)
    var populateObject = param.populateObject;
    // Flag to skip initial rendering callbacks
    var disableInitialRendering = !!param.disableInitialRendering;
    // Enable looping/wrapping behavior (circular scrolling)
    // Default is non-looping so scrolling stops at data boundaries.
    var loop = param.loop === true;

    // Event callbacks - using noop as default to avoid null checks
    var onScrollStart = param.onScrollStart || noop;  // Called when scrolling starts
    var onScrolling = param.onScrolling || noop;      // Called during scrolling
    var onScrollStop = param.onScrollStop || noop;    // Called when scrolling stops
    var onBeforeUpdate = param.onBeforeUpdate || noop;  // Called before DOM update
    var onBeforeObjectUpdate = param.onBeforeObjectUpdate || noop;  // Called before data object update
    var onObjectUpdate = param.onObjectUpdate || noop;  // Called after data object update
    var onTransform = param.onTransform || noop;      // Called when applying transforms
    var onLastSet = param.onLastSet || noop;          // Called when reaching end of data
    var onThresholdReach = param.onThresholdReach || noop; // Called when threshold window is reached
    var onScrollReset = param.onScrollReset || noop;  // Called when scroll resets to top/left
    var parsedThresholdIndex = parseInt(param.thresholdIndex, 10);
    var thresholdIndex = Number.isFinite(parsedThresholdIndex) ? Math.max(0, parsedThresholdIndex) : null;
    var thresholdMode = param.thresholdMode === "cell" ? "cell" : "row";
    var thresholdDirection = param.thresholdDirection === "both" ? "both" : "forward";
    var thresholdOncePerLength = param.thresholdOncePerLength !== false;

    // State object to track all runtime data
    var state = {
      rowKeys: rowKeys,                                          // Array of row keys from dataMap
      colKeys: colKeys,                                          // Array of column keys from dataMap
      rowColKeys: meta.rowColKeys,                               // Row-specific column keys
      rowCount: rowKeys.length,                                  // Total number of rows
      colCount: colKeys.length,                                  // Total number of columns
      rowHeight: null,                                           // Height of a single row (measured from DOM)
      colWidth: null,                                            // Width of a single cell (measured from DOM)
      // provisional pool; recalculated from viewport after first DOM measure
      poolRows: null,
      poolCols: null,
      rowStart: 0,                                               // Current row start index
      colStart: 0,                                               // Current column start index
      rowOffset: 0,                                              // Ring buffer offset for rows
      colOffset: 0,                                              // Ring buffer offset for columns
      onScroll: null,                                            // Scroll event handler reference
      rafId: null,                                               // RequestAnimationFrame ID for render scheduling
      scrollTimer: null,                                         // Timer for detecting scroll stop
      scrolling: false,                                          // Current scrolling state flag
      spacer: null,                                              // DOM element used to create scrollable area
      lastRowStart: null,                                        // Last rendered row start index (for change detection)
      lastColStart: null,                                        // Last rendered column start index (for change detection)
      lastSetKey: null,                                          // Key to track if we've reached the last set of data
      thresholdKey: null,                                        // Key to guard threshold callback per data length
      lastThresholdVisibleEnd: -1                                // Previous visible-end marker for direction checks
    };

    function getThresholdMeta() {
      var total = thresholdMode === "cell" ? (state.rowCount * state.colCount) : state.rowCount;
      var triggerAt = Math.max(total - thresholdIndex, 0);
      return {
        total: total,
        triggerAt: triggerAt
      };
    }

    function getThresholdElement(rowIndex, colIndex) {
      if (thresholdMode === "cell") {
        if (!state.rowCount || !state.colCount) {
          return 0;
        }
        var safeRow = Math.max(0, Math.min(rowIndex, state.rowCount - 1));
        var safeCol = Math.max(0, Math.min(colIndex, state.colCount - 1));
        return (safeRow * state.colCount) + safeCol + 1; // 1-based element position
      }

      if (!state.rowCount) {
        return 0;
      }
      return Math.max(1, Math.min(rowIndex + 1, state.rowCount)); // 1-based row position
    }

    function checkAndFireThreshold(rowIndex, colIndex) {
      if (!thresholdIndex || !onThresholdReach) {
        return;
      }

      var metaInfo = getThresholdMeta();
      if (metaInfo.total <= 0) {
        return;
      }

      var currentElement = getThresholdElement(rowIndex, colIndex);
      var movingForward = currentElement >= state.lastThresholdVisibleEnd;
      var allowByDirection = thresholdDirection === "both" || movingForward;
      var reached = currentElement >= metaInfo.triggerAt;
      var key = thresholdMode + ":" + metaInfo.total + ":" + metaInfo.triggerAt;

      if (!allowByDirection || !reached) {
        state.lastThresholdVisibleEnd = currentElement;
        return;
      }

      if (thresholdOncePerLength && state.thresholdKey === key) {
        state.lastThresholdVisibleEnd = currentElement;
        return;
      }

      state.thresholdKey = key;
      state.lastThresholdVisibleEnd = currentElement;

      onThresholdReach({
        total: metaInfo.total,
        thresholdIndex: thresholdIndex,
        triggerAt: metaInfo.triggerAt,
        visibleEnd: currentElement,
        mode: thresholdMode,
        rowStart: state.rowStart,
        colStart: state.colStart,
        rowIndex: rowIndex,
        colIndex: colIndex
      });
    }

    // Helper function to get all row elements in the container
    function getRows() {
      var rows = [];
      if (rowSelector) {
        rows = $L(rowSelector, container);
      }
      if (rows && rows.length) {
        return rows;
      }

      rows = container.querySelectorAll("tr");
      if (rows && rows.length) {
        return rows;
      }

      // Last fallback: direct children except spacer.
      return Array.prototype.filter.call(container.children || [], function (el) {
        return el && el.nodeType === 1 && !el.classList.contains("lyteTestInfiniteSpacer");
      });
    }

    // Helper function to get all cell elements within a row
    function getCells(rowEl) {
      if (!rowEl) {
        return [];
      }

      var cells = [];
      if (cellSelector) {
        cells = $L(cellSelector, rowEl);
      }
      if (cells && cells.length) {
        return cells;
      }

      cells = rowEl.querySelectorAll("td,th,[role='gridcell'],[role='cell']");
      if (cells && cells.length) {
        return cells;
      }

      return rowEl.children || [];
    }

    // Create and insert a spacer element to establish the scrollable area
    function ensureSpacer() {
      if (!state.spacer) {
        var spacer = document.createElement("div");
        spacer.className = "lyteTestInfiniteSpacer";
        // Start with minimal size (will be updated by setSpacerSize)
        spacer.style.width = "1px";
        spacer.style.height = "1px";
        spacer.style.pointerEvents = "none";  // Don't interfere with mouse events
        container.appendChild(spacer);
        state.spacer = spacer;
      }
    }

    // Set the spacer size to create virtual scrollable area
    function setSpacerSize() {
      if (!state.rowHeight || !state.colWidth) {
        return;
      }
      // For non-loop mode, virtual size is the real data size to stop at boundaries.
      // For loop mode, allow a larger virtual area for wrap-like scrolling.
      var virtualRows = (!rowScroll || !loop)
        ? Math.max(state.rowCount, 1)
        : (
          typeof param.virtualRows === "number" ? param.virtualRows : Math.max(state.rowCount, 2000)
        );
      var virtualCols = (!columnScroll || !loop)
        ? Math.max(state.colCount, 1)
        : (
          typeof param.virtualCols === "number" ? param.virtualCols : Math.max(state.colCount, 2000)
        );
      state.virtualRows = virtualRows;
      state.virtualCols = virtualCols;
      // Rows/cells in the pool are still part of normal layout flow.
      // Spacer should represent only the remaining virtual area.
      var spacerRows = Math.max(virtualRows - state.poolRows, 0);
      var spacerCols = Math.max(virtualCols - state.poolCols, 0);
      state.spacer.style.height = (spacerRows * state.rowHeight) + "px";
      state.spacer.style.width = (spacerCols * state.colWidth) + "px";

      // Optionally center the scroll position on initialization
      if (loop && param.centerOnInit === true) {
        var centerRow = Math.floor(virtualRows / 2);
        var centerCol = Math.floor(virtualCols / 2);
        if (rowScroll) {
          container.scrollTop = centerRow * state.rowHeight;
        }
        if (columnScroll) {
          container.scrollLeft = centerCol * state.colWidth;
        }
      }
    }

    function resolveData(rowIndex, colIndex) {
      var rowKey = state.rowKeys[state.rowCount ? mod(rowIndex, state.rowCount) : 0] || null;
      if (!rowKey) {
        return { rowKey: null, colKey: null, data: "" };
      }

      var rowData = dataMap[rowKey] || {};
      var globalColKey = state.colKeys[state.colCount ? mod(colIndex, state.colCount) : 0] || null;
      var colKey = null;

      if (globalColKey && hasOwn(rowData, globalColKey)) {
        colKey = globalColKey;
      } else {
        var rowCols = state.rowColKeys[rowKey] || [];
        if (rowCols.length) {
          colKey = rowCols[mod(colIndex, rowCols.length)];
        }
      }

      return {
        rowKey: rowKey,
        colKey: colKey,
        data: colKey && hasOwn(rowData, colKey) ? rowData[colKey] : ""
      };
    }

    function resolveRowData(rowIndex) {
      var rowKey = state.rowKeys[state.rowCount ? mod(rowIndex, state.rowCount) : 0] || null;
      return {
        rowKey: rowKey,
        data: rowKey ? (dataMap[rowKey] || {}) : {}
      };
    }

    function resolveColumnData(colIndex) {
      var baseColKey = state.colKeys[state.colCount ? mod(colIndex, state.colCount) : 0] || null;
      var colData = {};
      var finalColKey = baseColKey;

      for (var i = 0; i < state.rowCount; i++) {
        var rKey = state.rowKeys[i];
        var rowData = dataMap[rKey] || {};
        var colKey = baseColKey;

        if (!(colKey && hasOwn(rowData, colKey))) {
          var rowCols = state.rowColKeys[rKey] || [];
          colKey = rowCols.length ? rowCols[mod(colIndex, rowCols.length)] : null;
        }

        if (!finalColKey && colKey) {
          finalColKey = colKey;
        }
        colData[rKey] = colKey && hasOwn(rowData, colKey) ? rowData[colKey] : "";
      }

      return {
        colKey: finalColKey,
        data: colData
      };
    }

    // Update the populateObject with current cell data
    // rowDomIndex/colDomIndex: indices in the DOM pool (0 to poolRows/poolCols)
    // rowIndex/colIndex: virtual data indices (can be any number in infinite scroll)
    function updatePopulateObject(rowDomIndex, colDomIndex, rowIndex, colIndex, value, suppressCallbacks) {
      if (!populateObject) {
        return;
      }

      if (strict2DVirtualization) {
        // Create unique key for this DOM row
        var rowObjKey = "lyteTestInfiniteRow-" + rowDomIndex;
        var resolved = resolveData(rowIndex, colIndex);

        // Initialize row object if it doesn't exist
        if (!populateObject[rowObjKey]) {
          Lyte.objectUtils(populateObject, "add", rowObjKey, {
            rowIndex: rowIndex,
            rowKey: resolved.rowKey,
            cells: []
          });
        }

        var rowObj = populateObject[rowObjKey];
        Lyte.objectUtils(rowObj, "add", "rowIndex", rowIndex);
        Lyte.objectUtils(rowObj, "add", "rowKey", resolved.rowKey);

        // Ensure cells array is properly initialized
        if (!rowObj.cells || rowObj.cells.length !== state.poolCols) {
          var cells = [];
          for (var i = 0; i < state.poolCols; i++) {
            cells.push({ colIndex: i, colKey: null, data: "" });
          }
          Lyte.objectUtils(rowObj, "add", "cells", cells);
        }

        // Call before-update callback unless suppressed (e.g., during initialization)
        if (!suppressCallbacks) {
          onBeforeObjectUpdate({
            rowIndex: rowIndex,
            colIndex: colIndex,
            rowKey: rowObj.rowKey,
            colKey: resolved.colKey,
            data: value
          });
        }

        if (!rowObj.cells[colDomIndex]) {
          rowObj.cells[colDomIndex] = { colIndex: 0, colKey: null, data: "" };
        }

        Lyte.objectUtils(rowObj.cells[colDomIndex], "add", {
          colIndex: colIndex,
          colKey: resolved.colKey,
          data: value
        });

        // Call after-update callback unless suppressed
        if (!suppressCallbacks) {
          onObjectUpdate({
            rowIndex: rowIndex,
            colIndex: colIndex,
            rowKey: rowObj.rowKey,
            colKey: rowObj.cells[colDomIndex].colKey,
            data: value
          });
        }

        // Trigger threshold only after populateObject has the latest data.
        checkAndFireThreshold(rowIndex, colIndex);
        return;
      }

      if (rowOnlyMode) {
        if (colDomIndex !== 0) {
          return;
        }

        var rowDataResolved = resolveRowData(rowIndex);
        var rowKeyName = "lyteTestInfiniteRow-" + rowDomIndex;
        if (!populateObject[rowKeyName]) {
          Lyte.objectUtils(populateObject, "add", rowKeyName, {
            rowIndex: rowIndex,
            rowKey: rowDataResolved.rowKey,
            data: rowDataResolved.data
          });
        }

        var rowEntry = populateObject[rowKeyName];
        if (rowEntry.cells) {
          Lyte.objectUtils(rowEntry, "delete", "cells");
        }

        if (!suppressCallbacks) {
          onBeforeObjectUpdate({
            rowIndex: rowIndex,
            colIndex: 0,
            rowKey: rowDataResolved.rowKey,
            colKey: null,
            data: rowDataResolved.data
          });
        }

        Lyte.objectUtils(rowEntry, "add", {
          rowIndex: rowIndex,
          rowKey: rowDataResolved.rowKey,
          data: rowDataResolved.data
        });

        if (!suppressCallbacks) {
          onObjectUpdate({
            rowIndex: rowIndex,
            colIndex: 0,
            rowKey: rowDataResolved.rowKey,
            colKey: null,
            data: rowDataResolved.data
          });
        }

        checkAndFireThreshold(rowIndex, 0);
        return;
      }

      if (colOnlyMode) {
        if (rowDomIndex !== 0) {
          return;
        }

        var colDataResolved = resolveColumnData(colIndex);
        var colKeyName = "lyteTestInfiniteCol-" + colDomIndex;
        if (!populateObject[colKeyName]) {
          Lyte.objectUtils(populateObject, "add", colKeyName, {
            colIndex: colIndex,
            colKey: colDataResolved.colKey,
            data: colDataResolved.data
          });
        }

        var colEntry = populateObject[colKeyName];
        if (!suppressCallbacks) {
          onBeforeObjectUpdate({
            rowIndex: 0,
            colIndex: colIndex,
            rowKey: null,
            colKey: colDataResolved.colKey,
            data: colDataResolved.value
          });
        }

        Lyte.objectUtils(colEntry, "add", {
          colIndex: colIndex,
          colKey: colDataResolved.colKey,
          data: colDataResolved.value
        });

        if (!suppressCallbacks) {
          onObjectUpdate({
            rowIndex: 0,
            colIndex: colIndex,
            rowKey: null,
            colKey: colDataResolved.colKey,
            data: colDataResolved.value
          });
        }

        checkAndFireThreshold(0, colIndex);
      }
    }

    // Initialize the populateObject with initial data for all pool rows/cols
    function fillInitialPopulateObject() {
      if (!populateObject) {
        console.error("testInfiniteScroll: populateObject is required.");
        return false;
      }
      // Seed one entry so row/cell DOM exists for size measurement.
      var seed = resolveData(0, 0);
      updatePopulateObject(0, 0, 0, 0, seed.value, disableInitialRendering);
      measureSizes();

      state.poolRows = rowScroll ? Math.max(1, Math.ceil(container.getBoundingClientRect().height / state.rowHeight) + bufferRows) : Math.max(1, state.rowCount || 1);
      state.poolCols = columnScroll ? Math.max(1, Math.ceil(container.getBoundingClientRect().width / state.colWidth) + bufferCols) : Math.max(1, state.colCount || 1);

      // if (!state.rowHeight || !state.colWidth) {
      //   state.poolRows = state.poolRows || 1;
      //   state.poolCols = state.poolCols || 1;
      // } else {
      //   var visibleRows = Math.max(1, Math.ceil(container.getBoundingClientRect().height / state.rowHeight));
      //   var visibleCols = Math.max(1, Math.ceil(container.getBoundingClientRect().width / state.colWidth));
      //   state.poolRows = rowScroll ? Math.max(1, visibleRows + (bufferRows * 2)) : Math.max(1, state.rowCount || 1);
      //   state.poolCols = columnScroll ? Math.max(1, visibleCols + (bufferCols * 2)) : Math.max(1, state.colCount || 1);
      // }

      // Loop through all rows and columns in the rendering pool
      for (var r = 0; r < state.poolRows; r++) {
        for (var c = 0; c < state.poolCols; c++) {
          var dataRowIndex = r;
          var dataColIndex = c;
          var resolved = resolveData(dataRowIndex, dataColIndex);
          var value = resolved.value;
          // Update populate object (callbacks may be suppressed for initial render)
          updatePopulateObject(r, c, dataRowIndex, dataColIndex, value, disableInitialRendering);
        }
      }

      return true;
    }

    // Wait for DOM elements to be rendered before proceeding
    // Uses requestAnimationFrame to retry until elements are found or max attempts reached
    function waitForDom(cb, minRows, minCols) {
      minRows = minRows || 1;
      minCols = minCols || 1;
      if (rowOnlyMode) {
        minCols = 1;
      }
      if (colOnlyMode) {
        minRows = 1;
      }
      var attempts = 0;
      (function retry() {
        attempts++;
        var rows = getRows();
        // Check if both rows and cells exist in the DOM
        if (rows && rows.length >= minRows) {
          var cells = getCells(rows[0]);
          if (cells && cells.length >= minCols) {
            cb();  // Elements found, proceed with callback
            return;
          }
        }
        // Retry up to 30 times (roughly 0.5 seconds assuming 60fps)
        if (attempts < 30) {
          requestAnimationFrame(retry);
        }
      })();
    }

    function recomputePoolFromViewport() {
      if (!state.rowHeight || !state.colWidth) {
        return false;
      }
      var visibleRows = Math.max(1, Math.ceil(container.clientHeight / state.rowHeight));
      var visibleCols = Math.max(1, Math.ceil(container.clientWidth / state.colWidth));
      var nextPoolRows = rowScroll
        ? Math.max(1, Math.min(state.rowCount || 1, visibleRows + bufferRows * 2))
        : Math.max(1, state.rowCount || 1);
      var nextPoolCols = columnScroll
        ? Math.max(1, Math.min(state.colCount || 1, visibleCols + bufferCols * 2))
        : Math.max(1, state.colCount || 1);
      if (nextPoolRows === state.poolRows && nextPoolCols === state.poolCols) {
        return false;
      }
      state.poolRows = nextPoolRows;
      state.poolCols = nextPoolCols;
      return true;
    }

    // Measure row height and column width from DOM or use provided values
    function measureSizes() {
      // Use provided row height if available
      if (param.rowHeight && typeof param.rowHeight === "number") {
        state.rowHeight = param.rowHeight;
      }
      // Use provided column width if available
      if (param.colWidth && typeof param.colWidth === "number") {
        state.colWidth = param.colWidth;
      }
      // Measure row height from first row element if not provided
      var rows = getRows();
      if (!state.rowHeight && rows.length) {
        state.rowHeight = rows[0].getBoundingClientRect().height;
      }
      // Measure column width from first cell element if not provided
      var cells = rows.length ? getCells(rows[0]) : null;
      if (!state.colWidth && cells && cells.length) {
        state.colWidth = cells[0].getBoundingClientRect().width;
      }
    }

    function logicalRowToDom(logicalRow) {
      return (state.rowOffset + logicalRow) % state.poolRows;
    }

    function logicalColToDom(logicalCol) {
      return (state.colOffset + logicalCol) % state.poolCols;
    }

    function updateRowAtLogical(logicalRow, dataRowIndex, rows) {
      var domRowIndex = logicalRowToDom(logicalRow);
      var rowEl = rows[domRowIndex];
      if (!rowEl) {
        return;
      }

      var rowTranslate = (dataRowIndex - domRowIndex) * state.rowHeight;
      onBeforeUpdate({ node: rowEl, rowIndex: dataRowIndex });
      onTransform(rowEl);
      $L(rowEl).css("transform", "translateY(" + rowTranslate + "px)");

      var cells = getCells(rowEl);
      for (var c = 0; c < state.poolCols; c++) {
        var domColIndex = logicalColToDom(c);
        var dataColIndex = state.colStart + c;
        var cellEl = cells[domColIndex];
        if (!cellEl) {
          continue;
        }
        var colTranslate = (dataColIndex - domColIndex) * state.colWidth;
        $L(cellEl).css("transform", "translateX(" + colTranslate + "px)");

        var resolved = resolveData(dataRowIndex, dataColIndex);
        var value = resolved.value;
        updatePopulateObject(domRowIndex, domColIndex, dataRowIndex, dataColIndex, value, false);
      }
    }

    function updateColumnAtLogical(logicalCol, dataColIndex, rows) {
      var domColIndex = logicalColToDom(logicalCol);
      for (var r = 0; r < state.poolRows; r++) {
        var domRowIndex = logicalRowToDom(r);
        var rowEl = rows[domRowIndex];
        if (!rowEl) {
          continue;
        }
        var cells = getCells(rowEl);
        var cellEl = cells[domColIndex];
        if (!cellEl) {
          continue;
        }
        var dataRowIndex = state.rowStart + r;
        var colTranslate = (dataColIndex - domColIndex) * state.colWidth;
        $L(cellEl).css("transform", "translateX(" + colTranslate + "px)");

        var resolved = resolveData(dataRowIndex, dataColIndex);
        var value = resolved.value;
        updatePopulateObject(domRowIndex, domColIndex, dataRowIndex, dataColIndex, value, false);
      }
    }

    function fullRender(rowStart, colStart, rows) {
      state.rowOffset = 0;
      state.colOffset = 0;
      state.rowStart = rowStart;
      state.colStart = colStart;

      for (var r = 0; r < state.poolRows; r++) {
        updateRowAtLogical(r, rowStart + r, rows);
      }
    }

    // Main render function: updates visible data and repositions elements based on scroll position
    function render() {
      // Don't render if sizes haven't been measured yet
      if (!state.rowHeight || !state.colWidth) {
        return;
      }
      // Don't render if there's no data
      if (state.rowCount === 0 || state.colCount === 0) {
        return;
      }

      var scrollTop = container.scrollTop;
      var scrollLeft = container.scrollLeft;

      // Calculate which row/col should be at the top-left, accounting for buffer
      var rowStart = rowScroll ? (Math.floor(scrollTop / state.rowHeight) - bufferRows) : 0;
      var colStart = columnScroll ? (Math.floor(scrollLeft / state.colWidth) - bufferCols) : 0;

      if (startAtZero && scrollTop <= 0) {
        rowStart = 0;
      }
      if (startAtZero && scrollLeft <= 0) {
        colStart = 0;
      }

      var maxRowStart = rowScroll ? Math.max(0, state.rowCount - state.poolRows) : 0;
      var maxColStart = columnScroll ? Math.max(0, state.colCount - state.poolCols) : 0;

      // If looping is disabled, clamp to valid ranges
      if (!loop) {
        rowStart = Math.max(0, Math.min(rowStart, maxRowStart));
        colStart = Math.max(0, Math.min(colStart, maxColStart));
      }

      var rows = getRows();
      if (!rows || !rows.length) {
        return;
      }

      if (state.lastRowStart === null || state.lastColStart === null) {
        fullRender(rowStart, colStart, rows);
      } else {
        var deltaRow = rowScroll ? (rowStart - state.rowStart) : 0;
        var deltaCol = columnScroll ? (colStart - state.colStart) : 0;

        if (deltaRow === 0 && deltaCol === 0) {
          return;
        }

        if (Math.abs(deltaRow) >= state.poolRows || Math.abs(deltaCol) >= state.poolCols) {
          fullRender(rowStart, colStart, rows);
        } else {
          if (rowScroll && deltaRow > 0) {
            for (var dr = 0; dr < deltaRow; dr++) {
              state.rowStart += 1;
              state.rowOffset = (state.rowOffset + 1) % state.poolRows;
              updateRowAtLogical(state.poolRows - 1, state.rowStart + state.poolRows - 1, rows);
            }
          } else if (rowScroll && deltaRow < 0) {
            for (var dr2 = 0; dr2 < Math.abs(deltaRow); dr2++) {
              state.rowStart -= 1;
              state.rowOffset = (state.rowOffset - 1 + state.poolRows) % state.poolRows;
              updateRowAtLogical(0, state.rowStart, rows);
            }
          }

          if (columnScroll && deltaCol > 0) {
            state.colStart += deltaCol;
            state.colOffset = mod(state.colOffset + deltaCol, state.poolCols);
            // After column ring-buffer offset changes, refresh all visible columns once.
            for (var rr = 0; rr < state.poolRows; rr++) {
              updateRowAtLogical(rr, state.rowStart + rr, rows);
            }
          } else if (columnScroll && deltaCol < 0) {
            state.colStart += deltaCol;
            state.colOffset = mod(state.colOffset + deltaCol, state.poolCols);
            // After column ring-buffer offset changes, refresh all visible columns once.
            for (var rr2 = 0; rr2 < state.poolRows; rr2++) {
              updateRowAtLogical(rr2, state.rowStart + rr2, rows);
            }
          }
        }
      }

      state.lastRowStart = state.rowStart;
      state.lastColStart = state.colStart;
      // Check if we've scrolled to the end of the data
      var endReached = (rowStart + state.poolRows >= state.rowCount) || (colStart + state.poolCols >= state.colCount);
      // Fire onLastSet callback once per data set (using key to prevent repeated calls)
      if (endReached && state.lastSetKey !== (state.rowCount + ":" + state.colCount)) {
        state.lastSetKey = state.rowCount + ":" + state.colCount;
        onLastSet();
      }
    }

    // Schedule a render on the next animation frame (prevents multiple renders per frame)
    function scheduleRender() {
      if (state.rafId) {
        return;  // Already scheduled
      }
      state.rafId = requestAnimationFrame(function () {
        state.rafId = null;
        render();
      });
    }

    // Attach scroll event listener with debouncing for scroll stop detection
    function attachScroll() {
      state.onScroll = function () {
        // Detect scroll start
        if (!state.scrolling) {
          onScrollStart();
          state.scrolling = true;
        }
        onScrolling();  // Fire on every scroll event
        // Clear existing timer and set new one to detect scroll stop
        if (state.scrollTimer) {
          clearTimeout(state.scrollTimer);
        }
        state.scrollTimer = window.setTimeout(function () {
          state.scrolling = false;
          onScrollStop();
        }, 100);  // 100ms debounce for scroll stop
        // Detect if scrolled to top-left corner
        if (container.scrollTop <= 0 || container.scrollLeft <= 0) {
          onScrollReset();
        }
        // Schedule a render for this scroll event
        scheduleRender();
      };
      container.addEventListener("scroll", state.onScroll);
    }

    // Setup window resize handler to recalculate sizes and re-render
    function setupResize() {
      state.resizeHandler = function () {
        // Reset sizes to force re-measurement
        state.rowHeight = null;
        state.colWidth = null;
        measureSizes();
        if (recomputePoolFromViewport()) {
          fillInitialPopulateObject();
          waitForDom(function () {
            measureSizes();
            setSpacerSize();
            state.lastRowStart = null;
            state.lastColStart = null;
            render();
          }, state.poolRows, state.poolCols);
          return;
        }
        setSpacerSize();
        render();
      };
      // window.addEventListener("resize", state.resizeHandler);
    }

    // Initialize populate object with data - abort if this fails
    if (!fillInitialPopulateObject()) {
      return;
    }

    function finalizeInit() {
      ensureSpacer();      // Create spacer element
      setSpacerSize();     // Size it appropriately
      if (startAtZero) {
        container.scrollTop = 0;
        container.scrollLeft = 0;
      }
      attachScroll();      // Attach scroll listener
      setupResize();       // Attach resize listener
      render();            // Do initial render

      // Public API: Programmatically scroll to a specific cell
      container.scrollToCell = function (rowIndex, colIndex) {
        if (typeof rowIndex !== "number" || rowIndex < 0) {
          console.error("Invalid rowIndex");
          return;
        }
        if (typeof colIndex !== "number" || colIndex < 0) {
          console.error("Invalid colIndex");
          return;
        }
        // Set scroll position to show the specified cell
        container.scrollTop = rowIndex * state.rowHeight;
        container.scrollLeft = colIndex * state.colWidth;
        render();  // Force immediate render
      };

      // Public API: Refresh data from dataMap and re-render
      // Useful when the dataMap has been updated externally
      container.rePopulate = function () {
        var prevTotal = thresholdMode === "cell" ? (state.rowCount * state.colCount) : state.rowCount;
        dataMap = normalizeDataMap(param.dataMap || {}, !strict2DVirtualization);
        if (dataMap === null) {
          console.error("betaInfiniteScroll: rePopulate expects object-of-objects when both rowScroll and columnScroll are enabled.");
          return;
        }
        var nextMeta = buildDataMeta(dataMap);
        state.rowKeys = nextMeta.rowKeys;
        state.colKeys = nextMeta.colKeys;
        state.rowColKeys = nextMeta.rowColKeys;
        state.rowCount = state.rowKeys.length;
        state.colCount = state.colKeys.length;
        var nextTotal = thresholdMode === "cell" ? (state.rowCount * state.colCount) : state.rowCount;
        if (nextTotal !== prevTotal) {
          state.thresholdKey = null;
        }
        state.lastThresholdVisibleEnd = -1;
        if (recomputePoolFromViewport()) {
          fillInitialPopulateObject();
          waitForDom(function () {
            measureSizes();
            setSpacerSize();
            state.lastRowStart = null;
            state.lastColStart = null;
            render();
          }, state.poolRows, state.poolCols);
          return;
        }
        // Reset last rendered positions to force full re-render
        state.lastRowStart = null;
        state.lastColStart = null;
        setSpacerSize();
        render();
      };

      // Store state object on container for potential access/cleanup
      container._lyteTestInfinite2D = state;
    }

    // Wait for DOM elements to be rendered before setting up the scroll behavior
    waitForDom(function () {
      measureSizes();
      // Ensure we have valid dimensions
      if (!state.rowHeight || !state.colWidth) {
        console.error("testInfiniteScroll: rowHeight/colWidth could not be determined.");
        return;
      }
      if (recomputePoolFromViewport()) {
        fillInitialPopulateObject();
        waitForDom(function () {
          measureSizes();
          state.thresholdKey = null;
          state.lastThresholdVisibleEnd = -1;
          finalizeInit();
        }, state.poolRows, state.poolCols);
        return;
      }
      state.thresholdKey = null;
      state.lastThresholdVisibleEnd = -1;
      finalizeInit();
    }, state.poolRows, state.poolCols);
  };
})();

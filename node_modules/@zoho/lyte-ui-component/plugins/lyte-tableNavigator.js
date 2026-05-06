(function () {
  if ($L) {
    $L.prototype.tableNavigator = function (params) {
      var table = this[0], tableRows, tableData, rowLimit, colLimit, tableType;
      var focusChange = function () { }, cellChange = function () { }, rowHome = function () { }, rowEnd = function () { }, tableHome = function () { }, tableEnd = function () { };
      var loopConfig = { enabled: false, rowStart: 0, rowEnd: 0, colStart: 0, colEnd: 0 };
      var lastKeyPressed = null;

      var initialFocus = false;

      table.tableNavData = {
        lastActiveElement: null,
        lastActiveMode: "cell", // or "inCell"
      }
      table.tableNavData = table.tableNavData || {
        lastActiveElement: null,
        lastActiveMode: "cell",
      };

      table.addEventListener("focusin", function (e) { 
        if (initialFocus) { 
          if (table.tableNavData.lastActiveElement) { 
            table.tableNavData.lastActiveElement.focus();
          }
        }
        initialFocus = false;
      });
      table.addEventListener("focusout", function (e) {
        if (!table.contains(e.relatedTarget)) {
          initialFocus = true;
        }
      });

      var fixedColumnSelector = null, fixedRowSelector = null;
      function setParams() {
        if (params) {
          if (params.fixedColumnSelector !== undefined) {
            fixedColumnSelector = params.fixedColumnSelector;
          }
          if (params.fixedRowSelector !== undefined) {
            fixedRowSelector = params.fixedRowSelector;
          }
          if (params.focusChange) {
            focusChange = params.focusChange;
          }
          if (params.cellChange) {
            cellChange = params.cellChange;
          }
          if (params.rowHome) {
            rowHome = params.rowHome;
          }
          if (params.rowEnd) {
            rowEnd = params.rowEnd;
          }
          if (params.tableHome) {
            tableHome = params.tableHome;
          }
          if (params.tableEnd) {
            tableEnd = params.tableEnd;
          }
        }
      }

      function setTableType() {
        if (table.nodeName === 'LYTE-TABLE') {
          tableType = "lyteTable";
        } else if (table.nodeName === 'LYTE-EXPRESSTABLE') {
          tableType = "expressTable";
        } else { 
          tableType = "normalTable";
        }
      }

      function updateLoopConfig() {
        loopConfig.enabled = false;
        loopConfig.rowStart = 0;
        loopConfig.colStart = 0;
        loopConfig.rowEnd = Math.max(0, rowLimit - 1);
        loopConfig.colEnd = Math.max(0, colLimit - 1);
        if (!params || !params.loop) {
          return;
        }
        loopConfig.enabled = true;
        if (params.loop === true) {
          return;
        }
        if (typeof params.loop === "object") {
          var lr = params.loop;
          if (lr.rowStart !== undefined) {
            loopConfig.rowStart = Math.max(0, Math.min(loopConfig.rowEnd, lr.rowStart));
          }
          if (lr.rowEnd !== undefined) {
            loopConfig.rowEnd = Math.max(loopConfig.rowStart, Math.min(loopConfig.rowEnd, lr.rowEnd));
          }
          if (lr.colStart !== undefined) {
            loopConfig.colStart = Math.max(0, Math.min(loopConfig.colEnd, lr.colStart));
          }
          if (lr.colEnd !== undefined) {
            loopConfig.colEnd = Math.max(loopConfig.colStart, Math.min(loopConfig.colEnd, lr.colEnd));
          }
        }
      }

      function getTableData() {
        tableData = [];
        if (tableType === "normalTable") {
          if (!table.hasAttribute("tabindex")) {
            table.tabIndex = -1;
          }
          var headerRows = table.tHead ? Array.from(table.tHead.rows) : [];
          var bodyRows = Array.from(table.tBodies || []).flatMap(function (tb) { return Array.from(tb.rows); });
          tableRows = headerRows.concat(bodyRows);
          removeUnwantedTRs();
          tableRows.forEach(function (element) {
            var currentRowData = element.querySelectorAll("th, td");
            currentRowData = Array.from(currentRowData);
            tableData.push(currentRowData);
          });
        } else if (tableType === "lyteTable") {
          var tableHead = table.querySelector('lyte-thead');
          var tableBody = table.querySelector('lyte-tbody');
          var headerRowsLyte = tableHead ? Array.from(tableHead.querySelectorAll('lyte-tr')) : [];
          var bodyRowsLyte = tableBody ? Array.from(tableBody.querySelectorAll('lyte-tr')) : [];
          tableRows = headerRowsLyte.concat(bodyRowsLyte);
          removeUnwantedTRs();
          tableRows.forEach(function (element) {
            var currentRowData = element.querySelectorAll('lyte-th, lyte-td');
            currentRowData = Array.from(currentRowData);
            tableData.push(currentRowData);
          });
        } else if (tableType === "expressTable") {
          var tableHead = table.querySelector('lyte-exptable-thead');
          var tableBody = table.querySelector('lyte-exptable-tbody') || table.querySelector('.lyteExpOriginalTable');
          var headerRowsExp = tableHead ? Array.from(tableHead.querySelectorAll('lyte-exptable-tr')) : [];
          var bodyRowsExp = tableBody ? Array.from(tableBody.querySelectorAll('lyte-exptable-tr')) : [];
          tableRows = headerRowsExp.concat(bodyRowsExp);
          removeUnwantedTRs();
          tableRows.forEach(function (element) {
            var currentRowData = element.querySelectorAll('lyte-exptable-th, lyte-exptable-td');
            currentRowData = Array.from(currentRowData);
            tableData.push(currentRowData);
          });
        }

        function removeHeading() {
          tableData.forEach(function (element) {
            if (element.length === 0) {
              tableRows.splice(tableData.indexOf(element), 1);
              tableData.splice(tableData.indexOf(element), 1);
            }
          });
        }

        function removeUnwantedTRs() {
          tableRows.forEach(function (elem) {
            if (hasIgnoreRow(elem) || !isVisible(elem)) {
              tableRows.splice(tableRows.indexOf(elem), 1);
            }
          });
        }

        function removeNonVisibleTDs() {
          let func = function (elem) {
            if (!isVisible(elem)) {
              tableData[i].splice(tableData[i].indexOf(elem), 1);
            }
          };
          for (let i = 0; i < tableData.length; i++) {
            tableData[i].forEach(func);
          }
        }

        function setTabIndex() {
          tableData.forEach(function (element) {
            element.forEach(function (elem) {
              elem.tabIndex = 0;
            });
          });
        }

        function hasIgnoreRow(elem) {
          var ignoreRow = elem.getAttribute("lt-prop-ignore-row");
          if (ignoreRow === null || ignoreRow === "false") { ignoreRow = false; }
          else if (ignoreRow === "" || ignoreRow === "true") { ignoreRow = true; }
          return ignoreRow;
        }

        function isVisible(item) {
          return !!(item.offsetWidth || item.offsetHeight || item.getClientRects().length);
        }

        setParams();
        removeHeading();
        removeNonVisibleTDs();
        setTabIndex();
        rowLimit = tableData.length;
        colLimit = tableData[0] ? tableData[0].length : 0;
        updateLoopConfig();
      }

      setTableType();
      getTableData();

      var row = 0, col = 0;
      var focusableElems = [], focusableElemIndex = 0;
      var inCellNavigation = false;

      function clampToLoopRange() {
        if (!loopConfig.enabled) {
          return;
        }
        if (row < loopConfig.rowStart || row > loopConfig.rowEnd) {
          row = loopConfig.rowStart;
        }
        if (col < loopConfig.colStart || col > loopConfig.colEnd) {
          col = loopConfig.colStart;
        }
      }

      function getCellChildren(cell, _preventScroll) {
        var cellChildren = Array.from(cell.children);
        focusableElems = [];
        focusableElemIndex = 0;
        if (cellChildren.length > 0) {
          for (let i = 0; i < cellChildren.length; i++) {
            if (tableType !== "normalTable") {
              cellChildren[i].focus({preventScroll: _preventScroll});
              let activeElem = document.activeElement;
              if (cellChildren[i].contains(activeElem)) {
                focusableElems.push(activeElem);
              }
            } else {
              if (!cellChildren[i].hasAttribute('disabled') && cellChildren[i].tabIndex > -1) {
                focusableElems.push(cellChildren[i]);
              }
            }
          }
          return focusableElems;
        }
      }

      function setLastActiveCell() {
        if (!table.tabeNavData) {
          table.tabeNavData = { lastActiveElement: null, lastActiveMode: "cell" };
        }
        if (!table.tableNavData) {
          table.tableNavData = { lastActiveElement: null, lastActiveMode: "cell" };
        }
        var activeCell = (tableData[row] && tableData[row][col]) ? tableData[row][col] : null;
        table.tabeNavData.lastActiveElement = activeCell;
        table.tableNavData.lastActiveElement = activeCell;
      }

      function isElementVisibleAndUnobscured(el) {
        if (!el) return false;
        const style = window.getComputedStyle(el);
        if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') {
          return false;
        }
        const rect = el.getBoundingClientRect();
        const isWithinViewport = (
          rect.top >= 0 &&
          rect.left >= 0 &&
          rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
          rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
        if (!isWithinViewport) return false;
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const elementAtPoint = document.elementFromPoint(centerX, centerY);
        return el.contains(elementAtPoint);
      }

      function getScrollParent(node) {
            var isElement = node instanceof HTMLElement,
                overflowY = isElement && window.getComputedStyle(node).overflowY,
                overflowX = isElement && window.getComputedStyle(node).overflowX,
                isScrollable = (overflowY !== 'visible' && overflowY !== '') || (overflowX !== 'visible' && overflowX !== ''),
                scrollHeight = node && isScrollable ? node.scrollHeight : 0,
                scrollWidth = node && isScrollable ? node.scrollWidth : 0,
                clientHeight = node && isScrollable ? node.clientHeight : 0,
                clientWidth = node && isScrollable ? node.clientWidth : 0;

            if (!node) {
                return null;
            } else if (isScrollable && (scrollHeight > clientHeight || scrollWidth > clientWidth)) {
                return node;
            }

            return getScrollParent(node.parentNode) || document.body;
      }
      
      function scrollIntoClearView(el, scrollableParent) {
        if (!el) return;

            // 1. Initial standard scroll to center the element
            // el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
            // 2. Wait for the smooth scroll to settle
          
            const rect = el.getBoundingClientRect();
            
            let fixedColumns = Array.from($L(fixedColumnSelector, tableRows[0]));
            let fixedRows = Array.from($L(fixedRowSelector));

            let thresholdColElem = fixedColumns[fixedColumns.length - 1];
            let thresholdRowElem = fixedRows[fixedRows.length - 1];

            let columnThreshold = thresholdColElem ? thresholdColElem.getBoundingClientRect().right : null;
            let rowThreshold = thresholdRowElem ? thresholdRowElem.getBoundingClientRect().bottom : null;

          
          let scrollX = 0;
          let scrollY = 0;

          if (rect.left < columnThreshold) { 
            scrollX = -Math.abs(columnThreshold - rect.left + 5);
          }
          if (rect.top < rowThreshold) {
            scrollY = -Math.abs(rowThreshold - rect.top + 5);
          }
          
            // Define the 5 critical points (corners + center)
            // const points = [
            //     { x: rect.left + 1, y: rect.top + 1 },      // Top-left
            //     { x: rect.right - 1, y: rect.top + 1 },     // Top-right
            //     { x: rect.left + 1, y: rect.bottom - 1 },   // Bottom-left
            //     { x: rect.right - 1, y: rect.bottom - 1 },  // Bottom-right
            //     { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 } // Center
            // ];

            // let scrollX = 0;
            // let scrollY = 0;

            // // 3. Check each point for an obstructor
            // points.forEach(point => {
            //     const obstructor = document.elementFromPoint(point.x, point.y);
                
            //     if (obstructor && !el.contains(obstructor)) {
            //         const obsRect = obstructor.getBoundingClientRect();

            //         // Check Top Overlap (e.g., Sticky Header)
            //         if (obsRect.bottom > rect.top && obsRect.top <= rect.top && (lastKeyPressed === "ArrowDown" || lastKeyPressed === "ArrowUp")) {
            //             scrollY = Math.max(scrollY, obsRect.bottom - rect.top + 20);
            //         }
                    
            //         // Check Left Overlap (e.g., Sticky Column)
            //         if (obsRect.right > rect.left && obsRect.left <= rect.left && (lastKeyPressed === "ArrowRight" || lastKeyPressed === "ArrowLeft")) {
            //           scrollX = -Math.abs(Math.max(scrollX, obsRect.right - rect.left + 20));
            //         }

            //         // Check Bottom Overlap
            //         if (obsRect.top < rect.bottom && obsRect.bottom >= rect.bottom && (lastKeyPressed === "ArrowDown" || lastKeyPressed === "ArrowUp")) {
            //             scrollY = Math.min(scrollY, obsRect.top - rect.bottom - 20);
            //         }

            //         // Check Right Overlap
            //         if (obsRect.left < rect.right && obsRect.right >= rect.right && (lastKeyPressed === "ArrowRight" || lastKeyPressed === "ArrowLeft")) {
            //             scrollX = -Math.abs(Math.min(scrollX, obsRect.left - rect.right - 20));
            //         }
            //     }
            // });

            // 4. Apply the corrective nudge if an overlap was found
            if (scrollX !== 0 || scrollY !== 0) {
                const target = scrollableParent === window ? window : scrollableParent;
                target.scrollBy({
                    top: scrollY,
                    left: scrollX
                });
            }
      }
      function ensureVisible(el) {
        if (!el || isElementVisibleAndUnobscured(el)) { 
          return;
        }
        const scroller = getScrollParent(el);
        scrollIntoClearView(el, scroller);
      }

      function focusCell() {
        focusableElems = [];
        focusableElemIndex = 0;
        if (tableData[row] && tableData[row][col]) {
          setLastActiveCell();
          ensureVisible(tableData[row][col]);
          tableData[row][col].focus();
          focusChange();
          cellChange();
        }
      }

      function focusInCell(direction) {
        if (!tableData[row] || !tableData[row][col]) {
          return;
        }
        getCellChildren(tableData[row][col]);
        if (focusableElems.length > 0) {
          if (direction === "left") {
            focusableElemIndex = focusableElems.length - 1;
          } else {
            focusableElemIndex = 0;
          }
          setLastActiveCell();
          ensureVisible(focusableElems[focusableElemIndex]);
          focusableElems[focusableElemIndex].focus();
          focusChange();
          cellChange();
        } else {
          focusCell();
        }
      }

      function moveToCell(newRow, newCol, direction) {
        if (rowLimit === 0 || colLimit === 0) {
          return;
        }
        if (loopConfig.enabled) {
          if (newRow < loopConfig.rowStart) newRow = loopConfig.rowEnd;
          if (newRow > loopConfig.rowEnd) newRow = loopConfig.rowStart;
          if (newCol < loopConfig.colStart) newCol = loopConfig.colEnd;
          if (newCol > loopConfig.colEnd) newCol = loopConfig.colStart;
        }
        if (newRow < 0 || newCol < 0 || newRow >= rowLimit || newCol >= colLimit) {
          return;
        }
        row = newRow;
        col = newCol;
        if (inCellNavigation) {
          focusInCell(direction);
        } else {
          focusCell();
        }
      }

      function moveLeft() {
        if (inCellNavigation) {
          if (focusableElems.length > 0 && focusableElemIndex > 0) {
            focusableElemIndex--;
            focusableElems[focusableElemIndex].focus();
            focusChange();
            return;
          }
          moveToCell(row, col - 1, "left");
          return;
        }
        moveToCell(row, col - 1, "left");
      }

      function moveRight() {
        if (inCellNavigation) {
          if (focusableElems.length > 0 && focusableElemIndex < focusableElems.length - 1) {
            focusableElemIndex++;
            focusableElems[focusableElemIndex].focus();
            focusChange();
            return;
          }
          moveToCell(row, col + 1, "right");
          return;
        }
        moveToCell(row, col + 1, "right");
      }

      function moveUp() {
        moveToCell(row - 1, col, "up");
      }

      function moveDown() {
        moveToCell(row + 1, col, "down");
      }

      function spaceKeyPressed() {
        inCellNavigation = true;
        lastActiveMode = "inCell";
        focusInCell("right");
      }

      function escapeKeyPressed() {
        inCellNavigation = false;
        lastActiveMode = "cell";
        focusCell();
      }

      function tabKeyPressed(e) {
        setTimeout(function () {
          getTableData();
          var active = document.activeElement;

          var found = false;
          for (var r = 0; r < tableData.length && !found; r++) {
            for (var c = 0; c < tableData[r].length; c++) {
              var cell = tableData[r][c];
              if (cell === active || cell.contains(active)) {
                row = r;
                col = c;
                found = true;
                setLastActiveCell();

                if (cell === active) {
                  table.tableNavData.lastActiveMode = "cell";
                  table.tableNavData.lastActiveElement = cell;
                } else {
                  table.tableNavData.lastActiveMode = "inCell";
                  table.tableNavData.lastActiveElement = cell;
                  getCellChildren(cell, true);
                  focusableElemIndex = Math.max(0, focusableElems.indexOf(active));
                }
                break;
              }
            }
          }
        }, 0);
        // for (let _row = 0; _row < tableData.length; _row++) {
        //   for (let _column = 0; _column < tableData[_row].length; _column++) {
        //     if (tableData[_row][_column] === e.target) {
        //       row = _row;
        //       col = _column;
        //     }
        //   }
        // }
        // if (!inCellNavigation) {
        //   inCellNavigation = false;
        //   lastActiveMode = "cell";
        //   clampToLoopRange();
        //   focusCell();
        // }
      }

      function homeKeyPressed(e) {
        if (e.metaKey) {
          row = loopConfig.enabled ? loopConfig.rowStart : 0;
          col = loopConfig.enabled ? loopConfig.colStart : 0;
          if (inCellNavigation) {
            focusInCell("right");
          } else {
            focusCell();
          }
          tableHome();
        } else {
          col = loopConfig.enabled ? loopConfig.colStart : 0;
          rowHome();
          if (inCellNavigation) {
            focusInCell("right");
          } else {
            focusCell();
          }
        }
      }

      function endKeyPressed(e) {
        if (e.metaKey) {
          row = loopConfig.enabled ? loopConfig.rowEnd : rowLimit - 1;
          col = loopConfig.enabled ? loopConfig.colEnd : colLimit - 1;
          if (inCellNavigation) {
            focusInCell("right");
          } else {
            focusCell();
          }
          tableEnd();
        } else {
          col = loopConfig.enabled ? loopConfig.colEnd : colLimit - 1;
          rowEnd();
          if (inCellNavigation) {
            focusInCell("right");
          } else {
            focusCell();
          }
        }
      }

      if (!table.navTableKeyDown) {
        table.navTableKeyDown = function (e) {
          getTableData();
          if (!table.contains(e.target)) {
            return;
          }
          clampToLoopRange();
          lastKeyPressed = e.key;
          switch (e.key) {
            case "ArrowUp":
              e.preventDefault();
              moveUp();
              break;
            case "ArrowDown":
              e.preventDefault();
              moveDown();
              break;
            case "ArrowLeft":
              e.preventDefault();
              moveLeft();
              break;
            case "ArrowRight":
              e.preventDefault();
              moveRight();
              break;
            case "Home":
              e.preventDefault();
              homeKeyPressed(e);
              break;
            case "End":
              e.preventDefault();
              endKeyPressed(e);
              break;
            case " ":
              if (inCellNavigation) {
                return;
              }
              spaceKeyPressed(e);
              break;
            case "Escape":
              e.preventDefault();
              escapeKeyPressed(e);
              break;
            case "Tab":
              if (e.shiftKey) { 
                e.preventDefault();
                return;
              }
              if (!inCellNavigation) { 
                getCellChildren(tableData[rowLimit - 1][colLimit - 1], true);
              } 
              tabKeyPressed(e);
              // if (table.contains(e.target)) {
              //     e.preventDefault();
              //     tabKeyPressed(e);
              //     moveRight();
              // }
              break;
          }
        };
      }

      if (!table.navTableMouseClick) {
        table.navTableMouseClick = function (e) {
          getTableData();
          var tdTag, tdParentNode;
        if (tableType === "normalTable") {
          tdTag = "td, th";
          tdParentNode = e.target.parentNode;
        } else if (tableType === "lyteTable") {
          tdTag = "lyte-td, lyte-th";
          tdParentNode = e.target.closest('lyte-td') || e.target.closest('lyte-th');
        } else if (tableType === "expressTable") {
          tdTag = "lyte-exptable-td, lyte-exptable-th";
          tdParentNode = e.target.closest('lyte-exptable-td') || e.target.closest('lyte-exptable-th');
        }
        try {
          var selectedRow = e.target.closest(tdTag).parentNode;
          var selRowIndex = tableRows.indexOf(selectedRow);
            var selColIndex = tableData[selRowIndex].indexOf(e.target);
            if (selColIndex < 0) {
              selColIndex = tableData[selRowIndex].indexOf(tdParentNode);
            }
          row = selRowIndex;
          col = selColIndex;
          clampToLoopRange();
          setLastActiveCell();

          getCellChildren(tableData[row][col]);
            if (focusableElems.length > 0 && focusableElems.indexOf(e.target) >= 0) {
              inCellNavigation = true;
              table.tableNavData.lastActiveMode = "inCell";
              focusableElemIndex = focusableElems.indexOf(e.target);
            } else {
              inCellNavigation = false;
              table.tableNavData.lastActiveMode = "cell";
            }
          } catch (err) {
            // ignore
          }
        };
      }

      if (params !== "destroy") {
        table.addEventListener("keydown", table.navTableKeyDown);
        table.addEventListener("click", table.navTableMouseClick);
      } else if (params === "destroy") {
        table.removeEventListener("keydown", table.navTableKeyDown);
        table.removeEventListener("click", table.navTableMouseClick);
        tableData.forEach(function (element) {
          element.forEach(function (elem) {
            elem.tabIndex = -1;
          });
        });
        focusableElems = tableRows = rowLimit = colLimit = null;
        focusableElemIndex = inCellNavigation = null;
        focusChange = cellChange = rowEnd = rowHome = tableEnd = tableHome = null;
      }
    };
  }
})();

// previous-manual-code
// (function () {
//   if ($L) {
//       $L.prototype.tableNavigator = function (params) {
//         var table = this[0], tableRows, tableData, rowLimit, colLimit, tableType;
//         var focusChange = function () { }, cellChange = function () { }, rowHome = function () { }, rowEnd = function () { }, tableHome = function () { }, tableEnd = function () { }; 
//           function setParams() { 
//             if (params) {
//               if (params.focusChange) { 
//                 focusChange = params.focusChange;
//               }
//               if (params.cellChange) { 
//                 cellChange = params.cellChange;
//               }
//               if (params.rowHome) { 
//                 rowHome = params.rowHome;
//               }
//               if (params.rowEnd) { 
//                 rowEnd = params.rowEnd;
//               }
//               if (params.tableHome) { 
//                 tableHome = params.tableHome;
//               }
//               if (params.tableEnd) { 
//                 tableEnd = params.tableEnd;
//               }
//             }
//           }
//           function setTableType() { 
//               if (table.nodeName === 'TABLE') { 
//                   tableType = "normalTable";
//               }else if (table.nodeName === 'LYTE-TABLE') {
//                   tableType = "lyteTable";
//               }else if (table.nodeName === 'LYTE-EXPRESSTABLE') {
//                   tableType = "expressTable";
//               }
//           }
//           function getTableData() { 
//               tableData = [];
//               if ( tableType === "normalTable") {
//                   // setting tabindex for table
//                   if (!table.hasAttribute("tabindex")) {
//                       table.tabIndex = -1;
//                   }
//                   // getting the tableRows
//                   tableRows = Array.from(table.rows);
//                   // getting tableData from tableRows
//                   removeUnwantedTRs();
//                   tableRows.forEach(function (element) {
//                       var currentRowData = element.getElementsByTagName("td");
//                       currentRowData = Array.from(currentRowData);
//                       tableData.push(currentRowData);
//                   });
//               } else if (tableType === "lyteTable") {
//                   var tableBody = table.querySelector('lyte-tbody');
//                   tableRows = Array.from(tableBody.querySelectorAll('lyte-tr'));
//                   removeUnwantedTRs();
//                   tableRows.forEach(function (element) {
//                       var currentRowData = element.querySelectorAll('lyte-td');
//                       currentRowData = Array.from(currentRowData);
//                       tableData.push(currentRowData);
//                   });
//               } else if (tableType === "expressTable") { 
//                   var tableBody = table.querySelector('lyte-exptable-tbody') || table.querySelector('.lyteExpOriginalTable');
//                   tableRows = Array.from(tableBody.querySelectorAll('lyte-exptable-tr'));
//                   removeUnwantedTRs();
//                   tableRows.forEach(function (element) {
//                       var currentRowData = element.querySelectorAll('lyte-exptable-td');
//                       currentRowData = Array.from(currentRowData);
//                       tableData.push(currentRowData);
//                   });
//               }
//                 function removeHeading() { 
//                   //removing the heading row
//                   tableData.forEach(function (element) {
//                     if (element.length === 0) {
//                         tableRows.splice(tableData.indexOf(element), 1);
//                         tableData.splice(tableData.indexOf(element), 1);
//                     }
//                   });
//                 }
//                 function removeUnwantedTRs() { 
//                   tableRows.forEach(function (elem) {
//                     if (hasIgnoreRow(elem) || !isVisible(elem)) { 
//                         tableRows.splice(tableRows.indexOf(elem), 1);
//                     }
//                   });
//                 }
//                 function removeNonVisibleTDs() { 
//                   let func = function(elem) {
//                     if (!isVisible(elem)) { 
//                       tableData[i].splice(tableData[i].indexOf(elem), 1);
//                     }
//                   }
//                   for (let i = 0; i < tableData.length; i++) {
//                     tableData[i].forEach(func);
//                   }
//               }
//                 function setTabIndex() { 
//                   //setting tabindex for the TDs
//                   tableData.forEach(function (element){
//                     element.forEach(function (elem) {
//                         elem.tabIndex = 0;
//                     });
//                   });
//                 }
//                 function hasIgnoreRow(elem){ 
//                   var ignoreRow = elem.getAttribute("lt-prop-ignore-row");
//                   if (ignoreRow === null || ignoreRow === "false") { ignoreRow = false; }
//                   else if (ignoreRow === "" || ignoreRow === "true") { ignoreRow = true; }
//                     return ignoreRow;
//                 }
//                 function isVisible (item) {
//                   return !!( item.offsetWidth || item.offsetHeight || item.getClientRects().length );
//                 }
//                 setParams();
//                 removeHeading();
//                 removeNonVisibleTDs();
//                 setTabIndex();
//               rowLimit = tableData.length;
//               colLimit = tableData[0].length;
//           }
//           setTableType();
//           getTableData();
//       //initializing flags =>
//       var row = 0, col = 0,
//       // enterFlags to allow navigation inside a cell
//       allowLeftNavigation = false, allowRightNavigation = false,
//       // initialFlags to allow once running functionalities
//       // verticalFlag to know if a vertical movement has happened.
//       atInitialRightNav = true, atInitialLeftNav = true, isVerticalChange = false,
//       focusableElems = [], focusableElemIndex = 0;
//       //focusableElemIndex for indexing the focusable elems in a cell
  
//   //registering the keydown function in the global object
// if (!table.navTableKeyDown) {
//     table.navTableKeyDown = function (e) {
//         getTableData();
//       //only if the target is present inside the table
//     if (table.contains(e.target)) {
//       switch (e.key) {
//         case "ArrowUp":
//           e.preventDefault();
//           upArrowPressed(e);
//           break;

//         case "ArrowDown":
//           e.preventDefault();
//           downArrowPressed(e);
//           break;

//         case "ArrowLeft":
//           e.preventDefault();
//           leftArrowPressed(e);
//           break;

//         case "ArrowRight":
//           e.preventDefault();
//           rightArrowPressed(e);
//           break;

//         case "Home":
//           e.preventDefault();
//           homeKeyPressed(e);
//           break;

//         case "End":
//           e.preventDefault();
//           endKeyPressed(e);
//           break;
//       }
//         //function to get all the focusable elements from a cell
//         function getCellChildren(cell) {
//           var cellChildren = Array.from(cell.children)
//           if (cellChildren.length > 0) {
//           focusableElems = [];
//           focusableElemIndex = 0;
//           for (let i = 0; i < cellChildren.length; i++) {
//               if (tableType !== "normalTable") {
//                   cellChildren[i].focus();
//                   let activeElem = document.activeElement;
//                   if (cellChildren[i].contains(activeElem)) { 
//                         focusableElems.push(activeElem);
//                   }
//               } else {
//                   if (!cellChildren[i].hasAttribute('disabled') && cellChildren[i].tabIndex > -1) {
//                       focusableElems.push(cellChildren[i]);
//                   }
//               }
//           }
//           } 
//           setfocusableElemIndex(cellChildren);
//           cellChildren = null;
//       }
//         //function to set the index of the focusable elem to focus
//       function setfocusableElemIndex(cellChildren) { 
//           if (cellChildren.length > 0) {
//               //to focus from last element
//               if (e.key === "ArrowLeft") {
//                 focusableElemIndex = focusableElems.length - 1;
//               }
//             } //if the cell doesn't contain focusable elements
//             else {
//               focusableElems = [];
//               focusableElemIndex = 0;
//             }
//       }
//         // reinitializing flags for horizontal navigation(right/left)
//       function reinitializeFlagsHor() { 
//           if (focusableElems.length > 0) {
//               allowRightNavigation = true;
//               allowLeftNavigation = true;
//               atInitialRightNav = true;
//               atInitialLeftNav = true;
//               isVerticalChange = false;
//             } else {
//               allowRightNavigation = false;
//               allowLeftNavigation = false;
//             }
//       }
//         // resetting the InitialFlags for vertical navigation(up/down)
//       function resetInitialFlagsVer() { 
//           atInitialLeftNav = true;
//           atInitialRightNav = true;
//       }
//         //code to navigate the focus in vertical navigation
//       function navigateVerticalFocus(direction) { 
//           //inside a cell
//           if (focusableElems.length > 0) {
//               isVerticalChange = true;
//               allowRightNavigation = true;
//               focusableElems[focusableElemIndex].focus();
//               focusableElemIndex++;
//               focusChange();
//               cellChange();
//           } 
//           //among cells
//           else {
//               allowLeftNavigation = false;
//               allowRightNavigation = false;
//               focusableElemIndex = 0;
//               focusableElems = [];
//               var _row;
//               if (direction === "up") {_row = row - 1}
//               else if (direction === "down") {_row = row + 1}
//               tableData[_row][col].focus();
//               focusChange();
//               cellChange();
//           } // if only one focusable elem
//           if (focusableElems.length === 1) {
//               allowRightNavigation = false;
//               allowLeftNavigation = false;
//           }
//       }
//         //resetting flags for horizontal navigation if only one elem is inside a cell
//       function singleElemSetFlags(){ 
//           allowRightNavigation = false;
//           allowLeftNavigation = false;
//           atInitialLeftNav = true;
//           atInitialRightNav = true;
//       }  
//         //resetting flags for horizontal navigation among the table cells
//       function tableCellNavResetFlag() { 
//           atInitialRightNav = true;
//           atInitialLeftNav = true;
//           isVerticalChange = false;
//           focusableElems = [];
//           focusableElemIndex = 0;
//       }    
//       function upArrowPressed(e) {
//           resetInitialFlagsVer();
//         if (row > 0) {
//             getCellChildren(tableData[row - 1][col]);
//             navigateVerticalFocus("up")
//           row--;
//         }
//       }
//       function downArrowPressed(e) {
//           resetInitialFlagsVer()
//         if (row < rowLimit - 1) {
//             getCellChildren(tableData[row + 1][col]);
//             navigateVerticalFocus("down")
//           row++;
//         }
//       }
//       function leftArrowPressed(e) {
//         if (e.shiftKey) {
//           allowLeftNavigation = false;
//           focusableElemIndex = 0;
//           focusableElems = [];
//           cellChange();
//         }
//         if (col > 0 && !allowLeftNavigation) {
//           getCellChildren(tableData[row][col - 1]);
//           reinitializeFlagsHor();
//         }
//         if (!allowLeftNavigation && col > 0) {
//             allowRightNavigation = false;
//             tableCellNavResetFlag();
//           tableData[row][col - 1].focus();
//           focusChange();
//           cellChange();
//           col--;
//         }
//         if (allowLeftNavigation && col > 0 && focusableElems.length > 0) {
//           allowRightNavigation = true;
//           if (focusableElemIndex >= 0 && focusableElemIndex < focusableElems.length) {
//             if (!atInitialLeftNav) {
//               focusableElemIndex--;
//             } else {
//               if (!isVerticalChange) {
//                 col--;
//                 cellChange();
//               }
//               atInitialRightNav = false;
//               atInitialLeftNav = false;
//             }
//             focusableElems[focusableElemIndex].focus();
//             focusChange();
//           }
//           if (focusableElems.length === 1) {
//               singleElemSetFlags()
          
//           } else {
//             if (focusableElemIndex === 0) {
//               allowLeftNavigation = false;
//             }
//             if (focusableElemIndex >= focusableElems.length - 1) {
//               allowRightNavigation = false;
//             }
//           }
//         }
//       }
//       function rightArrowPressed(e) {
//         if (e.shiftKey) {
//           allowRightNavigation = false;
//           focusableElemIndex = 0;
//           focusableElems = [];
//           cellChange();
//         }
//         if (col < colLimit - 1 && !allowRightNavigation) {
//           getCellChildren(tableData[row][col + 1]);
//           reinitializeFlagsHor();
//         }
//         if (!allowRightNavigation && col < colLimit - 1) {
//             tableCellNavResetFlag();
//           tableData[row][col + 1].focus();
//           focusChange();
//           cellChange();
//           col++;
//         }
//         if (allowRightNavigation && focusableElems.length > 0) {
//           allowLeftNavigation = true;
//           if (focusableElemIndex < focusableElems.length) {
//             if (!atInitialRightNav) {
//               focusableElemIndex++;
//             } else {
//               if (!isVerticalChange) {
//                 cellChange();
//                 col++;
//               }
//               atInitialRightNav = false;
//               atInitialLeftNav = false;
//             }
//           //   if (focusableElems.length === 1) {
//           //     focusableElemIndex = 0;
//           //   }
//             focusableElems[focusableElemIndex].focus();
//             focusChange();
//           }
//           if (focusableElems.length === 1) {
//               singleElemSetFlags()
//           } else {
//             if (focusableElemIndex >= focusableElems.length - 1) {
//               allowRightNavigation = false;
//             }
//             if (focusableElemIndex === 0) {
//               allowLeftNavigation = false;
//             }
//           }
//         }
//       }
//       function homeKeyPressed(e) {
//         //if meta key is pressed along with home -> move to first cell
//         if (e.metaKey) {
//           row = 0;
//           col = 1;
//         } else {
//           col = 1;
//           rowHome();
//         }
//         allowLeftNavigation = false;
//         leftArrowPressed(e);
//       }
//       function endKeyPressed(e) {
//         //if meta key is pressed along with end -> move to last cell
//         if (e.metaKey) { 
//           row = rowLimit - 1;
//           col = colLimit - 2;
//         } else {
//           col = colLimit - 2;
//           rowEnd();
//         }
//         allowRightNavigation = false;
//         rightArrowPressed(e);
//       }
//     }
//     let lengthMinus, homeChange;
//     if (isVerticalChange) {
//       homeChange = 1;
//       lengthMinus = 0;
//     } else {
//       homeChange = 0;
//       lengthMinus = 1;
//     } 
//     if (row === 0 && col === 0 && focusableElemIndex === homeChange) { 
//       tableHome();
//     }
//     if (row === rowLimit - 1 && col === colLimit - 1 && focusableElemIndex === (focusableElems.length - lengthMinus)) { 
//       tableEnd();
//       getTableData();
//     }
//   };
// }
// if (!table.navTableMouseClick) {
//     table.navTableMouseClick = function (e) {
//         getTableData();
//     // getting the Selected Row and Selected Column
//         var tdTag, tdParentNode;
//         if (tableType === "normalTable") {
//             tdTag = "td";
//             tdParentNode = e.target.parentNode;
//         } else if (tableType === "lyteTable") { 
//             tdTag = "lyte-td";
//             tdParentNode = e.target.closest('lyte-td');
//         } else if (tableType === "expressTable") { 
//             tdTag = "lyte-exptable-td";
//             tdParentNode = e.target.closest('lyte-exptable-td');
//         }
//         try {
//           var selectedRow = e.target.closest(tdTag).parentNode;
//           var selRowIndex = tableRows.indexOf(selectedRow);
//           var selColIndex = tableData[selRowIndex].indexOf(e.target);
//           if (selColIndex < 0) {
//             selColIndex = tableData[selRowIndex].indexOf(tdParentNode);
//       }
//       // setting row and col
//         row = selRowIndex;
//         col = selColIndex;
        
//       // getting the focusable elems in the clicked cell
//       var cellChildren = Array.from(tableData[row][col].children);
//       if (cellChildren.length > 0) {
//           focusableElems = [];
//           for (let i = 0; i < cellChildren.length; i++) {
//               if (tableType !== "normalTable") {
//                   cellChildren[i].focus();
//                   let activeElem = document.activeElement;
//                   if (cellChildren[i].contains(activeElem)) { 
//                         focusableElems.push(activeElem);
//                   }
//               } else {
//                   if (!cellChildren[i].hasAttribute('disabled') && cellChildren[i].tabIndex > -1) {
//                       focusableElems.push(cellChildren[i]);
//                   }
//               }
//           }
//           cellChildren = null;
//           let isTDClicked;
//         // if the td containing the target is clicked
//           if (!focusableElems.includes(e.target)) {
//               isTDClicked = true;
//               focusableElems[0].focus();
//         }
//         // if the target is directly clicked
//           else {
//               var target = e.target;
//               var assignDirectFocus = function () {
//                 if (target.tabIndex > -1) {
//                     target.focus();
//                 } else { 
//                     target = target.parentNode;
//                     assignDirectFocus();
//                 }
//               }
//               assignDirectFocus();
//         }
//         // target is the first focusable elem
//           if (focusableElems.indexOf(e.target) === 0 || focusableElems.indexOf(e.target) === -1) {
//               allowLeftNavigation = false;
//               allowRightNavigation = true;
//           }
//           // target is the last focusable elem
//           else if (
//               focusableElems.indexOf(e.target) ===
//               focusableElems.length - 1
//           ) {
//               allowLeftNavigation = true;
//               allowRightNavigation = false;
//           }
//           // target is a middle focusable elem
//           else if (
//               focusableElems.indexOf(e.target) > 0 &&
//               focusableElems.indexOf(e.target) < focusableElems.length - 1
//           ) {
//               allowLeftNavigation = true;
//               allowRightNavigation = true;
//           }
//         // target is the only focusable elem
//         if (focusableElems.length === 1) {
//           allowLeftNavigation = false;
//           allowRightNavigation = false;
//         }
//         if (isTDClicked) { focusableElemIndex = 0; }
//         else { focusableElemIndex = focusableElems.indexOf(e.target); }  
//         isVerticalChange = false;
//         atInitialLeftNav = false;
//         atInitialRightNav = false;
//       }
//       // no focusable elem in the TD
//       else {
//         e.target.focus();
//         focusableElems = [];
//         focusableElemIndex = 0;
//         allowLeftNavigation = false;
//         allowRightNavigation = false;
//         }
//       } catch (e) {
//           // error handling goes here
//       }
//   };
// }

// if (params !== "destroy") {
//   table.addEventListener("keydown", table.navTableKeyDown);
//   table.addEventListener("click", table.navTableMouseClick);
// } else if (params === "destroy") {
//   table.removeEventListener("keydown", table.navTableKeyDown);
//     table.removeEventListener("click", table.navTableMouseClick);
//     tableData.forEach(function (element){
//       element.forEach(function (elem) {
//           elem.tabIndex = -1;
//       });
//     });
//     focusableElems = tableRows = rowLimit = colLimit = allowLeftNavigation =
//     focusableElemIndex = allowRightNavigation = atInitialLeftNav =
//     cellChildren = atInitialRightNav = isVerticalChange =
//     focusChange = cellChange = rowEnd = rowHome = tableEnd = tableHome = null;
// }
//   };
//   }
// })();

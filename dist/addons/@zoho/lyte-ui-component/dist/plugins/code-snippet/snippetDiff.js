/**
 * Diff utility plugin for lyte-code-snippet.
 * Provides LCS-based line diff computation.
 *
 * @plugin diff
 * plugins/code-snippet/snippetDiff.js
 */
( function() {

	$L.snippets.diff = {
		/**
		 * Compute a line-based diff between two code strings using the LCS algorithm.
		 * @param {string} oldCode The original code
		 * @param {string} newCode The modified code
		 * @returns {Array} Array of diff entries:
		 *   { type: 'added'|'removed'|'modified'|'unchanged',
		 *     oldLineNum: number|null, newLineNum: number|null,
		 *     oldContent: string, newContent: string }
		 */
		computeDiff: function( oldCode, newCode ) {
			var oldLines = splitLines( oldCode || '' );
			var newLines = splitLines( newCode || '' );

			var lcsTable = buildLCSTable( oldLines, newLines );
			var rawDiff = backtrack( lcsTable, oldLines, newLines );

			return mergeModifiedLines( rawDiff );
		}
	};

	/**
	 * Split code into lines, preserving empty trailing line only if content ends with newline.
	 * @param {string} code
	 * @returns {Array<string>}
	 */
	function splitLines( code ) {
		if( code === '' ) {
			return [];
		}
		return code.split( '\n' );
	}

	/**
	 * Build the LCS (Longest Common Subsequence) table.
	 * dp[i][j] = length of LCS of oldLines[0..i-1] and newLines[0..j-1]
	 * @param {Array<string>} oldLines
	 * @param {Array<string>} newLines
	 * @returns {Array<Array<number>>}
	 */
	function buildLCSTable( oldLines, newLines ) {
		var m = oldLines.length;
		var n = newLines.length;
		var dp = [];

		for( var i = 0; i <= m; i++ ) {
			dp[ i ] = [];
			for( var j = 0; j <= n; j++ ) {
				if( i === 0 || j === 0 ) {
					dp[ i ][ j ] = 0;
				} else if( oldLines[ i - 1 ] === newLines[ j - 1 ] ) {
					dp[ i ][ j ] = dp[ i - 1 ][ j - 1 ] + 1;
				} else {
					dp[ i ][ j ] = Math.max( dp[ i - 1 ][ j ], dp[ i ][ j - 1 ] );
				}
			}
		}

		return dp;
	}

	/**
	 * Backtrack through the LCS table to produce a raw diff.
	 * Raw diff contains 'unchanged', 'removed', and 'added' entries only.
	 * @param {Array<Array<number>>} dp
	 * @param {Array<string>} oldLines
	 * @param {Array<string>} newLines
	 * @returns {Array}
	 */
	function backtrack( dp, oldLines, newLines ) {
		var result = [];
		var i = oldLines.length;
		var j = newLines.length;

		while( i > 0 || j > 0 ) {
			if( i > 0 && j > 0 && oldLines[ i - 1 ] === newLines[ j - 1 ] ) {
				result.push( {
					type: 'unchanged',
					oldLineNum: i,
					newLineNum: j,
					oldContent: oldLines[ i - 1 ],
					newContent: newLines[ j - 1 ]
				} );
				i--;
				j--;
			} else if( j > 0 && ( i === 0 || dp[ i ][ j - 1 ] >= dp[ i - 1 ][ j ] ) ) {
				result.push( {
					type: 'added',
					oldLineNum: null,
					newLineNum: j,
					oldContent: '',
					newContent: newLines[ j - 1 ]
				} );
				j--;
			} else {
				result.push( {
					type: 'removed',
					oldLineNum: i,
					newLineNum: null,
					oldContent: oldLines[ i - 1 ],
					newContent: ''
				} );
				i--;
			}
		}

		result.reverse();
		return result;
	}

	/**
	 * Post-processing: merge consecutive remove+add pairs into 'modified' entries.
	 * A remove immediately followed by an add (with no unchanged in between) becomes modified.
	 * @param {Array} rawDiff
	 * @returns {Array}
	 */
	function mergeModifiedLines( rawDiff ) {
		var merged = [];
		var i = 0;

		while( i < rawDiff.length ) {
			var entry = rawDiff[ i ];

			if( entry.type === 'removed' ) {
				// Collect consecutive removes
				var removes = [];
				while( i < rawDiff.length && rawDiff[ i ].type === 'removed' ) {
					removes.push( rawDiff[ i ] );
					i++;
				}

				// Collect consecutive adds that follow
				var adds = [];
				while( i < rawDiff.length && rawDiff[ i ].type === 'added' ) {
					adds.push( rawDiff[ i ] );
					i++;
				}

				// Pair removes with adds to create modified entries
				var pairCount = Math.min( removes.length, adds.length );

				for( var k = 0; k < pairCount; k++ ) {
					merged.push( {
						type: 'modified',
						oldLineNum: removes[ k ].oldLineNum,
						newLineNum: adds[ k ].newLineNum,
						oldContent: removes[ k ].oldContent,
						newContent: adds[ k ].newContent
					} );
				}

				// Remaining unpaired removes
				for( var k = pairCount; k < removes.length; k++ ) {
					merged.push( removes[ k ] );
				}

				// Remaining unpaired adds
				for( var k = pairCount; k < adds.length; k++ ) {
					merged.push( adds[ k ] );
				}
			} else {
				merged.push( entry );
				i++;
			}
		}

		return merged;
	}

} )();

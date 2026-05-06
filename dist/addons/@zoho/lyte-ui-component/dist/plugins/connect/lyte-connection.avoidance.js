;( function(){
	if( typeof $L != "undefined" ){

		// function draw_line( item ){

		// }

		function modify_range_multiple( ranges, details, ignoreParent, data, prev_point, next_point ){
			var is_hori = ranges.length > 0 ? ranges[0].is_hori : true;

			var processShape = function(__details){
				var __cur = __details.position,
				__left = __cur.left + ( __details.x_diff || 0 ),
				__top = __cur.top + ( __details.y_diff || 0 ),
				__right = __left + __cur.width,
				__bottom = __top + __cur.height;

				var __len = ranges.length;
				for( var i = 0; i < __len; i++ ){
					var obj = ranges[ i ],
					obj_right = obj.right,
					obj_left = obj.left,
					obj_top = obj.top,
					obj_bottom = obj.bottom,
					__mid = obj.mid;

					if( is_hori ){
						if( __left >= obj_right || __right <= obj_left ){
							continue;
						}

						if( __top <= obj_top && __bottom >= obj_bottom ){
							obj.top = obj.bottom = __mid;
							continue;
						}

						var needs_split = __top > obj_top && __bottom < obj_bottom;
						if( needs_split ){
							var obj1 = {
								is_hori: is_hori,
								mid: __mid,
								left: obj_left,
								right: obj_right,
								top: obj_top,
								bottom: __top
							};
							var obj2 = {
								is_hori: is_hori,
								mid: __mid,
								left: obj_left,
								right: obj_right,
								top: __bottom,
								bottom: obj_bottom
							};
							ranges.splice( i, 1, obj1, obj2 );
							__len++;
							i++;
						} else {
							if( __bottom > obj_top && __top <= obj_top ){
								obj.top = __bottom;
							}
							if( __top < obj_bottom && __bottom >= obj_bottom ){
								obj.bottom = __top;
							}
						}
					} else {
						if( __top >= obj.bottom || __bottom <= obj.top ){
							continue;
						}

						if( __left <= obj_left && __right >= obj_right ){
							obj.left = obj.right = __mid;
							continue;
						}

						var needs_split = __left > obj_left && __right < obj_right;
						if( needs_split ){
							var obj1 = {
								is_hori: is_hori,
								mid: __mid,
								top: obj_top,
								bottom: obj_bottom,
								left: obj_left,
								right: __left
							};
							var obj2 = {
								is_hori: is_hori,
								mid: __mid,
								top: obj_top,
								bottom: obj_bottom,
								left: __right,
								right: obj_right
							};
							ranges.splice( i, 1, obj1, obj2 );
							__len++;
							i++;
						} else {
							if( __right > obj_left && __left <= obj_left ){
								obj.left = __right;
							}
							if( __left < obj_right && __right >= obj_right ){
								obj.right = __left;
							}
						}
					}
				}
			};

				// Unified corner logic: eliminate ranges that would cause prev/next segments to intersect shapes
			var applyCornerConstraint = function(prev_corner_point, next_corner_point){
				if( (!prev_corner_point && !next_corner_point) || !details || !ranges[0] ){
					return;
				}

				var obj = ranges[0]; // Only one range at this point

				var processCorner = function(__details){
					var __cur = __details.position;
					// Shape bounds without buffer - corner logic only prevents intersection
					var __left = __cur.left + ( __details.x_diff || 0 ),
					__right = __cur.left + ( __details.x_diff || 0 ) + __cur.width,
					__top = __cur.top + ( __details.y_diff || 0 ),
					__bottom = __cur.top + ( __details.y_diff || 0 ) + __cur.height;

					if( is_hori ){
						// Current segment is HORIZONTAL (adjusting Y)
						// Corner segments are VERTICAL at prev/next x positions
						// Check if shape's X overlaps with either corner segment's X
						var corner_x, corner_y;
						
						if( prev_corner_point && __left <= prev_corner_point.x && prev_corner_point.x <= __right ){
							corner_x = prev_corner_point.x;
							corner_y = prev_corner_point.y;
						} else if( next_corner_point && __left <= next_corner_point.x && next_corner_point.x <= __right ){
							corner_x = next_corner_point.x;
							corner_y = next_corner_point.y;
						}
						
						if( corner_x != undefined && corner_y != undefined ){
							var shape_center_y = ( __top + __bottom ) / 2;

							if( shape_center_y > corner_y ){
								// Shape is BELOW corner point
								// Eliminate ranges where top >= shape.top
								if( obj.top >= __top ){
									obj.top = obj.bottom; // Invalidate range // corner point is not in range
								} else if( obj.bottom > __top ){
									obj.bottom = __top;
								}
							} else if( shape_center_y < corner_y ){
								// Shape is ABOVE corner point
								// Eliminate ranges where bottom <= shape.bottom
								if( obj.bottom <= __bottom ){
									obj.top = obj.bottom; // Invalidate range // corner point is not in range
								} else if( obj.top < __bottom ){
									obj.top = __bottom;
								}
							}
						}
					} else {
						// Current segment is VERTICAL (adjusting X)
						// Corner segments are HORIZONTAL at prev/next y positions
						// Check if shape's Y overlaps with either corner segment's Y
						var corner_x, corner_y;
						
						if( prev_corner_point && __top <= prev_corner_point.y && prev_corner_point.y <= __bottom ){
							corner_x = prev_corner_point.x;
							corner_y = prev_corner_point.y;
						} else if( next_corner_point && __top <= next_corner_point.y && next_corner_point.y <= __bottom ){
							corner_x = next_corner_point.x;
							corner_y = next_corner_point.y;
						}
						
						if( corner_x != undefined && corner_y != undefined ){
							var shape_center_x = ( __left + __right ) / 2;

							if( shape_center_x > corner_x ){
								// Shape is RIGHT of corner point
								// Eliminate ranges where left >= shape.left
								if( obj.left >= __left ){
									obj.left = obj.right; // Invalidate range // corner point is not in range
								} else if( obj.right > __left ){
									obj.right = __left;
								}
							} else if( shape_center_x < corner_x ){
								// Shape is LEFT of corner point
								// Eliminate ranges where right <= shape.right
								if( obj.right <= __right ){
									obj.left = obj.right; // Invalidate range // corner point is not in range
								} else if( obj.left < __right ){
									obj.left = __right;
								}
							}
						}
					}
				};

				for (var key in details) {
					var value = details[key];
					if (ignoreParent.includes(key) && value.data) {
						var parentPos = value.position;
						value.data.children.forEach(function (curChild) {
							var childElem = data.get_element(curChild.id, key);
							processCorner($L.extend(true, { position: { left: parentPos.left + childElem.offsetLeft, top: parentPos.top + childElem.offsetTop, width: childElem.offsetWidth, height: childElem.offsetHeight } }, curChild));
						});
					} else {
						processCorner(value);
					}
				}
			};

			// Apply constraints for both prev and next corner points in single pass
			applyCornerConstraint(prev_point, next_point);

			for (var key in details) {
				var value = details[key];
				if (ignoreParent.includes(key) && value.data) {
					var parentPos = value.position;
					value.data.children.forEach(function (curChild) {
						var childElem = data.get_element(curChild.id, key);
						processShape($L.extend(true, { position: { left: parentPos.left + childElem.offsetLeft, top: parentPos.top + childElem.offsetTop, width: childElem.offsetWidth, height: childElem.offsetHeight } }, curChild));
					});
				} else {
					processShape(value);
				}
			}
		}

		function check_boundary_with_shape_multiple( pt1, pt2, details, ignoreParent, data, prev_point, next_point ){
			var x1 = pt1.x,
			x2 = pt2.x,
			y1 = pt1.y,
			y2 = pt2.y,
			is_hori = y1 == y2,
			inf = Infinity,
			x = 'x',
			y = 'y',
			__left = 'left',
			__right = 'right',
			__top = 'top',
			__bottom = 'bottom';

			if( !is_hori ){
				y = 'x';
				x = 'y';
				__left = 'top';
				__right = 'bottom';
				__top = 'left';
				__bottom = 'right';
				var temp1 = x1,
				temp2 = x2;

				x1 = y1;
				x2 = y2;

				y1 = temp1;
				y2 = temp2;
			}

			var ranges = [{
				is_hori : is_hori,
				mid : pt1[ y ],
				[ __left ] : Math.min( x1, x2 ),
				[ __right ] : Math.max( x1, x2 ),
				[ __top ] : -inf,
				[ __bottom ] : inf
			}];

			modify_range_multiple( ranges, details, ignoreParent, data, prev_point, next_point );

			return ranges.filter( function( range ){
				return range[ __top ] < range[ __bottom ];
			});
		}

 		function modify_range( obj, details, ignoreParent, data ){
			var getRange = function(__details){
				var __cur = __details.position,
				__left = __cur.left + ( __details.x_diff || 0 ),
				__top = __cur.top + ( __details.y_diff || 0 ),
				__right = __left + __cur.width,
				__bottom = __top + __cur.height,
				is_hori = obj.is_hori,
				obj_right = obj.right,
				obj_left = obj.left,
				obj_top = obj.top,
				obj_bottom = obj.bottom,
				__mid = obj.mid;

				if( is_hori ){
					if( __left >= obj_right || __right <= obj_left ){
						return;
					}

					if( __top < obj_top && __bottom > obj_bottom ){
						obj.top = obj.bottom = obj.mid;
					}

					if( __bottom <= __mid ){
						obj.top = Math.max( obj_top, __bottom );
					}
					if( __top >= __mid ){
						obj.bottom = Math.min( obj_bottom, __top );
					}

				} else {
					if( __top >= obj.bottom || __bottom <= obj.top ){
						return;
					}

					if( __left < obj_left && __right > obj_right ){
						obj.left = obj.right = obj.mid;
					}

					if( __right <= __mid ){
						obj.left = Math.max( obj_left, __right );
					}
					if( __left >= __mid ){
						obj.right = Math.min( obj_right, __left );
					}
				}
			}
			for (var key in details) {
				var value = details[key];
				if (ignoreParent.includes(key) && value.data) {
					var parentPos = value.position;
					value.data.children.forEach(function (curChild) {
						var childElem = data.get_element(curChild.id, key);
						getRange($L.extend(true, { position: { left: parentPos.left + childElem.offsetLeft, top: parentPos.top + childElem.offsetTop, width: childElem.offsetWidth, height: childElem.offsetHeight } }, curChild));
					});
				} else {
					getRange(value);
				}
			}
		}

		function check_boundary_with_shape( pt1, pt2, details, ignoreParent, data ){
			var x1 = pt1.x,
			x2 = pt2.x,
			y1 = pt1.y,
			y2 = pt2.y,
			is_hori = y1 == y2,
			obj = {
				is_hori : is_hori
			},
			inf = Infinity,
			x = 'x',
			y = 'y',
			__left = 'left',
			__right = 'right',
			__top = 'top',
			__bottom = 'bottom';

			if( !is_hori ){
				y = 'x';
				x = 'y';
				__left = 'top';
				__right = 'bottom';
				__top = 'left';
				__bottom = 'right';
				var temp1 = x1,
				temp2 = x2;

				x1 = y1;
				x2 = y2;

				y1 = temp1;
				y2 = temp2;
			}

			obj.mid = pt1[ y ];
			obj[ __left ] = Math.min( x1, x2 );
			obj[ __right ] = Math.max( x1, x2 );
			obj[ __top ] = -inf;
			obj[ __bottom ] = inf;

			modify_range( obj, details, ignoreParent, data );

			return obj;
		}

		function check_with_other_line( boundary, is_hori, connections, redraw, custom_buffer ){

			var ranges = [ boundary ],
			__mid = boundary.mid;

			connections.forEach( function( __item ){
				var pts = __item.points,
				stroke = custom_buffer || ( __item.stroke / 2 );

				pts.forEach( function( item, index ){
					if( !index ){
						return;
					}
					var pt1 = pts[ index - 1 ],
					pt2 = item,
					__is_hori = pt1.y == pt2.y,
					y = is_hori ? 'y' : 'x',
					x = is_hori ? 'x' : 'y',
					__top = is_hori ? 'top' : 'left',
					__bottom = is_hori ? 'bottom' : 'right',
					__left = is_hori ? 'left' : 'top',
					__right = is_hori ? 'right' : 'bottom';

					if( is_hori != __is_hori ){
						return;
					}

					var max_x = Math.max( pt1[ x ], pt2[ x ] ),
					min_x = Math.min( pt1[ x ], pt2[ x ] ),
					__len = ranges.length;

					for( var i = 0; i < __len; i++ ){
						var __cur = ranges[ i ],
						top_val = __cur[ __top ],
						bottom_val = __cur[ __bottom ],
						left_val = __cur[ __left ],
						right_val = __cur[ __right ],
						hit_pt = pt1[ y ];

						if( hit_pt < top_val || hit_pt > bottom_val || left_val >= max_x || right_val <= min_x ){
							continue;
						}

						var obj1 = {
							mid :  __mid
						},
						obj2 = {
							mid : __mid
						},
						fn = function( obj ){
							obj[ __left ] = __cur[ __left ];
							obj[ __right ] = __cur[ __right ];

							if( obj[ __top ] != obj[ __bottom ] ){
								ranges.splice( ++i, 0, obj );
								__len++;
							}
						};

						obj1[ __bottom ] = Math.max( obj1[ __top ] = __cur[ __top ], hit_pt - stroke );
						obj2[ __top ] = Math.min( obj2[ __bottom ] = __cur[ __bottom ], hit_pt + stroke );

						ranges.splice( i--, 1 );
						__len--;

						fn( obj1 );
						fn( obj2 );

						push_if_not( redraw, __item.elem );
					}
				});	
			});

			return ranges;
		}

		function push_if_not( arr, value ){
			if( arr.indexOf( value ) == -1 ){
				arr.push( value );
			}
		}

		function find_nearest( ranges, is_hori ){
			var distance = Infinity,
			selected,
			__left = is_hori ? 'top' : 'left',
			__right = is_hori ? 'bottom' : 'right';

			ranges.forEach( function( item ){
				var mid = item.mid,
				__dist;

				if( item[ __left ] <= mid && item[ __right ] >= mid ){
					__dist = 0;
				} else {
					__dist = Math.min( Math.abs( item[ __left ] - mid ), Math.abs( item[ __right ] - mid ) );
				}

				if( __dist < distance ){
					distance = __dist;
					selected = item;
				}
			});

			return {
				selected : selected,
				distance : distance
			}
		}

		function sort_ranges_by_distance( ranges, is_hori, threshold ){
			var __left = is_hori ? 'top' : 'left',
			__right = is_hori ? 'bottom' : 'right';

			// Early rejection: filter out boundaries that are definitely too narrow
			if( threshold ){
				ranges = ranges.filter( function( range ){
					return ( range[ __right ] - range[ __left ] ) >= threshold;
				});
			}

			return ranges.sort( function( a, b ){
				var mid = a.mid,
				dist_a, dist_b;

				if( a[ __left ] <= mid && a[ __right ] >= mid ){
					dist_a = 0;
				} else {
					dist_a = Math.min( Math.abs( a[ __left ] - mid ), Math.abs( a[ __right ] - mid ) );
				}

				if( b[ __left ] <= mid && b[ __right ] >= mid ){
					dist_b = 0;
				} else {
					dist_b = Math.min( Math.abs( b[ __left ] - mid ), Math.abs( b[ __right ] - mid ) );
				}

				return dist_a - dist_b;
			});
		}

		function has_acceptable_width( ranges, threshold, is_hori ){
			var __top = is_hori ? 'top' : 'left',
			__bottom = is_hori ? 'bottom' : 'right';

			for( var i = 0; i < ranges.length; i++ ){
				var width = ranges[ i ][ __bottom ] - ranges[ i ][ __top ];
				if( width >= threshold ){
					return true;
				}
			}
			return false;
		}

		function addTextboxRangesToDetails( details, data ){
			if( !( data && data.textBoxRanges && details ) ){
				return details;
			}

			details = $L.extend( true, {}, details );

			for( var key in data.textBoxRanges ){
				var textbox = data.textBoxRanges[ key ],
				pos = textbox.position;

				details[ key ] = {
					position: {
						left: pos.left,
						top: pos.top,
						width: textbox.dimension.width,
						height: textbox.dimension.height
					}
				};
			}

			return details;
		}

		function resolve_textbox_target( range, current_axis, required_perpendicular, offset, __top, __bottom ){
			var half_required = required_perpendicular * 0.5,
			top_bound = range[ __top ],
			bottom_bound = range[ __bottom ],
			has_top = isFinite( top_bound ),
			has_bottom = isFinite( bottom_bound ),
			min_allowed,
			max_allowed,
			target,
			moved_side;

			if( has_top && has_bottom ){
				min_allowed = top_bound + half_required;
				max_allowed = bottom_bound - half_required;
			} else if( has_top ){
				min_allowed = top_bound + half_required;
				max_allowed = Infinity;
			} else if( has_bottom ){
				min_allowed = -Infinity;
				max_allowed = bottom_bound - half_required;
			} else {
				return { value: current_axis, distance: 0 };
			}

			if( isFinite( min_allowed ) && isFinite( max_allowed ) && min_allowed > max_allowed ){
				return null;
			}

			target = current_axis;
			if( isFinite( min_allowed ) && current_axis < min_allowed ){
				target = min_allowed;
				moved_side = 'min';
			} else if( isFinite( max_allowed ) && current_axis > max_allowed ){
				target = max_allowed;
				moved_side = 'max';
			}

			if( moved_side ){
				var room = max_allowed - min_allowed,
				buffer = Math.min( offset, room * 0.5 );

				if( moved_side == 'min' ){
					if( isFinite( max_allowed ) ){
						target = Math.min( max_allowed, target + buffer );
					} else {
						target = target + offset;
					}
				} else {
					if( isFinite( min_allowed ) ){
						target = Math.max( min_allowed, target - buffer );
					} else {
						target = target - offset;
					}
				}
			}

			return {
				value: target,
				distance: Math.abs( target - current_axis )
			};
		}

		function process_multi_range_check( i, points, y, pt1, pt2, details, ignoreParent, data, is_hori, connections, __redraw, custom_buffer, stroke, can_check_textbox_fit, required_perpendicular ){
			var prev_point = i > 0 ? points[ i - 1 ] : null;
			var next_point = i < points.length - 2 ? points[ i + 2 ] : null;
			var boundaries = check_boundary_with_shape_multiple( pt1, pt2, details, ignoreParent, data, prev_point, next_point );
			var ranges, noSpaceFound = false;
			
			if( boundaries.length === 0 ){
				noSpaceFound = true;
			} else {
				var threshold = Math.max( custom_buffer * 2, stroke );
				if( can_check_textbox_fit ){
					threshold = Math.max( threshold, required_perpendicular );
				}

				boundaries = sort_ranges_by_distance( boundaries, is_hori, threshold );
				
				if( boundaries.length === 0 ){
					noSpaceFound = true;
				} else {
					for( var j = 0; j < boundaries.length; j++ ){
						ranges = check_with_other_line( boundaries[ j ], is_hori, connections, __redraw, custom_buffer );
						
						if( has_acceptable_width( ranges, threshold, is_hori ) ){
							break;
						} else {
							ranges = [];
						}
					}

					if( !ranges || ranges.length === 0 ){
						noSpaceFound = true;
					}
				}
			}

			return { ranges: ranges, noSpaceFound: noSpaceFound };
		}

		function check_avoidance( points, details, connections, svg, i, redraw, offset, stroke, ignoreParent, data ){
			if( connections.length == 0 ){
				return;
			}

			var check_other =  i == 0 || i == points.length - 2,
			pt1 = points[ i ],
			pt2 = points[ i + 1 ],
			is_hori = pt1.y == pt2.y;

			if( is_hori && pt1.x == pt2.x ){
				return;
			}

			var custom_buffer = data.connection_min_buffer || 0,
			__redraw = [],
			ranges,
			boundary,
			x = is_hori ? 'x' : 'y',
			y = is_hori ? 'y' : 'x',
			__left = is_hori ? 'left' : 'top',
			__right = is_hori ? 'right' : 'bottom',
			__top = is_hori ? 'top' : 'left',
			__bottom = is_hori ? 'bottom' : 'right',
			textbox_space_unavailable = $L( svg ).data( 'textboxSpaceNotAvailable' ),
			textbox_dim = svg.__textbox_space_check ? svg.__textbox_space_check.dimension : null,
			required_parallel = textbox_dim ? ( is_hori ? textbox_dim.width : textbox_dim.height ) : 0,
			required_perpendicular = textbox_dim ? ( is_hori ? textbox_dim.height : textbox_dim.width ) : 0,
			segment_length = Math.abs( pt1[ x ] - pt2[ x ] ),
			can_check_textbox_fit = textbox_space_unavailable && textbox_dim && segment_length >= required_parallel,
			inf = Infinity,
			current_axis = pt1[ y ],
			multiRangeCheck = data.connection_multi_range_check && !check_other,
			noSpaceFound = false;

			if( multiRangeCheck ){
				var result = process_multi_range_check( i, points, y, pt1, pt2, details, ignoreParent, data, is_hori, connections, __redraw, custom_buffer, stroke, can_check_textbox_fit, required_perpendicular );
				ranges = result.ranges;
				noSpaceFound = result.noSpaceFound;
			}
			
			if( !multiRangeCheck || noSpaceFound ){
				boundary = check_boundary_with_shape( pt1, pt2, details, ignoreParent, data );
				ranges = check_with_other_line( boundary, is_hori, connections, __redraw, multiRangeCheck ? 0 : custom_buffer );
			}

			// Filter ranges that can fit the textbox (perpendicular dimension check)
			var fitting_ranges = can_check_textbox_fit ? ranges.filter( function( item ){
				return ( item[ __bottom ] - item[ __top ] ) >= required_perpendicular;
			}) : [],
			has_fitting_ranges = fitting_ranges.length > 0,
			should_reposition = ranges.length > 1 || ( has_fitting_ranges && ranges.length == 1 );

			if( should_reposition ){
				var __near,
				textbox_target_value;

				// Case: Textbox fitting is needed - find best fitting range
				if( has_fitting_ranges ){
					var best_fit_range = null,
					best_fit_distance = Infinity,
					best_fit_value;

					fitting_ranges.forEach( function( range ){
						var fit = resolve_textbox_target( range, current_axis, required_perpendicular, offset, __top, __bottom );
						if( fit && fit.distance < best_fit_distance ){
							best_fit_distance = fit.distance;
							best_fit_range = range;
							best_fit_value = fit.value;
						}
					});

					if( best_fit_range ){
						__near = best_fit_range;
						textbox_target_value = best_fit_value;

						// Already at target position - mark done and exit
						if( best_fit_distance < 0.01 ){
							$L( svg ).removeData( 'textboxSpaceNotAvailable' );
							return;
						}
					}
				}

				// Fallback: No fitting range found - use normal nearest avoidance
				if( !__near ){
					var plain_near = find_nearest( ranges, is_hori );
					__near = plain_near.selected;

					// Already centered with enough clearance - no move needed
					if( plain_near.distance === 0 ){
						var diff = Math.min( Math.abs( __near[ __top ] - __near.mid ), Math.abs( __near[ __bottom ] - __near.mid ) );
						if( diff >= offset ){
							return;
						}
					}
				}

				// Apply repositioning
				// For first/last segments, collect redraws but don't move ourselves
				if( check_other ){
					__redraw.forEach( push_if_not.bind( this,redraw ) );
				} else {
					var cur_height = __near[ __bottom ] - __near[ __top ],
					inf = Infinity,
					fn = function(){
						var to_top = __near[ __top ],
						to_bottom = __near[ __bottom ],
						__diff = to_bottom - to_top,
						__value_to_be,
						to_mid = __near.mid;

						if( to_top == -inf ){
							__value_to_be = to_bottom - offset;
						} else {
							if( cur_height == inf ){
								__value_to_be = to_top + offset;
							} else {
								if( __diff > 2 * offset ){
									if( Math.abs( to_top - to_mid ) > Math.abs( to_bottom - to_mid ) ){
										__value_to_be = to_bottom - offset;
									} else {
										__value_to_be = to_top + offset;
									}
								} else {
									__value_to_be = to_top + cur_height * 0.5;
								}
							}
						}

						pt1[ y ] = pt2[ y ] = __value_to_be;
					};

					if( textbox_target_value != void 0 ){
						pt1[ y ] = pt2[ y ] = textbox_target_value;
					} else if( cur_height >= offset ){
						fn();
					} else {
						ranges.sort( function( a, b ){
							return ( b[ __bottom ] - b[ __top ] ) - ( a[ __bottom ] - a[ __top ] );
						});

						__near = ranges[ 0 ];
						cur_height = __near[ __bottom ] - __near[ __top ];
						fn();
					}

					if( has_fitting_ranges ){
						$L( svg ).removeData( 'textboxSpaceNotAvailable' );
					}

					svg.__modified = true;
				}
			}


		}

		$L.elbow.avoidLine = function( svg, data, ignore, ref_x, ref_y ){
			var points,
			connections = [],
			__ns = 'lyteConnect';

			Array.from( svg.parentNode.getElementsByClassName( __ns + 'ionContainer' ) ).forEach( function( item ){
				var $elem = $L( item ),
				__data = $elem.data(),
				__points = __data.absolute_points;

				if( !__points || $elem.hasClass( __ns + 'HiddenElem' ) ){
					return;
				}

				if( item == svg ){
					points = __points;
					return;
				}

				if(__data.isGoingToUpdate){
					return;
				}

				connections.push({
					elem : item,
					points : __points,
					data : __data,
					stroke : 2,
					dom : $elem
				});
			});

			var _len = points.length - 1,
			redraw = [],
			offset = 20,
			stroke = 2,
			connect = svg.closest( 'lyte-connect' ),
			details = connect ? connect.getData( 'details' ) : void 0,
			__path,
			svgData = $L(svg).data(),
			ignoreParent = [];

			svgData.src.hasClass('lyteConnectInnerItem') && ignoreParent.push(svgData.src[0].parentNode.id);
			svgData.target.hasClass('lyteConnectInnerItem') && ignoreParent.push(svgData.target[0].parentNode.id);

			if( !connect ){
				return;
			};

			details = addTextboxRangesToDetails( details, data );
			$L(svg).data('textboxSpaceNotAvailable', true);

			for( var i = 0; i < _len; i++ ){
				check_avoidance( points, details, connections, svg, i, redraw, offset, stroke, ignoreParent, data );
			}
			$L( svg ).removeData( 'textboxSpaceNotAvailable' );

			if( svg.__modified ){
				$L( svg ).data( 'absolute_points', $L.extend( true, [], points ) );
				!ignore && ( __path = $L.elbow.draw_line( points, data.connector_radius, ref_x, ref_y ) );
				delete svg.__modified;
			}

			if( ignore ){
				return;
			}

			// redraw.forEach( function( item ){
			// 	draw_line( item );
			// });

			return __path;
		}
	}
})();
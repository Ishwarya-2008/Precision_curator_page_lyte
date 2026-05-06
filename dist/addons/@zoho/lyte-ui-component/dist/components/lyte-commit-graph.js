Lyte.Component.register("lyte-commit-graph", {
_template:"<template tag-name=\"lyte-commit-graph\" lyte-commit-graph=\"\"> <div class=\"lyteCommitGraphWrapper\"> <div class=\"lyteCommitGraphDummyTargetsTop\"> <template is=\"for\" items=\"{{dummyNodeCount}}\" item=\"item\" index=\"index\"> <div class=\"lyteCommitGraphLinkDummyWrapTop\" style=\"--dummy-node-left:{{index}}\"> <div id=\"lyteCommitGraphDummyTargetTop_{{index}}\" class=\"lyteCommitGraphDummyLinkTop\" connect-intent-level=\"{{index}}\"></div> </div> </template> </div> <svg xmlns=\"http://www.w3.org/2000/svg\" class=\"lyteConnectionMarker lyteCommitGraphSvg\"> <defs> <marker id=\"lyteConnectionHeadMarker\" markerUnits=\"strokeWidth\" markerWidth=\"12\" markerHeight=\"12\" refX=\"6\" refY=\"6\" orient=\"auto\"> <ellipse cx=\"6\" cy=\"6\" rx=\"2\" ry=\"2\"></ellipse> </marker> <marker id=\"lyteConnectionTailMarker\" markerUnits=\"strokeWidth\" markerWidth=\"12\" markerHeight=\"12\" refX=\"6\" refY=\"3\" orient=\"auto\"> <path d=\"M 6 3 L 0 6 0 0 z\"></path> </marker> </defs> </svg> <div class=\"lyteCommitsWrapper\"> <div class=\"lyteCommitGraphCommits\"> <template is=\"forIn\" object=\"{{graphRenderObject}}\" value=\"item\" key=\"key\"> <div class=\"lyteCommitGraphCard\" id=\"lyteCommitLi_{{item.data.sha}}\"> <div class=\"lyteCommitGraphLiWrapper\" style=\"--padding-var:{{lyteCommitGraphLevelHelp(item.data, item.index, this)}}\" onclick=\"{{action('onItemClicked', this,item.data)}}\" oncontextmenu=\"{{action('onItemRightClicked', this,item.data)}}\"> <div class=\"lyteCommitGraphLinkWrap {{lyteCommitGraphClassHelper(item.data, this)}}\"> <div id=\"lmg_{{item.data.sha}}\" class=\"lyteCommitGraphLink\"></div> </div> <div class=\"lyteCommitGraphDetailsWrap\"> <template is=\"if\" value=\"{{ltPropYield}}\"><template case=\"true\"> <lyte-yield yield-name=\"commit\" item-value=\"{{item.data}}\"></lyte-yield> </template><template case=\"false\"> <div class=\"lyteCommitGraphLiMessage\"> <p class=\"lyteCommitGraphLiMessageP\">{{item.data.commit}}</p> </div> <div class=\"lyteCommitGraphLiMoreDets\"> <div class=\"lyteCommitGraphLiAuthor\"> {{item.data.authorName}} </div> <template is=\"if\" value=\"{{lyteCommitGraphHasBranchHelper(item.data.branch)}}\"><template case=\"true\"> <div class=\"lyteCommitGraphLiBranch\"> <template is=\"if\" value=\"{{expHandlers(item.data.branch.head,'&amp;&amp;',expHandlers(item.data.branch.head,'!==',''))}}\"><template case=\"true\"> <span class=\"lyteCommitGraphHead\">{{item.data.branch.head}}</span> </template></template> <template is=\"if\" value=\"{{expHandlers(item.data.branch.tags,'&amp;&amp;',expHandlers(item.data.branch.tags,'!==',''))}}\"><template case=\"true\"> <span class=\"lyteCommitGraphTag\">tag/{{item.data.branch.tags}}</span> </template></template> <template is=\"if\" value=\"{{expHandlers(item.data.branch.origin,'&amp;&amp;',expHandlers(item.data.branch.origin,'!==',''))}}\"><template case=\"true\"> <span class=\"lyteCommitGraphOrigin\">origin/{{item.data.branch.origin}}</span> </template></template> </div> </template><template case=\"false\"> <template is=\"if\" value=\"{{ltPropShowDate}}\"><template case=\"true\"><div class=\"lyteCommitGraphLiDate\"> {{lyteCommitGraphDayHelper(item.data.day)}} </div></template><template case=\"false\"><div class=\"lyteCommitGraphLiDate\"> {{item.data.relativeTime}} </div></template></template> </template></template> </div> </template></template> </div> </div> </div> </template> </div> </div> <div class=\"lyteCommitGraphDummyTargets\"> <template is=\"for\" items=\"{{dummyNodeCount}}\" item=\"item\" index=\"index\"> <div class=\"lyteCommitGraphLinkDummyWrap\" style=\"--dummy-node-left:{{index}}\"> <div id=\"lyteCommitGraphDummyTarget_{{index}}\" class=\"lyteCommitGraphDummyLink\" connect-intent-level=\"{{index}}\"></div> </div> </template> </div> </div> </template>",
_dynamicNodes : [{"type":"attr","position":[1,1,1]},{"type":"for","position":[1,1,1],"dynamicNodes":[{"type":"attr","position":[1],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'--dummy-node-left:'","index"]}}}},{"type":"attr","position":[1,1]}]},{"type":"attr","position":[1,5,1,1]},{"type":"forIn","position":[1,5,1,1],"dynamicNodes":[{"type":"attr","position":[1]},{"type":"attr","position":[1,1],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'--padding-var:'",{"type":"helper","value":{"name":"lyteCommitGraphLevelHelp","args":["item.data","item.index","this"]}}]}}}},{"type":"attr","position":[1,1,1]},{"type":"attr","position":[1,1,1,1]},{"type":"attr","position":[1,1,3,1]},{"type":"if","position":[1,1,3,1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"},{"type":"insertYield","position":[1],"caseName":"true"}]},"false":{"dynamicNodes":[{"type":"text","position":[1,1,0],"caseName":"false"},{"type":"text","position":[3,1,1],"caseName":"false"},{"type":"attr","position":[3,3],"caseName":"false"},{"type":"if","position":[3,3],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1,1],"caseName":"true"},{"type":"if","position":[1,1],"cases":{"true":{"dynamicNodes":[{"type":"text","position":[1,0],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}},"caseName":"true"},{"type":"attr","position":[1,3],"caseName":"true"},{"type":"if","position":[1,3],"cases":{"true":{"dynamicNodes":[{"type":"text","position":[1,1],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}},"caseName":"true"},{"type":"attr","position":[1,5],"caseName":"true"},{"type":"if","position":[1,5],"cases":{"true":{"dynamicNodes":[{"type":"text","position":[1,1],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}},"caseName":"true"}]},"false":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"false"},{"type":"if","position":[1],"cases":{"true":{"dynamicNodes":[{"type":"text","position":[0,1],"caseName":"true"}]},"false":{"dynamicNodes":[{"type":"text","position":[0,1],"caseName":"false"}]}},"default":{},"_dChild":{"true":{},"false":{}},"caseName":"false"}]}},"default":{},"_dChild":{"true":{},"false":{}},"caseName":"false"}]}},"default":{},"_dChild":{"true":{},"false":{}}}]},{"type":"attr","position":[1,7,1]},{"type":"for","position":[1,7,1],"dynamicNodes":[{"type":"attr","position":[1],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'--dummy-node-left:'","index"]}}}},{"type":"attr","position":[1,1]}]}],
_observedAttributes :["ltPropData","ltPropLatestCommit","ltPropYield","ltPropCommitCardHeight","ltPropShowDate","ltPropDataUpdateIndex","graphRenderObject","previousIndex","availableSlots","dummyNodeCount","connectionCreated","toRemoveLater","scrollDirection","scrollInitiatedFlag","previousScrollUpdateIndex","renderedDataLength","renderedTopCommit"],
_observedAttributesType :["array","object","boolean","number","boolean","number","object","number","array","array","boolean","string","string","boolean","number","number","string"],

	data : function(){
		return {
			ltPropData : Lyte.attr('array' , {
				default : []
			}),
			ltPropLatestCommit : Lyte.attr('object' , {
				default : {}
			}),
			ltPropYield : Lyte.attr('boolean' , {
				default : false
			}),
			ltPropCommitCardHeight : Lyte.attr('number' , {
				default : 50
			}),
			ltPropShowDate : Lyte.attr('boolean' , {
				default : true
			}),
			ltPropDataUpdateIndex : Lyte.attr('number' , {
				default : 100
			}),
			graphRenderObject : Lyte.attr('object' , {
				default : {}
			}),
			previousIndex : Lyte.attr('number' , {
				default : -1
			}),

			availableSlots : Lyte.attr('array' , {
				default : ['available']
			}),
			
			dummyNodeCount : Lyte.attr('array' , {
				default : ['Dummy', 'Dummy', 'Dummy', 'Dummy']
			}),
			
			connectionCreated : Lyte.attr('boolean' , {
				default : false
			}),

			toRemoveLater : Lyte.attr('string' , {
				default : ''
			}),
			scrollDirection : Lyte.attr('string' , {
				default :''
			}),
			scrollInitiatedFlag : Lyte.attr('boolean' , {
				default : false
			}),
			previousScrollUpdateIndex : Lyte.attr('number' , {
				default : 1
			}),
			renderedDataLength : Lyte.attr('number' , {
				default : 0
			}),
			renderedTopCommit : Lyte.attr('string' , {
				default : ''
			})

		}		
	},
	init : function(){
		this.syncDummyNodeCount();
		this.$node.reRender = function(){
			var _this = this.component;
			$L(_this.$node).find('.lyteCommitGraphCommits').infiniteScroll('destroy')
			_this.resetDefault();
		}
		this.$node.prependCommitData = function( newCommits ){
			return this.component.prependCommitData( newCommits );
		}
	},
	syncDummyNodeCount : function(){
		var availableSlots = this.getData('availableSlots') || [],
		dummyNodeCount = this.getData('dummyNodeCount'),
		requiredLength = availableSlots.length + 3;

		if(!Array.isArray(dummyNodeCount)){
			return;
		}

		while(dummyNodeCount.length < requiredLength){
			Lyte.arrayUtils(dummyNodeCount, 'push', 'Dummy');
		}
	},
	availableSlotsObserver : function(){
		this.syncDummyNodeCount();
	}.observes('availableSlots', 'availableSlots.[]'),
	resetDefault : function(){
		$L(this.$node).find( '.lyteCommitsWrapper' ).connection('destroy')
		this.setData( 'graphRenderObject' , {} )
		this.setData( 'availableSlots' , [] )
		this.syncDummyNodeCount();
		this.setData( 'previousIndex' , -1 )
		this.setData( 'connectionCreated' , false )
		this.setData( 'toRemoveLater' , '' )
		this.setData( 'scrollDirection' , '' )
		this.setData( 'renderedDataLength' , 0 )
		this.setData( 'renderedTopCommit' , '' )
		this._commitGraphDataMap = null;
		this._commitGraphDataMapLength = 0;
		this._commitGraphDataMapTop = '';
	},
	getCommitsContainer : function(){
		return $L(this.$node).find('.lyteCommitGraphCommits')[0];
	},
	updateRenderedDataSnapshot : function(){
		var data = this.getData('ltPropData') || [];
		this.setData('renderedDataLength', data.length);
		this.setData('renderedTopCommit', data[0] ? data[0].sha : '');
	},
	prependCommitData : function( newCommits ){
		var data = this.getData('ltPropData');

		if( !Array.isArray( newCommits ) || !newCommits.length || !Array.isArray( data ) ){
			return false;
		}

		this._prependInProgress = true;
		this._pendingPrependedChunk = newCommits.slice();

		for( var index = newCommits.length-1 ; index > -1 ; index-- ){
			Lyte.arrayUtils( data, 'insertAt', 1, newCommits[ index ] );
		}

		this._prependInProgress = false;
		this.handlePrependedData( newCommits.length, this._pendingPrependedChunk );
		this._pendingPrependedChunk = null;

		return true;
	},
	getCommitGraphMap : function(){
		var data = this.getData('ltPropData') || [],
		currentTopCommit = data[ 0 ] ? data[ 0 ].sha : '',
		commitMap = this._commitGraphDataMap;

		if( !commitMap || this._commitGraphDataMapLength !== data.length || this._commitGraphDataMapTop !== currentTopCommit ){
			commitMap = {};
			data.forEach( function( item ){
				if( item && item.sha ){
					commitMap[ item.sha ] = item;
				}
			});
			this._commitGraphDataMap = commitMap;
			this._commitGraphDataMapLength = data.length;
			this._commitGraphDataMapTop = currentTopCommit;
		}

		return commitMap;
	},
	updateCommitGraphMapCache : function(){
		this.getCommitGraphMap();
	},
	shiftCommitLaneData : function( startIndex, delta ){
		var data = this.getData('ltPropData') || [];

		data.forEach( function( item ){
			var value;

			if( !item || item.sha === 'current_changes'){
				return;
			}

			value = item.graphIntentLevel;
			if( typeof value === 'number' && value >= startIndex ){
				Lyte.objectUtils( item, 'add', 'graphIntentLevel', value + delta );
			}

			value = item.messageIntentLevel;
			if( typeof value === 'number' && value >= startIndex ){
				Lyte.objectUtils( item, 'add', 'messageIntentLevel', value + delta );
			}

			value = item.msgIntentLevel;
			if( typeof value === 'number' && value >= startIndex ){
				Lyte.objectUtils( item, 'add', 'msgIntentLevel', value + delta );
			}
		});
	},
	ensurePrependedParentSlot : function( parentSha, availableSlots ){
		if( !parentSha || availableSlots.indexOf( parentSha ) > -1 ){
			return availableSlots.indexOf( parentSha );
		}

		if( !availableSlots.length ){
			Lyte.arrayUtils( availableSlots, 'push', 'available' );
		}

		this.shiftCommitLaneData( 1, 1 );
		Lyte.arrayUtils( availableSlots, 'insertAt', 1, parentSha );

		return 1;
	},
	setAvailableSlotValue : function( availableSlots, slotIndex, value ){
		while( availableSlots.length <= slotIndex ){
			Lyte.arrayUtils( availableSlots, 'push', 'available' );
		}

		Lyte.arrayUtils( availableSlots, 'replaceAt', slotIndex, value );
	},
	getMessageIntentLevel : function( availableSlots , newEntry){
		var lastOccupied = -1;

		if(newEntry){
			return newEntry
		}

		availableSlots.forEach( function( slotValue, slotIndex ){
			if( slotValue !== 'available' ){
				lastOccupied = slotIndex;
			}
		});

		return lastOccupied + 1;
	},
	addParentChildRelation : function( parentCommit, childCommit ){
		var childExists;

		if( !parentCommit ){
			return;
		}

		if( !parentCommit.children ){
			Lyte.objectUtils( parentCommit, 'add', 'children', [] );
		}

		childExists = parentCommit.children.some( function( child ){
			return child && child.sha === childCommit.sha;
		});

		if( !childExists ){
			Lyte.arrayUtils( parentCommit.children, 'push', childCommit );
		}
	},
	processPrependedChunk : function( prependedChunk ){
		var data = this.getData('ltPropData') || [],
		availableSlots = ( this.getData('availableSlots') || [] ).slice(),
		commitMap = this.getCommitGraphMap(),
		newItems = prependedChunk.reverse(),
		_this = this;

		if( !availableSlots.length ){
			availableSlots = [ 'available' ];
		}

		newItems.forEach( function( item ){
			var primaryParent = item && item.parents ? item.parents[ 0 ] : '',
			parentCommit = primaryParent ? commitMap[ primaryParent ] : void 0,
			parentLane,newEntry,
			messageIntentLevel;

			if( !item ){
				return;
			}

			if( item.sha === 'current_changes' ){
				Lyte.objectUtils( item, 'add', 'graphIntentLevel', 0 );
				Lyte.objectUtils( item, 'add', 'messageIntentLevel', 1 );
				Lyte.objectUtils( item, 'add', 'msgIntentLevel', 1 );
				_this.setAvailableSlotValue( availableSlots, 0, item.sha );
				return;
			}

			if( primaryParent ){
				_this.addParentChildRelation( parentCommit, item );
			}

			parentLane = availableSlots.indexOf( primaryParent );
			newEntry = parentLane + 1

			if( parentLane < 0 && parentCommit && typeof parentCommit.graphIntentLevel === 'number' ){
				parentLane = parentCommit.graphIntentLevel;
			}

			if( parentLane < 0 ){
				parentLane = _this.ensurePrependedParentSlot( primaryParent, availableSlots );
				newEntry = 2
			}

			if( parentLane < 0 ){
				parentLane = 0;
			}

			Lyte.objectUtils( item, 'add', 'graphIntentLevel', parentLane );
			_this.setAvailableSlotValue( availableSlots, parentLane, item.sha );

			if( item.parents && item.parents.length > 1 ){
				for( var parentIndex = 1; parentIndex < item.parents.length; parentIndex++ ){
					var branchParent = item.parents[ parentIndex ],
					branchLane = availableSlots.indexOf( branchParent ),
					branchCommit = commitMap[ branchParent ];

					_this.addParentChildRelation( branchCommit, item );

					if( branchLane < 0 && branchCommit && typeof branchCommit.graphIntentLevel === 'number' ){
						branchLane = branchCommit.graphIntentLevel;
					}

					if( branchLane < 0 ){
						branchLane = availableSlots.indexOf( 'available' );
						if( branchLane < 0 ){
							branchLane = availableSlots.length;
							Lyte.arrayUtils( availableSlots, 'push', branchParent );
						} else {
							Lyte.arrayUtils( availableSlots, 'replaceAt', branchLane, branchParent );
						}
					}
				}
			}

			messageIntentLevel = _this.getMessageIntentLevel( availableSlots , newEntry );
			Lyte.objectUtils( item, 'add', 'messageIntentLevel', messageIntentLevel );
			Lyte.objectUtils( item, 'add', 'msgIntentLevel', messageIntentLevel );
			// Lyte.objectUtils( item, 'add', '_lmgPrepended', true );
		});

		if( availableSlots.indexOf( 'available' ) < 0 ){
			Lyte.arrayUtils( availableSlots, 'push', 'available' );
		}

		this.setData( 'availableSlots', availableSlots );
		this.updateCommitGraphMapCache();
	},
	processCommitGraphData : function(){
		var data = this.getData('ltPropData') || [];

		data.forEach( function( item ){
			if( !item ){
				return;
			}

			delete item.children;
			delete item.graphIntentLevel;
			delete item.messageIntentLevel;
			delete item.msgIntentLevel;
		});

		this.setData( 'availableSlots', [ 'available' ] );
		this.updateCommitGraphMapCache();
	},
	handlePrependedData : function( addedCount ){
		var commitsContainer = this.getCommitsContainer();
		if( this._pendingPrependedChunk && this._pendingPrependedChunk.length ){
			this.processPrependedChunk( this._pendingPrependedChunk );
		}

		if( !commitsContainer || commitsContainer.scrollTop > 0 ){
			this.updateRenderedDataSnapshot();
			return;
		}

		if( addedCount > 0 ){
			this.setData( 'scrollDirection', 'scrollDown' );
			this.refreshPrependedConnections( commitsContainer );
		} else if( typeof commitsContainer.rePopulate === 'function' ){
			commitsContainer.rePopulate();
		}

		this.updateRenderedDataSnapshot();
	},
	refreshPrependedConnections : function( commitsContainer ){
		var _this = this,
		$wrapper = $L( this.$node ).find( '.lyteCommitsWrapper' );

		if( $wrapper[ 0 ] && this.getData( 'connectionCreated' ) ){
			$wrapper.connection( 'destroy' );
		}

		this.setData( 'connectionCreated', false );
		this.setData( 'toRemoveLater', '' );

		if( commitsContainer && typeof commitsContainer.rePopulate === 'function' ){
			commitsContainer.rePopulate();
		}

		setTimeout( function(){
			var wrapper = $L( _this.$node ).find( '.lyteCommitsWrapper' );
			Array.from( $L( _this.$node ).find( '.lyteCommitGraphSvg' ).find( 'g' ) ).forEach( function( item ){
				wrapper.connection( 'updateConnection', $L( item ) );
			});
		}, 0 );
	},
	schedulePrependedDataHandling : function(){
		var _this = this;

		clearTimeout( this._prependDataTimer );
		this._prependDataTimer = setTimeout( function(){
			var data = _this.getData('ltPropData') || [],
			addedCount = data.length - _this.getData('renderedDataLength');

			if( addedCount > 0 ){
				_this.handlePrependedData( addedCount );
			} else {
				_this.updateRenderedDataSnapshot();
			}
		}, 0 );
	},
	didConnect : function(){
		
		if((this.getData('ltPropData').length > 0) && !this.getData('scrollInitiatedFlag')){
			this.processCommitGraphData();
			this.initiateScroll()
			this.setData('scrollInitiatedFlag' , true)
			this.updateRenderedDataSnapshot();
		}
		this.$node.initiateGraph = function(){
			this.component.initiateScroll()
		}
		// $L(this.$node).find('.lyteCommitGraphCommits').scroll()
	},
	dataUpdated : function(){
		if((this.getData('ltPropData').length > 0) && !this.getData('scrollInitiatedFlag')){
			this.processCommitGraphData();
			this.initiateScroll()
			this.setData('scrollInitiatedFlag' , true)
			this.updateRenderedDataSnapshot();
		}
	}.observes('ltPropData'),
	dataArrayObserver : function(){
		var data = this.getData('ltPropData') || [],
		previousLength = this.getData('renderedDataLength'),
		previousTopCommit = this.getData('renderedTopCommit'),
		currentTopCommit = data[ 0 ] ? data[ 0 ].sha : '',
		addedCount;

		if( this._prependInProgress ){
			return;
		}

		if( !this.getData('scrollInitiatedFlag') ){
			return;
		}

		if( data.length <= previousLength ){
			this.updateRenderedDataSnapshot();
			return;
		}

		addedCount = data.length - previousLength;

		if( previousLength > 0 && currentTopCommit && currentTopCommit !== previousTopCommit ){
			this.schedulePrependedDataHandling();
			return;
		}

		this.updateRenderedDataSnapshot();
	}.observes('ltPropData.[]'),
	initiateScroll : function(){
		var _this = this

		var cardWrapperElem = $L(this.$node).find('.lyteCommitGraphCommits')[0] 

		var elemCount = Math.ceil(cardWrapperElem.getBoundingClientRect().height / this.getData('ltPropCommitCardHeight')) + 4

		$L(this.$node).find('.lyteCommitGraphCommits').infiniteScroll({
			dataArray : this.data.ltPropData,
			populateObject : this.data.graphRenderObject,
			nonTable : true,
			displayElem : elemCount,
			rowSelector : '.lyteCommitGraphCard',
			ignoreRow : '.lyteCommitGraphSvg',
			onObjectUpdate : async function(data){
				var prevIndex = _this.getData().previousScrollUpdateIndex
				if(data.dataArrayIndex === prevIndex * _this.getData('ltPropDataUpdateIndex')){
					if(_this.getMethods('onScrollEnd')){
						var data = _this.getData()
						var retVal = await _this.executeMethod('onScrollEnd' , data.ltPropData , data.ltPropLatestCommit)
						if(retVal !== false){
							$L(_this.$node).find('.lyteCommitGraphCommits')[0].rePopulate()
							_this.setData('previousScrollUpdateIndex' , _this.getData('previousScrollUpdateIndex') + 1)
						} else {
							return
						}
					}
				}
			},
			onScrollReset : function(){
				_this.setData('scrollDirection' , 'scrollDown')
			},
			onBeforeUpdate : function(obj){

				var nodeToBeMoved = obj.node
				var direction = obj.scrollDirection
				switch(direction){
					case 'scrollDown':
						// var commitCard = $L(('.'+nodeToBeMoved))

						var commitCard = $L(nodeToBeMoved)
						var _this = commitCard.closest('lyte-commit-graph')[0].component
						var graphLinkNode = commitCard.find('.lyteCommitGraphLinkWrap')[0]

						$L(_this.$node).find(('#lyteCommitGraphDummyTargetTop_'+commitCard.data().intentLevel)).attr('source' , commitCard.data().itemValue.sha)

						var intentLevel = commitCard.data().intentLevel
						var connections = $L(_this.$node).find('.lyteCommitsWrapper').connection( 'getConnections', $L(graphLinkNode).find('.lyteCommitGraphLink')[0] )
						var sourceFor = connections.src
						var targetFor = connections.target
						if(targetFor.length > 0){
							for(var i=0;i<targetFor.length ;i++){
								$L(_this.$node).find('.lyteCommitsWrapper').connection( 'delete', $L(graphLinkNode).find('.lyteCommitGraphLink')[0], targetFor[i].attr('id'))
								// targetFor[i][0].remove();
							}
						}

						if(sourceFor.length > 0){
							var topDummy = $L(_this.$node).find(("#lyteCommitGraphDummyTargetTop_"+intentLevel))
							topDummy.attr('source' , commitCard.attr('id').slice(12))
							for(var i=0;i<sourceFor.length ;i++){
								_this.updateTopConnection( topDummy[0] , sourceFor[i] , 'src' )
							}
						}
						_this.setData('scrollDirection' , direction)
					break;
					case 'scrollUp':
						// var commitCard = $L(('.'+nodeToBeMoved))
						var commitCard = $L(nodeToBeMoved)
						var _this = commitCard.closest('lyte-commit-graph')[0].component
						var graphLinkNode = commitCard.find('.lyteCommitGraphLinkWrap')[0]

						var intentLevel = commitCard.data().intentLevel

						var connections = $L(_this.$node).find('.lyteCommitsWrapper').connection( 'getConnections', $L(graphLinkNode).find('.lyteCommitGraphLink')[0] )
						var sourceFor = connections.src
						var targetFor = connections.target
						if(sourceFor.length > 0){
							for(var i=0;i<sourceFor.length ;i++){
								$L(_this.$node).find('.lyteCommitsWrapper').connection( 'delete', $L(graphLinkNode).find('.lyteCommitGraphLink')[0] , sourceFor[i].attr('id'))
								// sourceFor[i][0].remove();
							}
						}
						if(targetFor.length > 0){
							for(var i=0;i<targetFor.length ;i++){
								_this.updateTopConnection( $L(_this.$node).find(("#lyteCommitGraphDummyTarget_"+intentLevel))[0] , targetFor[i]  , 'target')
							}
						}
						_this.setData('scrollDirection' , direction)
					break;
				}

			}
		})	

		$L(_this.$node).find('.lyteCommitGraphCommits')[0].addEventListener('scroll' , function(){
			// Array.from( $L(_this.$node).find('.lyteCommitsWrapper' ).find( '.lyteConnectionTargetElement,.lyteConnectionSrcElement' ) ).forEach( function( item ){
			// 	$L(_this.$node).find('.lyteCommitsWrapper' ).connection( 'update', item );
			// });
			var wrapper = $L(_this.$node).find('.lyteCommitsWrapper' );
			Array.from( $L(_this.$node).find('.lyteCommitGraphSvg' ).find( 'g' ) ).forEach( function( item ){
				wrapper.connection( 'updateConnection', $L(item) );
			});
		})
	},
	updateTopConnection : function(targetNode , node , toChange){
		switch(toChange){
			case 'src':
				if($L(this.$node).find('.lyteCommitsWrapper')[0]){
					$L(this.$node).find('.lyteCommitsWrapper').connection( 'updateConnectionElement', {src : targetNode }, node)
				}
			break;
			case 'target':
				if($L(this.$node).find('.lyteCommitsWrapper')[0]){
					$L(this.$node).find('.lyteCommitsWrapper').connection( 'updateConnectionElement', {target : targetNode }, node)
				}
			break;
		}
	},
	appendClass : function( node , item , data , fromParent , parentIndex ){

		var retClass = 'lgg_target_'+item+" "

		var classList = node.classList[1]
		var retVal = ''
		var targetClass = ' lgg_target_'+item
		var intentLevel = data.graphIntentLevel
		if(fromParent){
			intentLevel = parentIndex
		}
		if(data.sha === 'current_changes'){
			retVal += 'lyteCommitBoxDashedLine '
			intentLevel = 0
		}

		intentLevel = intentLevel % 6;
		retVal += 'lyteCommitBoxLine_'+(intentLevel)
		if($L(node).hasClass('lyteCommitConnectBox')||fromParent){
			retVal = retVal + ' lyteCommitStartingConnect'
		}
		retVal +=targetClass
		return retVal
	},
	appendClassForReverseScroll : function( node , item ){
		var retVal = ''
		var intentLevel = item.graphIntentLevel
		intentLevel = intentLevel % 6;
		if(item.sha === 'current_changes'){
			retVal += 'lyteCommitBoxDashedLine '
			intentLevel = 0
		}
		var lineClass = ''
		lineClass += 'lyteCommitBoxLine_'+(intentLevel)
		var targetClass = ' lgg_target_'+item.sha
		retVal = lineClass+targetClass
		if($L(node).hasClass('lyteCommitConnectBox')){
			retVal = retVal + ' lyteCommitStartingConnect'
		}
		return retVal
	},
	actions : {
		onItemClicked : function(th , data){
			if(this.getMethods('onItemClick')){
				this.executeMethod('onItemClick' , {node : th , data : data})
			}
		},
		onItemRightClicked : function(th , data){
			if(this.getMethods('onContextMenu')){
				this.executeMethod('onContextMenu' , {node : th , data : data})
			}
		}
	}
});


Lyte.Component.registerHelper('lyteCommitGraphClassHelper' , function(item , th){
	
    var intent = item.graphIntentLevel
	var childLinkItem = $L(th).find('.lyteCommitGraphLink')
    var retClass = ''
    if(item.parents.length > 1){
        retClass = ' lyteCommitConnectBox '
    }
    intent = intent % 6 ;
	var parentCard = $L(th).closest('.lyteCommitGraphCard')
	if(item.sha === 'current_changes'){
		parentCard.attr('graph-intent-level' , 0)
		return 'lyteCommitBox_0'
	}
    if(intent > 6){
		var boxLevel = intent%6
		if(boxLevel === 0){
			boxLevel = 6
		}
		parentCard.attr('graph-intent-level' , boxLevel)
        return ( 'lyteCommitBox_' + boxLevel ) + retClass
    } 
	parentCard.attr('graph-intent-level' , intent)
    return ('lyteCommitBox_'+intent) + retClass
})

Lyte.Component.registerHelper('lyteCommitGraphLevelHelp' , function( item , index , nod ){

	var availableSlots = this.getData('availableSlots')
	var _this = this
	var $graph = $L( _this )
	var $helperNode = $L( nod )
	var $card = $helperNode.closest('.lyteCommitGraphCard')
	var detailsWrap = $helperNode.find('.lyteCommitGraphDetailsWrap')[0]
	var linkNode = $helperNode.find('.lyteCommitGraphLink')[0]
	var $wrapper = $graph.find( '.lyteCommitsWrapper' )
	var returnValue;
	index += 1;

	function setDetailsIntent( value ){
		detailsWrap && detailsWrap.style.setProperty("--left-intent", value)
	}

	function setCardData( intentLevel ){
		$card.data('intentLevel' , intentLevel)
		$card.data('itemValue' , item)
	}

	function setLinkIntent( intentLevel ){
		linkNode && $L(linkNode).attr('connect-intent-level' , intentLevel)
	}

	function syncAvailableSlotsForStoredLane(){
		var graphIntentLevel = item.graphIntentLevel,
		parentIndex,
		availableIndex,
		messageIntentLevel;

		function getMessageIntentLevel(){
			var lastOccupied = -1;

			availableSlots.forEach( function( slotValue, slotIndex ){
				if( slotValue !== 'available' ){
					lastOccupied = slotIndex;
				}
			});

			return lastOccupied + 1;
		}

		if( typeof graphIntentLevel !== 'number' || graphIntentLevel < 0 ){
			return;
		}

		while( availableSlots.length <= graphIntentLevel ){
			Lyte.arrayUtils( availableSlots, 'push', 'available' );
		}

		if( item.sha !== 'current_changes' ){
			Lyte.arrayUtils( availableSlots, 'replaceAt', graphIntentLevel, item.parents[ 0 ] || 'available' );
		}

		if( item.parents && item.parents.length > 1 ){
			for( parentIndex = 1; parentIndex < item.parents.length; parentIndex++ ){
				if( availableSlots.indexOf( item.parents[ parentIndex ] ) > -1 ){
					continue;
				}

				availableIndex = availableSlots.indexOf( 'available' );
				if( availableIndex < 0 ){
					Lyte.arrayUtils( availableSlots, 'push', item.parents[ parentIndex ] );
				} else {
					Lyte.arrayUtils( availableSlots, 'replaceAt', availableIndex, item.parents[ parentIndex ] );
				}
			}
		}

		if( typeof messageIntentLevel === 'number' ){
			while( availableSlots.length <= messageIntentLevel ){
				Lyte.arrayUtils( availableSlots, 'push', 'available' );
			}
		}

		if( availableSlots.indexOf( 'available' ) < 0 ){
			Lyte.arrayUtils( availableSlots, 'push', 'available' );
		}

		if( item._lmgPrepended ){
			messageIntentLevel = getMessageIntentLevel();
			Lyte.objectUtils( item, 'add', 'messageIntentLevel', messageIntentLevel );
			Lyte.objectUtils( item, 'add', 'msgIntentLevel', messageIntentLevel );
		}

		_this.setData( 'availableSlots', availableSlots );
	}

	if(this.getData('toRemoveLater') === item.sha){
		setDetailsIntent( item.messageIntentLevel )
		return item.graphIntentLevel
	}
	this.setData('toRemoveLater' , item.sha)

	if(!_this.getData('connectionCreated')){
		$wrapper.connection({
			wrapperElement : $graph.find('.lyteConnectionMarker').get(0),
			connector_radius : 0,
			connection_type : "line",
			attr_fn: function (elem, name, value) {
				var l = value.split(' '),
					src = { x: parseFloat(l[1]), y: parseFloat(l[2]) },
					trg = { x: parseFloat(l[4]), y: parseFloat(l[5]) },
					cpyVal;
			
				if (name == 'd' && (src.x != trg.x || src.y != trg.y)) {
					var height = Math.min(Math.abs(src.y - trg.y),40),
						secTrg = src.y + height;
					if($L(elem.parentElement).hasClass('testBend')){
						var width = $L(elem.parentElement).data().width,
							midChng = src.x + width;
						cpyVal = "M " + src.x + " " + src.y + " C " + src.x + " " + (src.y + height * 0.5) + " " + midChng + " " + (secTrg - height * 0.5) + " " + midChng + " " + secTrg + " L " + midChng + " " + (trg.y - height)
									+ "C" + midChng + " " + (trg.y - height * 0.5) + " " + trg.x + " " + (trg.y - height * 0.5) + " " + trg.x + " " + trg.y;
					} else if (src.x < trg.x || ($L(elem.parentElement).hasClass('lyteCommitStartingConnect'))) {//start
						cpyVal = "M " + src.x + " " + src.y + " C " + src.x + " " + (src.y + height * 0.5) + " " + trg.x + " " + (secTrg - height * 0.5) + " " + trg.x + " " + secTrg + " L " + trg.x + " " + trg.y;
					} else {
						secTrg = trg.y - height;
						cpyVal = "M " + src.x + " " + src.y + " L " + src.x + " " + secTrg + " C " + src.x + " " + (secTrg + height * 0.5) + " " + trg.x + " " + (trg.y - height * 0.5) + " " + trg.x + " " + trg.y;
					}
					value = cpyVal;
				}
				elem.setAttribute(name, value);
			}
		})
		_this.setData('connectionCreated' , true)
	}
	
	function updateConnectionTopScroll(helperNode){
		for(var i=0;i<item.parents.length;i++){

			var lineNode = $graph.find(('#lgg_'+item.sha+'_'+item.parents[i]))
			if(item.sha === 'current_changes'){
				lineNode.addClass('lyteCommitBoxDashedLine')
			}
			if(lineNode[0]){
				$wrapper.connection( 'updateConnectionElement', {src : $graph.find(('#lmg_'+ item.sha))[0] }, lineNode[0])
			}

		}

	}

	function createConnectionTopScroll(helperNode){
		var node1 = $L(helperNode).find('.lyteCommitGraphLink')[0]
		$L(node1).attr('id' , ('lmg_'+item.sha))
		var dummyTargetIndex = $L(helperNode).closest('lyte-commit-graph').find(('#lyteCommitGraphDummyTargetTop_'+item.graphIntentLevel))[0]
		if(item.children){
			for(var i=0;i<item.children.length;i++){
				var gId = 'lgg_'+item.children[i].sha+'_'+item.sha
				if(!$graph.find(('#'+gId))[0]){
					if(item.children.length > 1){
						var passItem = item.children[i]
					} else {
						var passItem = item
					}
					$wrapper.connection( 'create', dummyTargetIndex , node1 , {
						id:gId,
						src_position : {
							y : 1,
							x : 0.5
						},
						target_position : {
							y : 0,
							x : 0.5
						},
						class : _this.component.appendClassForReverseScroll( node1 , passItem )
					});
				}
			}
		}
		

		updateConnectionTopScroll(helperNode)
	}
	
	if(this.getData('scrollDirection') === 'scrollUp'){
		setCardData( item.graphIntentLevel )
		createConnectionTopScroll(nod)
		this.setData('previousIndex' , index)
		if(item.graphIntentLevel > -1){
			return item.graphIntentLevel
		}
		return
	}
	
	if( item.graphIntentLevel > -1 || item.messageIntentLevel > -1 ){
		syncAvailableSlotsForStoredLane()
		setCardData( item.graphIntentLevel )
		setDetailsIntent( item.messageIntentLevel )
		setLinkIntent( item.graphIntentLevel )


		createConnectionFun(item.sha , item.parents[0] , 0 , nod , item.graphIntentLevel)
		if(item.parents[1]){
			createConnectionFun(item.sha , item.parents[1] , 0 , nod , item.graphIntentLevel, true)
		}
		this.setData('previousIndex' , index)
		return item.graphIntentLevel
	}


	// attr_fn: function (elem, name, value) {
	// 	var l = value.split(' '),
	// 		src = { x: parseFloat(l[1]), y: parseFloat(l[2]) },
	// 		trg = { x: parseFloat(l[4]), y: parseFloat(l[5]) },
	// 		cpyVal;
	
	// 	if (name == 'd' && (src.x != trg.x || src.y != trg.y)) {
	// 		var height = Math.min(Math.abs(src.y - trg.y),40),
	// 			secTrg = src.y + height;
	// 		if($L(elem.parentElement).hasClass('lyteCommitExtraConnect')){
	// 			var width = 200,
	// 				midChng = src.x + width;
	// 			cpyVal = "M " + src.x + " " + src.y + " C " + src.x + " " + (src.y + height * 0.5) + " " + midChng + " " + (secTrg - height * 0.5) + " " + midChng + " " + secTrg + " L " + midChng + " " + (trg.y - height)
	// 						+ "C" + midChng + " " + (trg.y - height * 0.5) + " " + trg.x + " " + (trg.y - height * 0.5) + " " + trg.x + " " + trg.y;
	// 		} else if (src.x < trg.x || ($L(elem.parentElement).hasClass('lyteCommitStartingConnect'))) {//start
	// 			cpyVal = "M " + src.x + " " + src.y + " C " + src.x + " " + (src.y + height * 0.5) + " " + trg.x + " " + (secTrg - height * 0.5) + " " + trg.x + " " + secTrg + " L " + trg.x + " " + trg.y;
	// 		} else {
	// 			secTrg = trg.y - height;
	// 			cpyVal = "M " + src.x + " " + src.y + " L " + src.x + " " + secTrg + " C " + src.x + " " + (secTrg + height * 0.5) + " " + trg.x + " " + (trg.y - height * 0.5) + " " + trg.x + " " + trg.y;
	// 		}
	// 		value = cpyVal;
	// 	}
	// 	elem.setAttribute(name, value);
	// }

	function updateConnection(targetForClass , newTarget , helperNode ){

		var lines = $graph.find(targetForClass)
		var targetNode = $L(helperNode).find(('#lmg_'+ newTarget))[0]
		if(lines[0]){
			for(var i=0;i<lines.length;i++){
				var curNode = lines[i]
				if($L(lines[i]).data().active_src && $L(lines[i]).data().active_target){
					var sourceIntent = $L(lines[i]).data().active_src.getAttribute('connect-intent-level')
					var targetIntent = $L(lines[i]).data().active_target.getAttribute('connect-intent-level')
					var topSourceIntent = targetNode.getAttribute('connect-intent-level')
					if(sourceIntent && targetIntent){
						if((targetIntent !== topSourceIntent) && (sourceIntent !== targetIntent)){
							// var width = Math.abs(sourceIntent - targetIntent) * 10;
							// $L(curNode).data('width' , width)
							// $L(curNode).addClass('testBend')
						}
					}
				}
				$wrapper.connection( 'updateConnectionElement', {target : targetNode }, lines[i])
			}
		}

	}

	function createConnectionFun( id1 , id2 , slot , helperNode , check , fromParent){
		var node1 = $L(helperNode).find('.lyteCommitGraphLink')[0]
		var gId = 'lgg_'+id1+'_'+id2


		var dummyTargetIndex = $graph.find(('#lyteCommitGraphDummyTarget_'+check))
		var existingConnection = $graph.find(('#'+gId))[0]

		$L(node1).attr('id' , ('lmg_'+item.sha))

		if(item.parents[0]===''){
			updateConnection((".lgg_target_"+id1) , id1 , helperNode )
			return
		}

		if(existingConnection){
			return
		}

		if( node1 && dummyTargetIndex ){
			$wrapper.connection( 'create', node1 , dummyTargetIndex , {
				id : gId,
				src_position : {
					y : 1,
					x : 0.5
				},
				target_position : {
					y : 0,
					x : 0.5
				},
				class : _this.component.appendClass(node1.parentElement , id2 , item , fromParent , check)
			});

			updateConnection((".lgg_target_"+id1) , id1 , helperNode )
			return
		} 

	}


	function createAvailableSlot(){
		availableSlots = _this.getData('availableSlots')
		if(availableSlots.indexOf('available') < 0){
			Lyte.arrayUtils(_this.getData('availableSlots') , 'push' , 'available');
		}
	}

	function popingLastAvailableToSingleSlot(){
	
		for(var i = availableSlots.length-1 ; i>=0;i--){
			if(availableSlots[i] === 'available'){
				availableSlots.pop();
				continue;
			}
			i=0;
		}
		_this.setData('availableSlots' , availableSlots);
	}
	
	createAvailableSlot()
	popingLastAvailableToSingleSlot()

	var entireData = this.component.data.ltPropData
	var commitMap = _this._commitGraphDataMap
	var parentObj
	var currentTopCommit = entireData[ 0 ] ? entireData[ 0 ].sha : ''
	if( !commitMap || _this._commitGraphDataMapLength !== entireData.length || _this._commitGraphDataMapTop !== currentTopCommit ){
		commitMap = {}
		entireData.forEach( function( commit ){
			if( commit && commit.sha ){
				commitMap[ commit.sha ] = commit
			}
		})
		_this._commitGraphDataMap = commitMap
		_this._commitGraphDataMapLength = entireData.length
		_this._commitGraphDataMapTop = currentTopCommit
	}
	if(item.parents[0]!==''){
		for(var i=0;i<item.parents.length;i++){
			parentObj = commitMap[ item.parents[i] ]
			if(parentObj){
				if(!parentObj.children){
					Lyte.objectUtils( parentObj , 'add' , 'children' , [] )
				}
				Lyte.arrayUtils( parentObj.children , 'push' , item )
			}
		}
	}
	


	if(item.sha === 'current_changes'){
		createConnectionFun(item.sha , item.parents[0] , 0 , nod , 0 )
		Lyte.objectUtils(item , 'add' , 'messageIntentLevel' , 1)
		setDetailsIntent( 1 )
		setCardData( returnValue )
		Lyte.objectUtils(item , 'add' , 'graphIntentLevel' , 0)
		return 0
	}


	if(availableSlots.indexOf(item.sha) > -1){
		var slotCount = availableSlots.filter(str => str === item.sha).length
		returnValue = availableSlots.indexOf(item.sha)
		if(item.parents[0] === ''){
			Lyte.arrayUtils( availableSlots , 'removeObjects' , item.sha );
		} else {
			Lyte.arrayUtils(availableSlots , 'replaceAt' , returnValue , item.parents[0])
		}
		if(slotCount > 1){
			for(var i=0;i<availableSlots.length;i++){
				if(availableSlots[i] === item.sha){
					Lyte.arrayUtils(availableSlots , 'replaceAt' , i , 'available')
				}
			}
		}
		Lyte.objectUtils(item , 'add' , 'graphIntentLevel' , returnValue)
		createConnectionFun(item.sha , item.parents[0] , returnValue , nod , returnValue )
		if(item.parents.length > 1){
			if(availableSlots.indexOf(item.parents[1]) > -1){
				availableSlot = availableSlots.indexOf(item.parents[1])
				// Lyte.arrayUtils(availableSlots , 'replaceAt' , availableSlot , 'available')	
				createConnectionFun(item.sha , item.parents[1] , availableSlot , nod , availableSlot , true)
			} else {
				createAvailableSlot()
				availableSlot = availableSlots.indexOf('available')
				Lyte.arrayUtils(availableSlots , 'replaceAt' , availableSlot , item.parents[1])	
				createConnectionFun(item.sha , item.parents[1] , availableSlot , nod , availableSlot , true)
			}
		}
		
		createAvailableSlot()
		var msgIntentLevel = availableSlots.lastIndexOf('available')
		if( msgIntentLevel < availableSlots.length - 1 ){
			msgIntentLevel = availableSlots.length
		}
		
		Lyte.objectUtils(item , 'add' , 'messageIntentLevel' , msgIntentLevel)
		setDetailsIntent( msgIntentLevel )
		setCardData( returnValue )
		setLinkIntent( returnValue )
		this.setData('previousIndex' , index)
		return returnValue
	} else {
		createAvailableSlot()
		returnValue = availableSlots.indexOf('available')
		Lyte.arrayUtils(availableSlots , 'replaceAt' , returnValue , item.parents[0])
		Lyte.objectUtils(item , 'add' , 'graphIntentLevel' , returnValue)

		createConnectionFun(item.sha , item.parents[0] , returnValue , nod , returnValue )
		if(item.parents.length > 1){
			if(availableSlots.indexOf(item.parents[1]) > -1){
				availableSlot = availableSlots.indexOf(item.parents[1])
				// Lyte.arrayUtils(availableSlots , 'replaceAt' , availableSlot , 'available')	
				createConnectionFun(item.sha , item.parents[1] , availableSlot , nod , availableSlot , true)
			} else {
				createAvailableSlot()
				availableSlot = availableSlots.indexOf('available')
				Lyte.arrayUtils(availableSlots , 'replaceAt' , availableSlot , item.parents[1])	
				createConnectionFun(item.sha , item.parents[1] , availableSlot , nod , availableSlot , true)
			}
		}
		
		createAvailableSlot()
		var msgIntentLevel = availableSlots.lastIndexOf('available')
		if( msgIntentLevel < availableSlots.length - 1 ){
			msgIntentLevel = availableSlots.length
		}

		Lyte.objectUtils(item , 'add' , 'messageIntentLevel' , msgIntentLevel)
		setDetailsIntent( msgIntentLevel )
		setCardData( returnValue )
		setLinkIntent( returnValue )
		this.setData('previousIndex' , index)
		return returnValue
	}
})

Lyte.Component.registerHelper('lyteCommitGraphHasBranchHelper' , function(obj){
	if(Object.keys(obj) && Object.keys(obj).length){
		return true
	} else {
		return false
	}
})

Lyte.Component.registerHelper('lyteCommitGraphDayHelper' , function(dateString){
	const regex = /([A-Z][a-z]{2})\s+([A-Z][a-z]{2})\s+([0-9]{1,2})\s+([0-9]{2}:[0-9]{2}:[0-9]{2})\s+([0-9]{4})/;
	const match = regex.exec(dateString);

	if (match) {
		const dayOfWeek = match[1];
		const month = match[2];
		const day = match[3];
		const time = match[4].slice(0 , -3);
		const year = match[5];

		return (month +' '+ day +', ' + time)

		// console.log(`Month: ${month}, Day: ${day}, Year: ${year}`);
	}
})

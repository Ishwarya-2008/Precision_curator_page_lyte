if (typeof $L !== 'undefined' && !$L.traverseUp) {
	$L.traverseUp = function(ele, tagNames, classNames) {
		while (ele && ele.tagName !== 'HTML') {
			if (tagNames && tagNames.indexOf(ele.tagName) !== -1) {
				return ele;
			}
			if (classNames) {
				for (var i = 0; i < classNames.length; i++) {
					if (ele.classList && ele.classList.contains(classNames[i])) {
						return ele;
					}
				}
			}
			ele = ele.parentElement;
		}
		return ele;
	};
}

(function () {
	$L.snippets.registerLanguage('deluge', {
		tokenConfig: [
			{
				'token': 'keyword',
				'regex': /\b(?:if|else|for\s+each|for|while|break|continue|return|try|catch|throw|info|input|alert|openUrl|sendmail|standalone|searchRecords|getRecordById|getRecords|createRecord|updateRecord|deleteRecord|execute|void)\b/,
				'class': 'lyteDelugeKeyword'
			},
			{
				'token': 'datatype',
				'regex': /\b(?:string|int|float|bool|boolean|list|map|date|time|datetime|bigint|decimal|file|collection)\b/,
				'class': 'lyteDelugeDatatype'
			},
			{
				'token': 'builtin-function',
				'regex': /\b(?:toInt|toString|toFloat|toDate|toTime|toDateTime|toList|toMap|toLong|toDecimal|size|length|get|put|add|remove|contains|containsKey|containsValue|isEmpty|clear|keys|values|substring|trim|toLowerCase|toUpperCase|startsWith|endsWith|replaceAll|replaceFirst|split|indexOf|lastIndexOf|matches|equals|equalsIgnoreCase|getPrefix|getSuffix|getAlphaNumeric|getAlpha|getNumeric|round|ceil|floor|abs|max|min|sqrt|pow|log|log10|sin|cos|tan|now|today|addDay|addMonth|addYear|addHour|addMinute|addSecond|daysBetween|monthsBetween|yearsBetween|getYear|getMonth|getDay|getHour|getMinute|getSecond|getDayOfWeek|isBefore|isAfter|sort|reverse|distinct|subList|addAll|removeAll|fetch|invoke|postUrl|getUrl|deleteUrl|putUrl|patchUrl|encode|decode|urlEncode|urlDecode|htmlEncode|htmlDecode|base64Encode|base64Decode|encrypt|decrypt|md5|sha256|sha1|toJson|toXml|parseJson|parseXml|print|debug|log)\b/,
				'class': 'lyteDelugeBuiltinFunction'
			},
			{
				'token': 'zoho-module',
				'regex': /\b(?:zoho)\s*\.\s*(?:crm|creator|desk|books|invoice|inventory|recruit|people|projects|connect|cliq|mail|sign|sheet|show|writer|analytics|campaigns|survey|social|subscriptions|checkout|bigin|meeting|notebook|workdrive|sprints|learn|teamInbox|lens|vault|flow|orchestly|forms|salesiq|backstage|sites|commerce|thrive|catalyst|apptics|directory|assist|remotely|marketplace)\b/,
				'class': 'lyteDelugeZohoModule'
			},
			{
				'token': 'empty-punctuator',
				'regex': /(\{\}|\[\]|\(\))/,
				'class': 'lyteDelugePunctuator'
			},
			{
				'token': 'punctuator',
				'regex': /\;|\,|\(|\)|\{|\}|\[|\]|\!/,
				'class': 'lyteDelugePunctuator'
			},
			{
				'token': 'operator',
				'regex': /\|\||\&\&|\<\=|\>\=|\<|\>|\!\=|\=\=|\=|\-\-|\+\+|\%|\/|\*|\-|\+|\.|\:|\?|\band\b|\bor\b|\bnot\b/,
				'class': 'lyteDelugeOperator'
			},
			{
				'token': 'time',
				'regex': /'(?:2[0-3]|[01][0-9]):[0-5][0-9]:[0-5][0-9]'|'(?:1[0-2]|0[1-9]):[0-5][0-9]:[0-5][0-9]\s[AP]M'/,
				'class': 'lyteDelugeTime'
			},
			{
				'token': 'string',
				'regex': /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/,
				'class': 'lyteDelugeString'
			},
			{
				'token': 'number',
				'regex': /\b\d+\.\d+\b/,
				'class': 'lyteDelugeFloat'
			},
			{
				'token': 'integer',
				'regex': /\b\d+\b/,
				'class': 'lyteDelugeInteger'
			},
			{
				'token': 'boolean',
				'regex': /\b(?:true|false)\b/,
				'class': 'lyteDelugeBoolean'
			},
			{
				'token': 'null',
				'regex': /\b(?:null|void)\b/,
				'class': 'lyteDelugeNull'
			},
			{
				'token': 'identifier',
				'regex': /\b[a-zA-Z_][a-zA-Z0-9_]*\b/,
				'class': 'lyteDelugeIdentifier'
			},
			{
				'token': 'whitespace',
				'regex': /\s+/
			},
			{
				'token': 'comment',
				'class': 'lyteDelugeComment',
				'regex': /\/\/[^\n]*|\/\*[\s\S]*?\*\//
			},
			{
				'token': 'others',
				'regex': 'remaining',
				'class': 'lyteDelugeRemaining'
			}
		]
	});
})();

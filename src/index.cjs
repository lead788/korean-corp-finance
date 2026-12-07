'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	lookupCorpFinance: { path: "/rest/corp_finance", method: "POST" },
};

/** 기업 재무정보 조회 */
function lookupCorpFinance(input, options) {
	return request(OPS.lookupCorpFinance, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		lookupCorpFinance: bind(lookupCorpFinance),
	};
}

module.exports = lookupCorpFinance;
module.exports.default = lookupCorpFinance;
Object.assign(module.exports, { lookupCorpFinance, createClient, ApickError });

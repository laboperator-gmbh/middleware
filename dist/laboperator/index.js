"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
Object.defineProperty(exports, "Authentication", {
  enumerable: true,
  get: function () {
    return _authentication.Authentication;
  }
});
Object.defineProperty(exports, "AuthenticationHeaders", {
  enumerable: true,
  get: function () {
    return _authentication.AuthenticationHeaders;
  }
});
Object.defineProperty(exports, "LaboperatorClient", {
  enumerable: true,
  get: function () {
    return _create.LaboperatorClient;
  }
});
exports.apis = void 0;
Object.defineProperty(exports, "client", {
  enumerable: true,
  get: function () {
    return _client.default;
  }
});
var _authentication = require("../helpers/authentication");
var _apis = _interopRequireWildcard(require("./apis"));
exports.apis = _apis;
var _client = _interopRequireDefault(require("./client"));
var _create = require("./client/create");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
Object.defineProperty(exports, "Logger", {
  enumerable: true,
  get: function () {
    return _winston.Logger;
  }
});
exports.default = void 0;
var _winston = _interopRequireWildcard(require("winston"));
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
const logFormatter = _winston.default.format.printf(info => {
  const {
    level,
    message,
    response,
    stack,
    timestamp
  } = info;
  if (response) {
    // http error
    const {
      body,
      status,
      statusText
    } = response;
    return `${timestamp} ${level}: ${status} ${statusText}
${timestamp} ${level}: ${JSON.stringify(body, undefined, 2)}
${timestamp} ${level}: ${stack}`;
  }
  return `${timestamp} ${level}: ${stack || message}`;
});
const logger = _winston.default.createLogger({
  exitOnError: false,
  format: _winston.default.format.errors({
    stack: true
  }),
  level: 'debug',
  transports: [process.env.NODE_ENV === 'test' ? new _winston.default.transports.File({
    filename: 'log/test.log',
    format: _winston.default.format.combine(_winston.default.format.timestamp(), logFormatter)
  }) : new _winston.default.transports.Console({
    format: _winston.default.format.combine(_winston.default.format.colorize(), _winston.default.format.timestamp(), logFormatter)
  })]
});
var _default = exports.default = logger;
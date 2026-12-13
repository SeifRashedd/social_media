"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.client = void 0;
const redis_1 = require("redis");
const config_service_js_1 = require("../config/config.service.js");
exports.client = (0, redis_1.createClient)({
    url: config_service_js_1.redisUri
});
exports.client.on("error", function (err) {
    console.error("Redis Client Error:", err);
});
//# sourceMappingURL=redis_connection.js.map
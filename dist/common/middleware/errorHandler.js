"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const zod_1 = require("zod");
const errorHandler = (err, req, res, next) => {
    if (err instanceof zod_1.ZodError) {
        err.message = JSON.parse(err.message);
    }
    res.status(err.status || 500).json({
        message: err.message || "internal server error",
        ...(process.env['NODE_ENV'] === "production" ? {} : { stack: err.stack }),
    });
};
exports.errorHandler = errorHandler;
//# sourceMappingURL=errorHandler.js.map
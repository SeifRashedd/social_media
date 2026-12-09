"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.responseFormater = void 0;
const responseFormater = (handler) => {
    return async (req, res, next) => {
        let data = await handler(req, res, next);
        if (res.headersSent)
            return;
        res.status(data?.status || 200).json({
            message: data?.message ?? 'done',
            data: data?.data ?? {}
        });
    };
};
exports.responseFormater = responseFormater;
//# sourceMappingURL=response.formater.js.map
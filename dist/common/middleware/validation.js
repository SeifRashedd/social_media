"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validation = void 0;
const validation = (schema) => {
    return (req, res, next) => {
        const lang = Number(req.headers['accept-language']) || 1;
        const zodSchema = typeof schema === 'function' ? schema(lang) : schema;
        let { success, error, data } = zodSchema.safeParse({
            params: req.params,
            body: req.body,
            query: req.query,
            headers: req.headers,
        });
        if (!success) {
            throw error;
        }
        req.validate = data;
        next();
    };
};
exports.validation = validation;
//# sourceMappingURL=validation.js.map
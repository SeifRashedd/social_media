"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.serverErrorException = exports.tooManyRequestsException = exports.badRequestException = exports.forbiddenException = exports.conflictException = exports.internalException = exports.unAuthorizedException = exports.notFoundException = exports.ApplicationException = void 0;
class ApplicationException extends Error {
    status;
    constructor(message, status, cause) {
        super(message, { cause });
        this.status = status;
        this.name = this.constructor.name;
    }
}
exports.ApplicationException = ApplicationException;
class notFoundException extends ApplicationException {
    constructor(message, cause) {
        super(message ?? 'not found', 404, cause);
    }
}
exports.notFoundException = notFoundException;
class unAuthorizedException extends ApplicationException {
    constructor(message, cause) {
        super(message ?? 'Unauthorized', 401, cause);
    }
}
exports.unAuthorizedException = unAuthorizedException;
class internalException extends ApplicationException {
    constructor(message, cause) {
        super(message ?? 'internal server errorr', 500, cause);
    }
}
exports.internalException = internalException;
class conflictException extends ApplicationException {
    constructor(message, cause) {
        super(message ?? 'Conflict', 409, cause);
    }
}
exports.conflictException = conflictException;
class forbiddenException extends ApplicationException {
    constructor(message, cause) {
        super(message ?? 'Forbidden', 403, cause);
    }
}
exports.forbiddenException = forbiddenException;
class badRequestException extends ApplicationException {
    constructor(message, cause) {
        super(message ?? 'Bad Request', 400, cause);
    }
}
exports.badRequestException = badRequestException;
class tooManyRequestsException extends ApplicationException {
    constructor(message, cause) {
        super(message ?? 'Too Many Requests', 429, cause);
    }
}
exports.tooManyRequestsException = tooManyRequestsException;
class serverErrorException extends ApplicationException {
    constructor(message, cause) {
        super(message ?? 'Internal Server Error', 500, cause);
    }
}
exports.serverErrorException = serverErrorException;
//# sourceMappingURL=index.js.map
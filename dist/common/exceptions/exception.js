"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.serverErrorException = exports.tooManyRequestsException = exports.badRequestException = exports.forbiddenException = exports.conflictException = exports.unAuthorizedException = exports.notFoundException = exports.ApplicationException = void 0;
class ApplicationException extends Error {
    status;
    constructor(message, cause, status) {
        super(message, { cause });
        this.status = status;
    }
}
exports.ApplicationException = ApplicationException;
const mainException = ({ message = 'Internal Server Error', cause = 500 }) => {
    throw new Error(message, { cause });
};
const notFoundException = ({ message = 'Not Found' }) => {
    mainException({ message, cause: 404 });
};
exports.notFoundException = notFoundException;
const unAuthorizedException = ({ message = 'Unauthorized' }) => {
    mainException({ message, cause: 401 });
};
exports.unAuthorizedException = unAuthorizedException;
const conflictException = ({ message = 'Conflict' }) => {
    mainException({ message, cause: 409 });
};
exports.conflictException = conflictException;
const forbiddenException = ({ message = 'Forbidden' }) => {
    mainException({ message, cause: 403 });
};
exports.forbiddenException = forbiddenException;
const badRequestException = ({ message = 'Bad Request' }) => {
    mainException({ message, cause: 400 });
};
exports.badRequestException = badRequestException;
const tooManyRequestsException = ({ message = 'Too Many Requests' }) => {
    mainException({ message, cause: 429 });
};
exports.tooManyRequestsException = tooManyRequestsException;
const serverErrorException = ({ message = 'Internal Server Error' }) => {
    mainException({ message, cause: 500 });
};
exports.serverErrorException = serverErrorException;
//# sourceMappingURL=exception.js.map
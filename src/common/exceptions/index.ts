export abstract class ApplicationException extends Error {
    constructor(message: string, public status: number, cause?: any) {
        super(message, { cause });
        this.name = this.constructor.name;
    }
}

export class notFoundException extends ApplicationException {
    constructor(message?: string, cause?: any) {
        super(message ?? 'not found', 404, cause);
    }
}

export class unAuthorizedException extends ApplicationException {
    constructor(message?: string, cause?: any) {
        super(message ?? 'Unauthorized', 401, cause);
    }
}

export class internalException extends ApplicationException {
    constructor(message?: string, cause?: any) {
        super(message ?? 'internal server errorr', 500, cause);
    }
}

export class conflictException extends ApplicationException {
    constructor(message?: string, cause?: any) {
        super(message ?? 'Conflict', 409, cause);
    }
}

export class forbiddenException extends ApplicationException {
    constructor(message?: string, cause?: any) {
        super(message ?? 'Forbidden', 403, cause);
    }
}

export class badRequestException extends ApplicationException {
    constructor(message?: string, cause?: any) {
        super(message ?? 'Bad Request', 400, cause);
    }
}

export class tooManyRequestsException extends ApplicationException {
    constructor(message?: string, cause?: any) {
        super(message ?? 'Too Many Requests', 429, cause);
    }
}

export class serverErrorException extends ApplicationException {
    constructor(message?: string, cause?: any) {
        super(message ?? 'Internal Server Error', 500, cause);
    }
}

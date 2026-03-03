class ApiError extends Error {
    constructor(
        statusCode,
        message = "Something went wrong",
        errors = [],
        stack = ""
    ) {
        super(message)
        this.statusCode = statusCode
        this.data = null
        this.message = message
        this.success = false;
        this.errors = errors

        //stack - trace == Where the error happened File name Line number
        if (stack) {
            this.stack = stack //If a stack is provided manually → use it.
        } else {
            Error.captureStackTrace(this, this.constructor) //Otherwise → automatically generate a stack trace using:
        }
    }
}

export { ApiError }
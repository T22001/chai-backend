//promise wala It is a wrapper function.It helps you handle errors in async functions without writing try-catch everywhere.
const asyncHandler = (requestHandler) => {
    return (req, res, next) => {
        Promise.resolve(requestHandler(req, res, next))
            .catch((err) => next(err)) //It catches the error ,Sends it to Express error middleware using next(err)
    }
}

export { asyncHandler }



/*const asyncHandler = (fn)=>{ async() => {}}
this is for asyn - await functions
const asyncHandler = (fn) = async (req, res, next) => {
    try {
        await fn(req,res,next)
    } catch (error) {
        res.status(error.code || 500).json({
          success: false, //success flag for frontend developers to check whether data has come or not
          message: error.message //error msg
        })
    }
}*/
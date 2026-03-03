//promise wala 
const asyncHandler = (requestHandler) => {
    (req, res, next) => {
        Promise.resolve(requestHandler(req, res, next))
            .catch((err) => next(err))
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
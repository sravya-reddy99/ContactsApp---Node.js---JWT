const { constants} = require("../constants")

const errorHandler = (err,req,res,next) => {
    const statusCode = res.statusCode ? res.statusCode : 500
    res.status(statusCode)
    console.log(statusCode)
    switch (statusCode) {
        case constants.VALIDATION_ERROR:
            return res.json({title: "Validation Failed", message: err.message, stackTrace: err.stack})
        case constants.NOT_FOUND: 
            return res.json({title: "Not Found", message: err.message, stackTrace: err.stack})
        case constants.UNAUTHORIZED:
            return res.json({title: "Unauthorized", message: err.message, stackTrace: err.stack})
        case constants.FORBIDDEN:
            return res.json({title: "Forbidden", message: err.message, stackTrace: err.stack})
        case constants.SERVER_ERROR:
            return res.json({title: "Internal Server Error", message: err.message, stackTrace: err.stack})
        default:
            console.log("No error, All good!")
            break
    }
}

module.exports = errorHandler
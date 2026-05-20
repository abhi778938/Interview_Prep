class ErrorHandler extends Error{
  constructor(message,statusCode){
    super(message)
    this.statusCode=statusCode
  }
}

export const middleware= (err,req,res)=>{
  err.message=err.message || "internal server issue"
  err.statusCode=err.statusCode || 500
   return res.status(err.statusCode).json({
    success:false,
    message:err.message
   })
}

export default ErrorHandler
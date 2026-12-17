export const asyncHandler = (requestHandler)=>{
    return async function(req,res,next){
     try{
       await requestHandler(req,res,next)
     }catch(err){
        next(err)
     }
    }
}

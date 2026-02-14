const mongoose=require("mongoose");
const mailSender = require("../utils/mailSender");


const OTPSchema= mongoose.Schema({
   email:{
    type:String,
    required:true,
   }, 
   otp:{
    type:String,
    required:true,
   },
   createAt:{
    type:Date,
    default:Date.now(),
    expire: 5*60,
   }

});

 // afunction to sned emails
 async function sendVerificatioEmail(email,otp){
    try{
     const mailResponse= await mailSender(email, "Verification Email from StudyNotion",otp);
     console.log("Email sent Successfully :", mailResponse);

    }
    catch (error){
    console.log( "error while sending mail",error);
    throw error;
    
    }
 }
OTPSchema.pre("save", async function name(next) {
     await sendVerificatioEmail(this.email,this.otp);
     next();
})


module.exports=mongoose.model("OTP", OTPSchema);
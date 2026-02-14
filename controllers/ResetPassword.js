//reset passwordToken

const User=require("../models/User");
const mailSender=require("../utils/mailSender");
const bcrypt=require("bcrypt");
//reset Password

exports.resetPasswordToken= async (req,res) => {
 try{
    const email=req.body.email;
    const user= await User.findOne({email:email});
     if(!user){
      return res.json({
        
        success:false,
        
        message:"Your email is not registered with us"
      });
     }
     const token= crypto.randomUUID();
     const updatedDetails= await User.findOneAndUpdate({email:email},{
       token:token,
       resetPasswordToken:Date.now()+5*50*1000,
  
     },{
      new:true,
     })
      //get mail from req bosy
      //check user for thsi email,email validation
      // genereate token
      // update user by adding token and expiration time
      //create url
      // send mail containing the url
      //retunrn response
  
      const url=`http://localhost:3000/update-password/${token}`;
      await mailSender(email,"Passowrd reset link", ` password reset link ${url}`);
  
      return res.json({
          success:true,
          message:"Email sent carefully ,please check email and change pwd",
      });
 }
 catch(error){
    console.log(error);
   return res.status(401).json({
    success:false,
    message:"changing password faailed"
   })
 }
}


//reset password
exports.resetPassword=async(req,res)=>{
    //data fetch krenge

    try{
        const{password,confirmPassword,token}=req.body;
        if(password!==confirmPassword){
            return res.json({
                success:false,
                message:" passwords are not matching",
            });
        }
        const userDetails=await user.findOne({token:token});
        if(!userDetails){
            return res.json({
                success:false,
                message:"Token is invalid",
            });
        }
        if(userDetails.resetPasswordExpires<Date.now()){
            return res.json({
                success:false,
                message:"TOKEN HAS BEEN EXPIRED",
            });
        }
        const hashedPassword=await bcrypt.hash(password,10);
    
      await User.findOneAndUpdate({token:token},{password:hashedPassword},{new:true});
      return res.status(200).json({
        success:true,
        message:"PASSOWRD GOT RESET SUCCESSFULY"
      })
    


    }
    catch(error){
        return res.status(500).json({
            success:false,
            message:"reset password failled",
        })
    }
    
    //validation
    //token use krenge
    //token se hum user enrty mai isliye daale h
    //get userdetails
    //if no entry 
    // if token time expires
    //hash password
    // password update
    //return response

}

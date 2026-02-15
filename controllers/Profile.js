const Profile= require("../models/Profile");
const User= require("../models/User");

exports.updateProfile= async( req,res)=>{
    try {
        //get data
        const {dateOfBirth="", about="", contactNumber, gender}=req.body;
        const id=req.user.id;
         if(!contactNumber || !gender||!id){
            return res.status(400).json({
                success:false,
                message:" all fields are required ",

            });
         }
       const userDetails= await User.findById(id);
       const profileId= userDetails.additionalDetails;
        const profileDetails= await Profile.findById(profileId);
               ///return res
         profileDetails.dateOfBirth=dateOfBirth;
         profileDetails.about=about;
         profileDetails.gender=gender;
         profileDetails.contactNumber=contactNumber;
        await profileDetails.save();
       return res.status(200).json({
         success:true,
           message:"Profile DEtials uodated successfully",
            profileDetails,
        });
    } 
    catch (error) {
        return res.status(500).json({
            success:false,
            message:" updation failed syccessfylly",
            error:error.message,
        });
    }
};

//delete account
//explore=?how can we schedule  this deletion 
exports.deleteAccount= async(req,res)=>{
    try{
      //get id
      const id= req.user.id;
      const userDetails= await User.findById(id);
      if(!userDetails){
        return res.status(404).json({
            success:false,
            message:"User not found",
        });
      }

      await Profile.findByIdAndDelete({_id:userDetails.additionalDetails});
      await User.findByIdAndDelete({_id:id});
      //unroll user form all enrollled courses

      return res.status(200).json({
        success:true,
        message:"User deleted successfully",
      });
      
       
      //validation
      // 
    }
    catch(error){
         return res.status(500).json({
            success:false,
            message:"deletion of account failed",
         });
    }
}
exports.getAllUserDetails= async(req,res)=>{
    try{

   const id=req.user.id;

   if(!id){
    return res.status(400).json({
        success:false,
         message:"id not found",
    });
   }
   const userDetails= await User.findById(id).populate("additionalDetails");
    
   return res.status(500).json({
    success:true,
    message:"User Data fetched successfully",
   });

    }
    catch(error){
      return res.status(500).json({
        success:false,
        message:" failed to fetch all the details,"
      })
    }
    
}
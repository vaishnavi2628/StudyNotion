const Tag=require("../models/Tags");
//craete tag ka handler function

exports.createTag=async(req,res)=>{
    try{
      const {name,description}=req.body;
      if(!name||!description){
        return res.status(400).json({
            success:false,
            message:"All fields are required",
        });
      }

      //create enty ind descriptiom
      const tagDetails= await Tag.create({
        name:name,
        description:description,
      });
      console.log(tagDetails);
      //return resposne
      return res.status(500).json({
        success:true,
        message:"Tags created successfully",
      });

    }
    catch(error){
       return res.status(500).json({
        success:false,
        message:error.message,
       })
    }
}

//get all tags
exports.showAlltags=async(req,res)=>{
    try{
        const allTags= await Tag.find({},{name:true, description:true});
        res.status(200).json({
            success:true,
            message:"All tags returned successfully",
            allTags,

        })
    }
    catch(error){
        return res.status(500).json({
         success:false,
         message:error.message,
        })
     }
}

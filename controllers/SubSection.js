
const SubSection=require("../models/SubSection");
const Section=require("../models/Section");
const { uploadImageToCloudinary } = require("../utils/imageUploader");
const { UploadStream } = require("cloudinary");
require("dotenv").config();
/// create SubSection

exports.createSubSection = async(req,res)=>{
  try{
    //data fetch from req body
    const{sectionId, title,timeDuration, description }=req.body;


    //extract file/video
    const video= req.files.videoFile;
    if(!sectionId||!title||!timeDuration||!description||!video){
        return res.status(400).json({
            success:false,
            message:"All fields are required",
        });
    }
    const uploadDetails= await uploadImageToCloudinary(video,process.env.FOLDER_NAME);

    const SubSectionDetails= await SubSection.create({
        title:title,
        timeDuration:timeDuration,
        description:description,
        videoUrl:uploadDetails.secure_url,
    });

    const updatedSection= await Section.findByIdAndUpdate({_id:sectionId},{
        $push:{
            subSection:SubSectionDetails._id,
        }
    },{new:true}).populate("subSection");
    console.log(updatedSection);


    //log updated sucteion here ,after adding populate



    //validation
    //upload video to cloudinary

    //create subsection
    //push subsection id in object id

    //retunr res
    return res.status(200).json({
        success:true,
        message:"Sub Section created successfully",
        updatedSection,
    });

  }
  catch(error){
     return res.status(500).json({
        success:false,
        message:"Internal server error",
        error:error.message,
     });
  }
};

//update SubSection

exports.updateSubSection= async(req,res)=>{
    try{
        const{subSectionId, title,timeDuration, description }=req.body;
            //extract file/video
    const video= req.files.videoFile;
    if(!sectionId||!title||!timeDuration||!description||!video){
        return res.status(400).json({
            success:false,
            message:"All fields are required",
        });
    }
    const uploadDetails= await uploadImageToCloudinary(video,process.env.FOLDER_NAME);
    const updateDetails= await SubSection.findByIdAndUpdate(subSectionId,{
        title:title,
        timeDuration:timeDuration,
        description:description,
        videoUrl:uploadDetails.secure_url,

    },{new:true});

    return res.status(200).json({
        success:true,
        message:"SUB SECTION UPDATED SUCCESSFULLYT",
    });

    }
    catch(error){
       return res.status(500).json({
        success:false,
        message:"UPDATION OF SECTION FAILED",
        error:error.message,
       });
           
    }
}
//delete SubSection
exports.deleteSubSection = async (req, res) => {
    try {
  
      const { subSectionId, sectionId } = req.body;
  
      // delete subsection
      const deletedSubSection = await SubSection.findByIdAndDelete(subSectionId);
  
      if (!deletedSubSection) {
        return res.status(404).json({
          success: false,
          message: "SubSection not found",
        });
      }
  
      // remove subsection reference from section
      const updatedSection = await Section.findByIdAndUpdate(
        sectionId,
        {
          $pull: {
            subSection: subSectionId,
          },
        },
        { new: true }
      );
  
      return res.status(200).json({
        success: true,
        message: "SubSection deleted successfully",
        data: updatedSection,
      });
  
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Deletion of subsection failed",
        error: error.message,
      });
    }
  };
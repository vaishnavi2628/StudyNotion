const Section = require("../models/Section");
const Course= require("../models/Course");
const { createVerify } = require("crypto");


exports.createSection=async(req,res)=>{
    try{

        //data fetch
        const {sectionName, courseId}=req.body;

        //data validation
        if(!sectionName ||!courseId){
            return res.status(400).json({
                success:false,
                message:"ALL FIELDS ARE REQUIRED IN SECTION"
            });
        }
        //create section

        const newSection=await Section.create({sectionName});
        const updatedCourseDetails= await Course.findByIdAndUpdate(courseId, 
            {
                $push:{courseContent:newSection._id,}
            },
            {new:true},
        )
        //populate kaise use kre ki section and subsection both populate kr paye
        return res.status(200).json({
            success:true,
            message:"Section created Successfully",
            updatedCourseDetails,
        });
        //update section in Course
        // return response


    }
    catch(error){
                return res.status(500).json({
                    success:false,
                    message:"Section creation failed",
                    error:error.message,
                })
    }
}

exports.updateSection =async(req,res)=>{
    try{  
const {sectionName,sectionId}=req.body;
if(!sectionName||!sectionId){
    return res.status(400).json({
        success:false,
        message:"ALL FIELDS ARE REQUIRED",
    });
}

const section= await Section.findByIdAndUpdate(sectionId,{sectionName},{new:true})
return res.status(200).json({
    success:true,
    message:"data updated successfully",
});

  //data input
  //data vaidation
  //data update
  //return response
 }
    catch(error){
        return res.status(500).json({
            success:false,
            message:"Section updation failed",
            error:error.message,
        })
}
}


exports.deleteSection=async(req,res)=>{
    try{
        //get id- assuming that we are sending ID in params
        const {sectionId,courseId}= req.params;

        await Section.findByIdAndDelete(sectionId);
   //delte in course too
           await Course.findByIdAndUpdate(courseId,{
            $pull:{
                courseContent:sectionId,
            },
           },{new:true});
        //use find by id and deleye
        //return rsponse
        return res.status(200).json({
            success:true,
            message:"Section deleted successfully",
        });

    }
    catch(error){
      return res.status(500).json({
        success:false,
        message:"unable to delete section,please try again",
        error:error.message,
      })
    }
}
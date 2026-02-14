const Course=require("../models/Course");
const Tag=required("../models/Tag");
const User=require("../models//User");
require("dotenv").config();

const {uploadImageToCloudinary} =require("../utils/imageUploader");


//create Course handdler function
exports.createCourse=async(req,res)=>{
    try{
       //fetch all the data
       const {courseName, courseDesciption,whatYouWillLearn,price,tag}=req.body;
       const thumbnail=req.files.thumbnailImage;
       //vaidation krenge

       if(!courseName||!courseDesciption||!whatYouWillLearn||!price||!tag||!thumbnail){
        return res.status(400).json({
            success:false,
            message:"ALL Fields are required",
        });
       }

       //check for instructor

       const userId= req.user.id;
       const instructorDetails=await User.findById(userId);
       console.log("Instructor Details: ",instructorDetails);
       if(!instructorDetails){
        return res.status(400).json({
            success:false,
            message:"Instructor details not found,"
        });
       }
       //check given tag is valid or not
       const tagDetails=await Tag.findById(tag);
       if(!tagDetails){
        return res.status(404).json({
            success:false,
            message:"Instructor details are not found",
        });
       }
     
       //upload image to cloudinary
       const thumbnailImage=await uploadImageToCloudinary(thumbnail,process.env.FOLDER_NAME);
          //create a new entry for new Course

      const newCourse=await Course.create({
        courseName,
        courseDesciption,
        instructor:instructorDetails._id,
        whatYouWillLearn,
        price,
        tag:tagDetails._id,
        thumbnail:thumbnailImage.secure_url,

      });
      //user update
      await User.findByIdAndUpdate(
        {_id:instructorDetails._id},
        {
            $push:{
            courses:newCourse._id,
        },
    },
    {new:true},


    );

    //update Tag response

    await Category.findByIdAndUpdate(
        { _id: category },
        {
            $push: {
                course: newCourse._id,
            },
        },
        { new: true }
    );


//return response
return res.status(200).json({
    success:true,
    message:"Course created successfully",
    data:newCourse,
});



    }
    catch(error){
     console.error(error);
     return res.status(500).json({
        success:false,
       message:"course creation failed",
     error:error,
     });
    }
    
}
//getAllCourse handler function

exports.showAllCourses=async(req,res)=>{
    try{
        const allCourses=await Course.find({},{courseName:true,
            price:true,
            thumbnail:true,
            instructor:true,
            ratingAndReviews:true,
            studentsEnrolled:true,
        }).populate("instructor").exec();
        return res.status(200).json({
            success:true,
            message:"Data for all courses fetched successfully",
            data:allCourses,
        });

    }
    catch(error){
        console.log(error);

        return res.status(500).json({
            success:false,
            message:"Cannot fetch course data",
            error:error.message,
        })
    }
}
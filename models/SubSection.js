const mongoose=require("mongoose");
const subSectionSchema=new mongoose.Schema({
   
    title:{
       type:String, 
    },
    timeDuration:{
        type:String,
    },
    description:{
        type:Sring,
    },
     videoUrl:{
        type:String,

     },
     





});
module.exports=mongoose.model("subSection",subSectionSchema);
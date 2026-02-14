const mongoose=require('mongoose');
const courseProgress= new mongoose.Schema({
    
 courseID:{
  types:mongoose.Schema.Types.ObjectId,
  ref:"Course",
  
 },
 completedVideos:[
    {
        types:mongoose.Schema.Types.ObjectId,
        ref:"SubSection",
    }
 ],
 

});

 module.exports=mongoose.model("courseProgress", courseProgress);
 
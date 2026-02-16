const {instance}=require("../config/razorpay");
const Course=require("../models/Course");
const User= require("../models/User");

const mailSender = require("../utils/mailSender");
const {courseEnrollmentEmail}= require("../mail/templates/courseEnrollmentEmail");


//capture the payment and intialize the razorpay order

exports.capturePayment =async(req,res)=>{
    try{
       //get courseID and UserId
       const {course_id}=req.body;
       const userId=req.user.id;
       if(!course_id){
        return res.json({
            success:false,
            message:"Please provide valid course id",
        });
       }

       let course;
       try {
        course= await Course.findById(course_id);
        if(!course){
            return res.json({
                success:false,
                message:"Colud not find the course",
            });
        }

        //user already pay for the same course
        const uid= new mongoose.Types.ObjectId(userId);

      if(course.studentEnrolled.includes(uid)){
        return res.status(200).json({
         success:false,
         message:"Student is already enrolled",
        });
      }  




       } catch (error) {
         console.log(error);
         return res.status(500).json({
            success:false,
            message:error.message,
         });
       }
      
       //order create
       const amount= course.price;

       const currency= "INR";
        const  options={
            amount:amount*100,
            currency,
            receipt:Math.random(Date.now()).toString(),
            notes:{
                courseId:course_id,
                userId,
            }
        };

        try {
             //intiate the payment using razor pay
             const paymentResponse=await instance.orders.create(options);
             console.log(paymentResponse);
                 
             return res.status(200).json({
                success:true,
                courseName:course.courseName,
                courseDescription:course.courseDescription,
                thumbnail:course.thumbnail,
                orderId:paymentResponse.id,
                currency:paymentResponse.currency,
                amount:paymentResponse.amount,


             });
              
        } catch (error) {
            console.log(error);
            res.json({
                success:false,
                message:"Could not initiate order",
            });
        }
       //validation
       //valid courseId
       // valid coursedetails
       //user already pay for the same course
       //order create and 
       // return response

    }
    catch(error){
      return res.status(500).json({
        success:false,
        message:"failed to create order",
      })
    }

};
//verify signature of RazorPay and SErver

exports.verifySignature=async(req,res)=>{

        const webhookSecret="12345678";
        const  signature= req.headers("x-razorpay-signature");

      const shasum=  crypto.createHmac("sha256", webhookSecret);
    shasum.update(JSON.stringify(req.body));

  const digest=shasum.digest("hex");

    //hash algorithm
    //secret key
    if(signature===digest){
       console.log("Payment is authorized");
      const{courseId,userId }=req.body.payload.payment.entity.notes;
      try {
         //fullfill the action
         //find the course and enroll the student
         const enrollCourse= await Course.findOneAndUpdate(
            {_id:courseId},{
            $push: {studentEnrolled:userId}}
            ,{new:true}
         );
       
         if(!enrollCourse){
            return res.status(500).json({
                success:false,
                message:"Course not found",
            });
         }
         console.log(enrollCourse);
         //student khoj ke course update

         const enrolledStudent= await User.findOneAndUpdate({_id:userId},{
            $push:{courses:courseId},
         },{new:true});
         console.log(enrolledStudent);
         //mail send krdo confirmation wala

         const emailResponse= await mailSender(
            enrolledStudent.email,
              "Congratulations you are onboarded into new StudyNotion COurse",
               "Congratulation  you are part of our family now"
         );
         console.log(emailResponse);
         return res.status(200).json({
            success:true,
            message:"signature verified and course added",
         });


      } catch (error) {
        console.log(error);
        return res.status(500).json({
            success:false,
            message:error.message,
        });


      }

      
    



    }
    else{
        return res.status(400).json({
            success:false,
            message:"failed",
        })
    }



}





        
 
exports.deleteSubSection=async(req,res)=>{


    try{
        const{subSectionId, sectionId}=req.body;
        const deleteSubSection= await SubSection.findByIdAndDelete(subSectionId);
    
        const updateSectionDetails= await Section.findByIdAndUpdate(sectionId,{
            $pull:{
                subSection:subSection._id,
                
            }
        },{new:true});
    
    
        return res.status(200).json({
            success:true,
            message:"SubSection got deleted successfully",
    
        });


    }
    catch(error){
        return res.status(500).json({
            success:false,
            message:"DELETIION OF SUBSECTION FAILED",
        });



    }
    
}


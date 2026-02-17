

const mongoose=require('mongose');
require('dotenv').config();
exports.connect= ()=>{
    mongoose.connect(process.env.MONGODB_URL, {
        useNewUrlParser:true,
        useUnifiedTopolgy:true,
    }).then(()=> console.log("DB connected Successfullly"))
    .catch((error)=>{
        console.log("Db Connection failed");
        console.error(error);
        process.exit(1);
    });
};




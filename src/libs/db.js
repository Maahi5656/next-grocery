import mongoose from "mongoose";

const connect = async() => {

    const mongoUri = process.env.MONGODB_URI;

    if(!mongoUri){
        throw new Error("MongoDB URI is not defined in the environment")
    }

    try{
        await mongoose.connect(mongoUri);
        console.log("Connected To Database");
    }catch(error){
        console.log(error);
        throw error;
    }
};

export default connect;
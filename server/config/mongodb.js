import mongoose from "mongoose";

const connectdb= async()=>{
    mongoose.connection.on('connected',()=> console.log('Databse Connected'))

    await mongoose.connect(`${process.env.MONGODB_URL}/lms`)
}

export default connectdb
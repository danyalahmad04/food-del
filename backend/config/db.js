import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://greatstack:135792468@cluster0.rooqlmx.mongodb.net/food-delivery-application')
    .then(()=>console.log('connected to database'));
}
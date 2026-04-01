import mongoose from "mongoose"

export const connectdb = async () =>{
    await mongoose.connect("mongodb+srv://ecommercemnv_db_user:MNV2005@cluster0.7efyu3e.mongodb.net/food-del").then(()=>{
        console.log("DB connected");
    })
}
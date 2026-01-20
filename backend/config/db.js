import mongoose from "mongoose";

export const connectDB = async () => {
  await mongoose.connect(
    "mongodb+srv://jegadeshjeg24341_db_user:Jegadeesh23.@cluster0.plfc9u4.mongodb.net/frontend-task",
  )
  .then(()=>console.log("DB Connected"));
  
};

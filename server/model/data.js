import mongoose from "mongoose";
let dataschema=mongoose.Schema({
    data:String
})
export const data=mongoose.model("data",dataschema)
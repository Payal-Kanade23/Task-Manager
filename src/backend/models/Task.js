import mongoose from "mongoose";

const taskScheme = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    status:{
        type:String,
        enum: ["current","processing","completed"],
        default:"current"
    },
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }},
    {timestamps: true
});

export default mongoose.model("Task",taskScheme);

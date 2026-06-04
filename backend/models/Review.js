const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
{
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },

    code:String,

    language:String,

    review:String,

    score:Number
},
{
    timestamps:true
}
);

module.exports = mongoose.model("Review", reviewSchema);
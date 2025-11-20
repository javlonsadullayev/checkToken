const { model, Schema } = require("mongoose");

const postSchema = new Schema({
    title: {
        type: String,
        required: [true, "Title is required"], 
        trim: true
    },
    content: {
        type: String,
        required: [true, "Content is required"], 
        trim: true
    },
    userId: { 
        type: Schema.Types.ObjectId,
        ref: 'users',
        required: true 
    }
},
{
    versionKey: false,
    timestamps: true 
});

module.exports = model("posts", postSchema);
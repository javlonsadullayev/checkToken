const { globalError, ClientError } = require("shokhijakhon-error-handler");
const PostModel = require("../models/Post.model"); 
const UserModel = require("../models/Post.model"); 

module.exports = {
    
    async GET_ALL_POSTS(req, res) {
        try {
            const allPosts = await PostModel.find();
            return res.json(allPosts);
        } catch (err) {
            return globalError(err, res);
        }
    },

    async CREATE_POST(req, res) {
        try {
            const { title, content } = req.body; 
            const newPost = await PostModel.create({ title, content });
            return res.status(201).json({ message: "Post successfully created", status: 201, id: newPost._id });
        } catch (err) {
            return globalError(err, res);
        }
    },

    async GET_ONE_POST(req, res) {
        try {
            const { id } = req.params;
            const findPost = await PostModel.findById(id);
            if (!findPost) throw ClientError("Post not found", 404);
            return res.json(findPost);
        } catch (err) {
            return globalError(err, res);
        }
    },

    async UPDATE_POST(req, res) {
        try {
            const { id } = req.params;
            const findPost = await PostModel.findById(id);
            if (!findPost) throw ClientError("Post not found", 404);
            const { title, content } = req.body; 
            await PostModel.findByIdAndUpdate(id, { title, content });
            return res.json({ message: 'Post successfully updated', status: 200 });
        } catch (err) {
            return globalError(err, res);
        }
    },

    async DELETE_POST(req, res) {
        try {
            const { id } = req.params;
            const findPost = await PostModel.findById(id);
            if (!findPost) throw ClientError("Post not found", 404);
            await PostModel.findByIdAndDelete(id);
            return res.json({ message: 'Post successfully deleted!', status: 200 });
        } catch (err) {
            return globalError(err, res);
        }
    },
};
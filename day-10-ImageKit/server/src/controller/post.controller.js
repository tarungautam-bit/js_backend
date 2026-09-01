import postModel from "../models/post.model.js";
import { sendFiles } from "../services/storage.service.js";

export const createPost = async (req, res) => {
    try {
        const { caption } = req.body;
        const file = req.file;

        if (!caption || !file) {
            return res.status(400).json({
                success: false,
                message: "Caption and image are required"
            });
        }

        // Upload image to ImageKit
        const uploaded = await sendFiles(
            file.buffer,
            file.originalname
        );

        // Create post in MongoDB
        const post = await postModel.create({
            caption,
            image: uploaded.url
        });

        return res.status(201).json({
            success: true,
            message: "Post Created Successfully",
            post
        });

    } catch (error) {
        console.error("Create post error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to create post",
            error: error.message
        });
    }
};


export const getAllPost = async(req,res)=>{

    const post = await postModel.find();

    return res.status(200).json({
        success:true,
        message:"Post Fetched Successfully",
        post:post
    })

}
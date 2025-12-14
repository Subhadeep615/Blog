import { asyncHandler } from "../utils/asyncHandler.js";
import { uploadOnCloudinary, deleteFromCloudinary } from '../utils/cloudinary.js'
import User from '../models/userModel.js';
import validator from "validator";
import bcrypt from 'bcrypt'
import jwt from "jsonwebtoken";


// Cookie options (use secure only in production)
const option = {
    httpOnly: true,
    secure: true,
    sameSite: "none", 
}

// Generate Token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' })
}

// Generate Username
const generateUsername = async (name) => {
    // split on space and take firstName
    const firstName = name.trim().split(" ")[0].toLowerCase();

    // base username only firstName
    let base = firstName;

    // add random number after firstname
    let username = base + Math.floor(100 + Math.random() * 900);

    // check username already exist
    const existing = await User.findOne({ username });
    if (existing) {
        return await generateUsername(name)
    }

    return username;
}


// Function for User Register : /api/user/register
const registerUser = asyncHandler(async (req, res) => {

    // get name, email and password from frontend
    const { name, email, password } = req.body

    // check name email and password not empty
    if (!name || !email || !password) {
        return res.status(401).json({ success: false, message: "Name, Email and Password are required" })
    }

    // validating email format and password length
    if (!validator.isEmail(email)) {
        return res.status(400).json({ success: false, message: "Please enter a valid email" })
    }
    if (password.length < 8) {
        return res.status(400).json({ success: false, message: "Please enter a strong password with minimum 8 characters" })
    }

    // find user already exist in database with email
    const existedUser = await User.findOne({ email })
    if (existedUser) {
        return res.status(400).json({ success: false, message: "User already exists, Please try again" })
    }

    // hashing user password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt)

    // generate username for user
    const username = await generateUsername(name)

    const newUser = await User.create({
        name,
        email,
        password: hashedPassword,
        username,
        bio: " Hi, I share my thoughts and ideas here.",
        profile_picture: ""
    })

    // check for user creation 
    const createdUser = await User.findById(newUser._id).select("-password")
    if (!createdUser) {
        return res.status(500).json({ success: false, message: "User registration failed,please try again" })
    }

    // generate token for user
    const token = generateToken(newUser._id)

    //send response to frontend
    return res.status(201).cookie("token", token, option).json({
        success: true,
        data: createdUser,
        message: "User registered"
    })

})


// Function for User Login : /api/user/login
const loginUser = asyncHandler(async (req, res) => {

    // get email and password from frontend
    const { email, password } = req.body

    // check email and password not empty
    if (!email || !password) {
        return res.status(401).json({ success: false, message: "email and password are required" })
    }

    //find user from database with email
    const user = await User.findOne({ email })

    // if user not found in database
    if (!user) {
        return res.status(404).json({ success: false, message: "User does't exist" })
    }

    // compare password with hashed password in database
    const isPasswordMatched = await bcrypt.compare(password, user.password);

    // if password not matched
    if (!isPasswordMatched) {
        return res.status(401).json({ success: false, message: "Please enter valid password" })
    }

    // get user data without password
    const loggedInUser = await User.findById(user._id).select("-password")

    // generate token for user
    const token = generateToken(user._id)

    // send response to frontend
    return res.status(200).cookie("token", token, option).json({
        success: true,
        data: loggedInUser,
        message: "User Logged in"
    })

})


// Function for User Details by id : /api/user/id
const userById = asyncHandler(async (req, res) => {

    // get userId form frontend
    const { userId } = req.body;

    // fetch user from database
    const user = await User.findById(userId).select("-password -email");
    if (!user) {
        return res.status(200).json({ success: false, message: "User not Exist" })
    }

    // send response to frontend
    return res.status(200).json({
        success: true,
        data: user,
        message: "User Fetched"
    })

})


// Function for User Details : /api/user/profile
const profileUser = asyncHandler(async (req, res) => {

    //get data from frontend
    const user = req.user

    // response to frontend
    return res.status(200).json({
        success: true,
        data: user,
        message: "User fetched"
    })
})


// Function for User Details Edit : /api/user/profile-edit
const editProfileUser = asyncHandler(async (req, res) => {

    // get details form frontend 
    const { name, username, bio } = req.body;
    const userId = req.user._id;

    // Check username not taken by someone else
    const existingUser = await User.findOne({
        username,
        _id: { $ne: userId }
    });
    if (existingUser) {
        return res.status(400).json({ success: false, message: "Username already taken" });
    }

    // Prepare update object
    const updateData = { name, username, bio };

    // Handle Cloudinary Image Upload
    if (req.file) {

        const image = req.file.path;


        // upload to cloudinary
        const uploadedImage = await uploadOnCloudinary(image);

        if (!uploadedImage) {
            return res.status(500).json({ success: false, message: "Image upload failed" });
        }

        // delete old image from cloudinary
        const currentUser = await User.findById(userId);
        if (currentUser?.profile_picture) {
            try {
                await deleteFromCloudinary(currentUser.profile_picture);
            } catch (error) {
                console.log("Cloudinary delete error:", error);
            }
        }

        // Save new cloudinary URL
        updateData.profile_picture = uploadedImage;
    }

    // Update in DB
    const updatedUser = await User.findByIdAndUpdate(
        userId,
        updateData,
        { new: true }
    ).select("-password");

    return res.json({
        success: true,
        data: updatedUser,
        message: "Profile updated",
    });
})


// Function for User LogOut : /api/user/logout
const logoutUser = asyncHandler(async (req, res) => {

    //user logout send to frontend
    return res.status(200).clearCookie("token", option).json({
        success: true,
        message: "User Logged out"
    })

})


export {
    registerUser, loginUser, userById, profileUser, editProfileUser, logoutUser
}
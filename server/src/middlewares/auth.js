const jwt = require('jsonwebtoken');
require('dotenv').config();
const User = require('../models/User');

//authenticate user
exports.auth = async (req, res, next) => {
    try {
        const token = req.cookies.token || req.body.token || req.header("Authorization").replace("Bearer ", "");
        //if toekn missing, then return response
        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized access. token is missing."
            });
        }

        //verify the token
        try{
            const decode = jwt.verify(token, process.env.JWT_SECRET);
            console.log("decode")
            req.user = decode;
        }
        catch(error){
            console.log(error);
            return res.status(401).json({
                success: false,
                message: "Unauthorized access. Invalid token."
            });
        }
        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Authentication failed."
        });
    }
};

//isStudent
exports.isStudent = async(req, res, next)=>{
    try{
        if(req.user.accountType !== 'student') {
            return res.status(401).json({
                success: false,
                message: "Access denied. You are not a student."
            });
        }
    }
    catch(error){
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Access denied. You are not a student."
        });
    }
}

//isInstructor
exports.isInstructor = async(req, res, next)=>{
    try{
        if(req.user.accountType !== 'instructor') {
            return res.status(401).json({
                success: false,
                message: "Access denied. You are not an instructor."
            });
        }
    }
    catch(error){
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Access denied. You are not an instructor."
        });
    }
}

//isAdmin
exports.isAdmin = async(req, res, next)=>{
    try{
        if(req.user.accountType !== 'Admin') {
            return res.status(401).json({
                success: false,
                message: "Access denied. You are not an admin."
            });
        }
    }
    catch(error){
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Access denied. You are not an admin."
        });
    }
}
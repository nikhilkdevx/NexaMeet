const Meeting = require("../Models/meeting");
const ExpressError = require("../utilis/ExpressError");
const { StatusCodes } = require("http-status-codes");

module.exports.create = async (req,res)=> {
    const newMeeting = await Meeting.create({
        host : req.user.userId,
        participants: [req.user.userId]
    });
    res.status(StatusCodes.CREATED).json(newMeeting);
}

module.exports.join = async(req,res)=>{
    const {meetingId} = req.body;
    const result = await Meeting.findById(meetingId);
}
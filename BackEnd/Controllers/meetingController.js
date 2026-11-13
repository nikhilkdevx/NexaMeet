const Meeting = require("../Models/meeting");
const ExpressError = require("../utilis/ExpressError");
const { StatusCodes } = require("http-status-codes");
const mongoose = require("mongoose");

module.exports.create = async (req,res)=> {
    const newMeeting = await Meeting.create({
        host : req.user.userId,
        participants: [req.user.userId]
    });
    res.status(StatusCodes.CREATED).json(newMeeting);
}

module.exports.join = async(req,res)=>{
    const {meetingId} = req.body;
    if(!mongoose.Types.objectId.isValid(meetingId)){
        throw new ExpressError(StatusCodes.BAD_REQUEST,"Invalid Meeting Id");
    }
    const meeting = await Meeting.findById(meetingId);
    if(!meeting){
        return new ExpressError(StatusCodes.NOT_FOUND,"Invalid Meeting Id");
    }
    const isParticipant = meeting.participants.some(id => id.equals(req.user.userId));
    if(!isParticipant){
        meeting.participants.push(req.user.userId);
    }
    await meeting.save();
    res.status(StatusCodes.OK).json(meeting);
    
}
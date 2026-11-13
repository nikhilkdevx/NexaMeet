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
    const meeting = await Meeting.findById(meetingId);
    if(meeting.errors){
        return new ExpressError(StatusCodes.BAD_REQUEST,meeting.errors.message);
    }
    const isParticipant = meeting.participants.some(id => id.equals(req.user.userId));
    if(!isParticipant){
        meeting.participants.push(req.user.userId);
    }
    await meeting.save();
    res.status(StatusCodes.OK).json(meeting);
    
}
const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const router = express.Router();

router.route("/me")
.get(authMiddleware,(req,res)=>{
    res.json({
        userId : req.user.userId
    });
});

module.exports = router;
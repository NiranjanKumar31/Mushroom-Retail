const {rateLimit} =require("express-rate-limit");

const ratelimitmiddleware=rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders:"draft-8",
    legacyHeaders: false,
    message:{
        success: false,
        message: "too many request try again sometimes"
    }
});
module.exports =ratelimitmiddleware;
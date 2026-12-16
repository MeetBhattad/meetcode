const express = require('express');
const submitRouter = express.Router();
const userMiddleware = require("../middleware/userMiddleware");
const { submissionRateLimit } = require("../middleware/submissionRateLimit");
const {submitCode,runCode} = require("../controllers/userSubmission");

submitRouter.post("/submit/:id", userMiddleware, submissionRateLimit('submit'), submitCode);
submitRouter.post("/run/:id", userMiddleware, submissionRateLimit('run'), runCode);

module.exports = submitRouter;
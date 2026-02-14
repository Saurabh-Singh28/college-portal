const express = require('express');
const auth = require('../middleware/auth');
const Result = require('../models/Result');

const router = express.Router();

// Faculty/admin add or update result
router.post('/', auth(['faculty','admin']), async (req,res)=>{
  const {studentId, courseId, marks, grade, semester} = req.body;
  const r = await Result.findOneAndUpdate({student: studentId, course: courseId, semester}, {marks, grade, semester}, {upsert:true, new:true});
  res.json(r);
});

// Get results for a student
router.get('/student/:id', auth(['student','faculty','admin']), async (req,res)=>{
  const list = await Result.find({student: req.params.id}).populate('course');
  res.json(list);
});

module.exports = router;

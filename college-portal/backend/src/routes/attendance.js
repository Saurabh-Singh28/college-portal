const express = require('express');
const auth = require('../middleware/auth');
const Attendance = require('../models/Attendance');
const Student = require('../models/Student');

const router = express.Router();

// Mark attendance (faculty/admin)
router.post('/', auth(['faculty','admin']), async (req,res)=>{
  const {studentId, courseId, date, status} = req.body;
  const att = await Attendance.create({student: studentId, course: courseId, date: date||Date.now(), status});
  res.json(att);
});

// Get attendance for a student (student or faculty/admin)
router.get('/student/:id', auth(['student','faculty','admin']), async (req,res)=>{
  const items = await Attendance.find({student: req.params.id}).sort({date:-1}).limit(200);
  res.json(items);
});

module.exports = router;

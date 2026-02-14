const express = require('express');
const auth = require('../middleware/auth');
const User = require('../models/User');

const router = express.Router();
const Course = require('../models/Course');

// Protected admin-only user list
router.get('/users', auth(['admin']), async (req,res)=>{
  const users = await User.find().select('-password');
  res.json(users);
});

// Admin create user
router.post('/users', auth(['admin']), async (req,res)=>{
  const {name,email,password,role} = req.body;
  if(!email||!password) return res.status(400).json({msg:'email and password required'});
  const exists = await User.findOne({email});
  if(exists) return res.status(400).json({msg:'Email in use'});
  const hash = await require('bcrypt').hash(password,10);
  const user = await User.create({name,email,password:hash,role});
  res.json(user);
});

// Admin update user
router.put('/users/:id', auth(['admin']), async (req,res)=>{
  const updates = {...req.body}; delete updates.password; // handle password separately
  const user = await User.findByIdAndUpdate(req.params.id, updates, {new:true}).select('-password');
  res.json(user);
});

// Admin delete user
router.delete('/users/:id', auth(['admin']), async (req,res)=>{
  await User.findByIdAndDelete(req.params.id);
  res.json({ok:true});
});

// Courses CRUD
router.post('/courses', auth(['admin']), async (req,res)=>{
  const {code,title,description,credits} = req.body;
  const exists = await Course.findOne({code});
  if(exists) return res.status(400).json({msg:'Course code exists'});
  const c = await Course.create({code,title,description,credits});
  res.json(c);
});

router.get('/courses', auth(['admin']), async (req,res)=>{
  const courses = await Course.find();
  res.json(courses);
});

router.put('/courses/:id', auth(['admin']), async (req,res)=>{
  const course = await Course.findByIdAndUpdate(req.params.id, req.body, {new:true});
  res.json(course);
});

router.delete('/courses/:id', auth(['admin']), async (req,res)=>{
  await Course.findByIdAndDelete(req.params.id);
  res.json({ok:true});
});

module.exports = router;

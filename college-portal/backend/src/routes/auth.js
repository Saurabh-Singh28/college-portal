const express = require('express');
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const RefreshToken = require('../models/RefreshToken');
const PasswordResetToken = require('../models/PasswordResetToken');
const crypto = require('crypto');

const router = express.Router();

function createAccessToken(user){
  return jwt.sign({id:user._id, role:user.role}, process.env.JWT_SECRET, {expiresIn: '15m'});
}

function createRefreshToken(){
  return crypto.randomBytes(40).toString('hex');
}

router.post('/register',
  body('email').isEmail(),
  body('password').isLength({min:6}),
  async (req, res) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()) return res.status(400).json({errors: errors.array()});
    const {name,email,password,role} = req.body;
    try{
      const exists = await User.findOne({email});
      if(exists) return res.status(400).json({msg:'Email in use'});
      const hash = await bcrypt.hash(password, 10);
      const user = await User.create({name,email,password:hash,role});
      const access = createAccessToken(user);
      const refresh = createRefreshToken();
      const rt = await RefreshToken.create({user: user._id, token: refresh, expiresAt: new Date(Date.now()+7*24*3600*1000)});
      res.json({accessToken: access, refreshToken: refresh, role: user.role});
    }catch(err){console.error(err);res.status(500).send('Server error')}
});

router.post('/login', async (req,res)=>{
  const {email,password} = req.body;
  const user = await User.findOne({email});
  if(!user) return res.status(401).json({msg:'Invalid credentials'});
  const ok = await bcrypt.compare(password, user.password);
  if(!ok) return res.status(401).json({msg:'Invalid credentials'});
  const access = createAccessToken(user);
  const refresh = createRefreshToken();
  await RefreshToken.create({user: user._id, token: refresh, expiresAt: new Date(Date.now()+7*24*3600*1000)});
  res.json({accessToken: access, refreshToken: refresh, role: user.role});
});

// Refresh access token
router.post('/refresh', async (req,res)=>{
  const {refreshToken} = req.body;
  if(!refreshToken) return res.status(400).json({msg:'refreshToken required'});
  const db = await RefreshToken.findOne({token: refreshToken});
  if(!db || db.expiresAt < new Date()) return res.status(401).json({msg:'Invalid refresh token'});
  const user = await User.findById(db.user);
  if(!user) return res.status(401).json({msg:'Invalid refresh token'});
  const access = createAccessToken(user);
  res.json({accessToken: access});
});

// Logout (revoke refresh token)
router.post('/logout', async (req,res)=>{
  const {refreshToken} = req.body;
  if(!refreshToken) return res.status(400).json({msg:'refreshToken required'});
  await RefreshToken.deleteOne({token: refreshToken});
  res.json({ok:true});
});

// Request password reset (returns token — integrate email in production)
router.post('/request-reset', body('email').isEmail(), async (req,res)=>{
  const {email} = req.body;
  const user = await User.findOne({email});
  if(!user) return res.status(200).json({msg:'If user exists, reset link sent'});
  const token = crypto.randomBytes(32).toString('hex');
  const expiresAt = new Date(Date.now()+60*60*1000);
  await PasswordResetToken.create({user: user._id, token, expiresAt});
  // NOTE: In production, send token via email. Here we return token for convenience.
  res.json({resetToken: token});
});

router.post('/reset-password', body('token').notEmpty(), body('password').isLength({min:6}), async (req,res)=>{
  const {token, password} = req.body;
  const pr = await PasswordResetToken.findOne({token});
  if(!pr || pr.expiresAt < new Date() || pr.used) return res.status(400).json({msg:'Invalid token'});
  const user = await User.findById(pr.user);
  if(!user) return res.status(400).json({msg:'Invalid token'});
  user.password = await bcrypt.hash(password,10);
  await user.save();
  pr.used = true; await pr.save();
  res.json({ok:true});
});

module.exports = router;

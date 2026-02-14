const express = require('express');
const auth = require('../middleware/auth');
const multer = require('multer');
const Notice = require('../models/Notice');
const path = require('path');

const uploadDir = process.env.UPLOAD_DIR || 'uploads';
const storage = multer.diskStorage({
  destination: (req,file,cb)=> cb(null, uploadDir),
  filename: (req,file,cb)=> cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({storage});

const router = express.Router();

router.post('/', auth(['admin','faculty']), upload.array('files', 6), async (req,res)=>{
  const {title,content} = req.body;
  const files = (req.files||[]).map(f => f.path);
  const notice = await Notice.create({title,content,files,author: req.user.id});
  res.json(notice);
});

router.get('/', async (req,res)=>{
  const notices = await Notice.find().sort({createdAt:-1}).limit(50);
  res.json(notices);
});

module.exports = router;

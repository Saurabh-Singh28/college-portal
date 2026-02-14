const multer = require('multer');
const path = require('path');

function createUploader(uploadDir, maxFiles = 6){
  const storage = multer.diskStorage({
    destination: (req,file,cb)=> cb(null, uploadDir),
    filename: (req,file,cb)=> cb(null, Date.now() + path.extname(file.originalname))
  });
  return multer({storage});
}

module.exports = { createUploader };

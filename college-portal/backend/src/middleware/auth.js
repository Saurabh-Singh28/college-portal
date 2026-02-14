const jwt = require('jsonwebtoken');

function auth(requiredRoles = []){
  return function(req,res,next){
    const header = req.headers.authorization;
    if(!header) return res.status(401).json({msg:'No token'});
    const token = header.split(' ')[1];
    try{
      const payload = jwt.verify(token, process.env.JWT_SECRET);
      req.user = payload;
      if(requiredRoles.length && !requiredRoles.includes(payload.role)){
        return res.status(403).json({msg:'Forbidden'});
      }
      next();
    }catch(e){return res.status(401).json({msg:'Invalid token'})}
  }
}

module.exports = auth;

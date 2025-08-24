const jwt = require("jsonwebtoken")
const secret="Piyush$123@$%!2"


function setUser(user){
   return jwt.sign({
    _id:user._id,
    email:user.email
   },secret);
}
function getUser(token) {
    if (!token) return null;
    try {
        return jwt.verify(token, secret);
    } catch (error) {                    
        return null; // Or handle error gracefully
    }
}

module.exports={
    setUser,
    getUser,
};
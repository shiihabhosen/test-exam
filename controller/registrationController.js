const Registration = require('../model/registerModel')
const registerUser = async (req, res)=>{
    const {name, email, password} = req.body;
    let user = new Registration({
        name,
        email,
        password
    })
    await user.save();
    res.send(user);
}

module.exports = registerUser;
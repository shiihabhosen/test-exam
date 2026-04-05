const Registration = require('../model/registerModel')

const allUser = async (req, res)=>{
    const user = await Registration.find();
    res.send(user);

}

module.exports = allUser;
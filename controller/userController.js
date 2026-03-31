const User = require("../models/userModels")

const postUser = async (req, res) => {
    let {name, email, password } = req.body

    console.log(name);

     const user = await User.create({name, email, password});
    res.json({message:"added succesfully"});
    
}

module.exports = {postUser}
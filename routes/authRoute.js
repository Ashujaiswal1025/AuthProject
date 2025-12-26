const express = require('express');
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user");

const router = express.Router();


router.post('/signup', async (req, res) => {
    const { name, email, password } = req.body;

    try {
        const userExist = await User.findOne({email });
        console.log('userExist', userExist)
        if (userExist) return res.json({ error: "User already exists" });

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword
        })

        res.json("Signup Successfully")
    } catch (error) {
        res.json({ error: error.message });
    }

});

router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {

        const user = await User.findOne({  }).lean();
        if (!user) return res.json({ error: "User is not exists" });
        console.log(user)
        const validPass = await bcrypt.compare(password, user.password);

        if (!validPass) return res.json({ error: "Incorrect Password" });

        const token = jwt.sign({ userId: user._id }, "secretKey");

        res.json({ message: "Login successful", token });
    }catch(error){
        res.json({error : error.message})
    }

});

router.post('/logout', async (req,res)=>{
    
})

module.exports = router;
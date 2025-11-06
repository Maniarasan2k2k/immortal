const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');


router.post('/signup', async (req,res)=>{
try{
const { name, email, password, role } = req.body;
const hashed = await bcrypt.hash(password, 10);
const user = await User.create({ name, email, password: hashed, role });
res.json({ id: user._id, email: user.email });
}catch(err){ res.status(500).json({ err: err.message }); }
});


router.post('/login', async (req,res)=>{
try{
const { email, password } = req.body;
const user = await User.findOne({ email });
if(!user) return res.status(400).json({ msg: 'User not found' });
const ok = await bcrypt.compare(password, user.password);
if(!ok) return res.status(400).json({ msg: 'Invalid credentials' });
const token = jwt.sign({ id: user._id, role: user.role, name: user.name }, process.env.JWT_SECRET, { expiresIn: '1d' });
res.json({ token, user: { id: user._id, email: user.email, name: user.name, role: user.role } });
}catch(err){ res.status(500).json({ err: err.message }); }
});


module.exports = router;
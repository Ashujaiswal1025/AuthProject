const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const authRoutes = require('./routes/authRoute')


const app = express();
app.use(cors())
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/authDB')
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.log(err));

app.get('/', (req, res) => {
    res.send("Hello its me to Go On")
});

app.use('/api/auth', authRoutes);

app.listen(8000, () => {
    console.log("yes it connected succesfully");

})
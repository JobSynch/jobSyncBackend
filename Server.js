const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const routes = require("./routes/TodoRoute");
const userRoutes = require("./routes/UserRoutes");

require("dotenv").config();

const app = express()
const PORT = process.env.port || 5000;

app.use(express.json())
app.use(cors());
app.use(bodyParser.json());

mongoose
    .connect("mongodb+srv://shivshivampande18:shivampande@cluster0.ljv5r.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => console.log(err))

app.use(userRoutes)

app.listen(PORT, () => console.log(`Listening to port ${PORT}`))
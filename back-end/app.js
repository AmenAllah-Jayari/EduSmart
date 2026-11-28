const express = require("express")
const cors = require("cors")
const path = require("path");

const app = express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }));

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api/auth", require("./routes/auth.route"));

app.use("/api/subjects",require("./routes/subject.route"))

module.exports = app

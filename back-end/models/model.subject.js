const mongoose = require("mongoose");

const subjectSchema = new mongoose.Schema({
  title: { type: String, required: true }, 
  image: { type: String }, 
  plans: [ 
    {
      titre: { type: String, required: true }, 
      cours: { type: String }, 
      quiz: [
        {
          question: { type: String },
          choices: [String], 
          correctIndex: { type: Number, default: 0 } 
        }
      ]
    }
  ]
});

module.exports = mongoose.model("Subject", subjectSchema);
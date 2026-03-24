// models/chat.js
const mongoose = require("mongoose");   // <-- you missed this line

const chatSchema = new mongoose.Schema({
    from: {
        type: String,
        required: true
    },
    to: {
        type: String,
        required: true
    },
    msg: {            // keep the field name consistent
        type: String,
        maxLength: 50
    },
    created_at: {
        type: Date,
        required: true
    }
});

const Chat = mongoose.model("Chat", chatSchema);
module.exports = Chat;

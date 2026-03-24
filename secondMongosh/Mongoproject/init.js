const mongoose = require("mongoose"); 
const Chat = require("./models/chat.js")


main()
  .then(() => {
    console.log("connection successful");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}


let allChats = ([
    {
    from: "omkar",

    to:"Anisha",
    msg:"send me your exam sheets",
    created_at: new Date(),

},

    {
    from: "poonam",

    to:"Ajay",
    msg:"Whare are you",
    created_at: new Date(),

},

    {
    from: "Rubi",

    to:"priya",
    msg:"send me your exam sheets",
    created_at: new Date(),

},

    {
    from: "neha",

    to:"priya",
    msg:"send me your exam sheets",
    created_at: new Date(),

},


    {
    from: "neha",

    to:"priya",
    msg:"send me your exam sheets",
    created_at: new Date(),

},

    {
    from: "Chandrika",

    to:"omm",
    msg:"Ui omm , I want to see you",
    created_at: new Date(),

},

    {
    from: "hariom",

    to:"harieksh",
    msg:"harikesh! hurry up",
    created_at: new Date(),

},

    {
    from: "Ankit",

    to:"Ajeet",
    msg:"where are you bro right now",
    created_at: new Date(),

},

]
);

Chat.insertMany(allChats);
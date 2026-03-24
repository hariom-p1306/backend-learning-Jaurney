const mongoose = require('mongoose');

const Chat = require("./models/chat.js");
main()
.then(()=> {
console.log("connection successfull");
})
.catch(err => console.log(err));
async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/Whatsapp');
}
let allChats = [
    {
        from:"neha",
        to:"preeti",
        msg:"send me notes for the exam",
        created_at:new Date(),
    },

     {
        from:"neha",
        to:"hemant",
        msg:"What are you doing",
        created_at:new Date(),
    },

     {
        from:"Hariom Patel",
        to:"Chandrika",
         msg:"Good morning",
        created_at:new Date(),
    },

     {
        from:"Harkesh",
        to:"Mummy",
         msg:"Mummy, how many time to take the prepared the food",
        created_at:new Date(),
    },
]

Chat.insertMany(allChats);
const express = require("express");
const app = express();
const mongoose = require('mongoose');
const path = require("path");
const methodOverride = require("method-override");

app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));


const Chat = require("./models/chat.js");
main()
.then(()=> {
console.log("connection successfull");
})
.catch(err => console.log(err));
async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/Whatsapp');
}


//Index Route

app.get("/chats", async (req,res)=>{
    let chats = await Chat.find();
    console.log(chats);
    res.render("index.ejs",{chats});
});



//New Route
app.get("/chat/new",(req,res)=>{
    res.render("new.ejs");
});



//Edit Route

app.get("/chats/:id/edit", async (req,res)=>{
  
    let{id} = req.params;
    let chat = await Chat.findById(id);
    res.render("edit.ejs",{chat});
});

//Update Route
app.put("/chats/:id", async (req,res)=>{
    let{id} = req.params;
    let{ msg :newMsg} = req.body;
    let updatedChat =  await Chat.findByIdAndUpdate(id,{msg:newMsg},{runValidators:true,new:true});
    console.log(updatedChat);
    res.redirect("/chats");
});

// Destroy Route
app.delete("/chats/:id",async(req,res)=>{
    let{id} = req.params;
    let deletedChat = await Chat.findByIdAndDelete(id);
    console.log(deletedChat);
    res.redirect("/chats");
})
app.post("/chat",(res,req)=>{
    const { from, to, msg } = req.body;

    let newChat = new Chat(({
        from:from,
        to:to,
        msg:msg,
        created_at:new Date()
    }));
    newChat
    .save().then((res)=>{
        console.log("chat was saved")
    }).catch((err)=>{
        console.log(err)
    })
    res.redirect("/chats");
});

app.get("/",(req,res)=>{
    res.send("root is working");
});

let chat1 = new Chat({
    from:"neha",
    to:"priya",
    msg:"send me your exam sheets",
    created_at: new Date()
});
chat1.save().then((res)=>{
    console.log(res);
});

app.get("/",(req,res)=>{
    res.send("working")
})

const PORT = 8080;

app.listen(PORT, () => {
    console.log("Server is listening on port 8080");
});

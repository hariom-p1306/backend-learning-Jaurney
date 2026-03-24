const express = require("express")
const app = express();
const port = 8080;

app.use(express.static("public"));
app.set ("view engine","ejs");
app.get("/",(req,res)=>{
    res.render("home.ejs");
});

app.get("/hello",(req,res)=>{
    res.send("hello");
})

//instagram activity

app.get("/ig/:username",(req, res) =>{
    let {username} = req.params;
    const instagramData = require("./data.json")
    const data = instagramData[username];
    if(data){
        res.render("instagram.ejs" ,{data});
    }else{
        res.render("error.ejs")
    }
    
});

app.get("/rolldice",(req,res)=>{
    res.render("rolldice.ejs");
})
app.listen(port,()=>{
    console.log(`listeninig on port ${port}`)
});
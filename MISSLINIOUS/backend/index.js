const express = require("express");
const app = express();
let port = 8080;


app.use(express.urlencoded({extended:true}));
app.use(express.json());


app.get("/register",(req,res)=>{
    let {user, password} = req.query;
    res.send(`standard Get response . Wecome ${user}`);
});


app.post("/register",(req,res)=>{
    let {user, password} = req.body;
    res.send(`standard post response  Wecome ${user}`);
});


app.listen(port, () =>{
    console.log(`listening to port ${port}`);
});
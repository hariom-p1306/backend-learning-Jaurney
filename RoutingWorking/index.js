const express = require('express');
const app = express();
const port = 3000;

// Set the view engine to EJS
app.set('view engine', 'ejs');

// Optional: If views are not in default 'views' folder
// app.set('views', __dirname + '/views');

app.get('/', (req, res) => {
    res.render('index'); // Looks for views/index.ejs
});

app.get("/ig/:username",(req,res)=>{
    let {username } = req.params;
    const instaData = require("./data.json");
    const data = instaData[username];
    console.log(data);
    if(data){
        res.render("instagram.ejs",{ data});
    }else{
        res.render("error.ejs");
    }
});
app.get("/rolldice",(req,res) =>{
    let diceVal = Math.floor(Math.random()*6)+1;
    res.render("rolldice.ejs",{num : diceVal});
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});

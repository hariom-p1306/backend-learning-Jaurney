const express = require("express");
const app = express();

let port = 8080;

// Start server
app.listen(port, () => {
    console.log(`App is listening on port ${port}`);
});

app.get("/apple", (req, res) => {
    res.send("You contacted apple path");
});

app.get("/orange", (req, res) => {
    res.send("You contacted orange path");
});

app.post("/orange", (req, res) => {
    res.send("You contacted POST orange path");
});

// Catch-all route (fixed for Node 22)
app.use("/:username/:id",(req, res) => {
    let {username,id} = req.params;
   
    res.send(`welcome to the page of @${username}`);
});


app.get("/search",(req, res) =>{
    let {q} = req.params;
    if(!q){
        res.send("<h1>nothing search</H1>")
    }
    res.send(`<h1>Search result for query:${q}</h1>`);
});
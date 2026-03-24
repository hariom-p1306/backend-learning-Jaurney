const express =  require("express");
const app = express();
let port = 8080;
app.listen(port,() =>{
    console.log(`app is listening on port ${port}`);
});
app.get("/",(req,res) => {
    res.send("hello,i am root");
}); 
app.get("/:username/:id",(req,res) => {
    let {username,id} = req.params;
    let htmlStr = `<h1>Welcome to the page of @${username}!</h1>`
    // console.log(req.params);
    res.send(htmlStr);
}); 














// app.get("/apple",(req,res) => {
//     res.send("you contact apple path ");
// }); 
// app.get("/orange",(req,res) => {
//     res.send("you contact orange path ");
// }); 
// app.get("/mango",(req,res) => {
//     res.send("you contact mango path ");
// }); 
   
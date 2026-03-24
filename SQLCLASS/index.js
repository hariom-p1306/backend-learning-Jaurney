const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');
const express = require("express");
const app = express();
const path = require("path")
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));

// DB connection
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'delta_app',
    password: 'omKar#512'
});

// function returning an array for MySQL
let createRandomUser = () => {
  return [
    faker.string.uuid(),       // id
    faker.internet.username(), // username
    faker.internet.email(),    // email
    faker.internet.password()  // password
  ];
};


// query
let q = "INSERT INTO user (id, username, email, password) VALUES ?";

// prepare data
let data = [];
for (let i = 0; i < 200; i++) {
  data.push(createRandomUser());  // push array
}



// let user1 = [["123","123_afaa","ag@gail.com","abc"],
//  ["12334442","3434123_afaa","434ag@gail.com","43abc"]];

// try{
//     connection.query(q, [data],(err, result) =>{
//         if(err) throw err;
//         console.log(result);
        
//     });
// } catch(err){
//     console.log(err);
// }

// connection.end();

app.get("/",(req,res)=>{
  let q = ` select count(*) from user`;

  try{
    connection.query(q,(err, result) =>{
        if(err) throw err;
        let count = result[0]["count(*)"];
        res.render("home.ejs",{count});
    });
} catch(err){
    console.log(err);
    res.send("some error in DB");
}
})

app.listen("8080",()=>{
    console.log("server is listening to port 8080");
});


const mongoose = require('mongoose');

main()
.then(()=> {
console.log("connection successfull");
})
.catch(err => console.log(err));
async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');
}
const userSchema = new mongoose.Schema({
    name:String,
    email:String,
    age:Number,
});

const User = mongoose.model("User",userSchema); 
// const Employies = mongoose.model("Employies", userSchema);




// User.updateOne({name:"Chandrika"},{age:23}).then((res)=>{
//   console.log(res);
// })
// .catch((err)=>{
//   console.log(err);
// });



User.findByIdAndDelete("682f01a63d9769256bfab3a6").then((res)=>{
  console.log(res);
})
.catch((err)=>{
  console.log(err);
});




// User.deleteMany({age:{$gt:48}}).then((res)=>{
//   console.log(res);
// })
// .catch((err)=>{
//   console.log(err);
// });






// User.findOneAndUpdate({name:"Chandrika"},{age:65} ,{ new:true}).then((res)=>{
//   console.log(res);
// })
// .catch((err)=>{
//   console.log(err);
// });








// User.findById({_id:"682f01a63d9769256bfab3a5"}).then((res)=>{
//   console.log(res);
// }).catch((err)=>{
//   console.log(err);
// });








// User.insertMany([
//   {name:"Tony",email:"tony@gmail.com",age:45},
//   {name:"Hari",email:"hari@gmail.com",age:42},
//   {name:"Chandrika",email:"Chandrika@gmail.com",age:48},
//   {name:"Omm",email:"Omm@gmail.com",age:41},
// ]).then((res)=>{
//   console.log(res);
// }).catch((err)=>{
//   console.log(err);
// })









// e:"abcam",

//   email:"hp3432884@gmail.com",
//   age:21,
// });
// user2.save().then((res) =>{
//   console.log(res);

// }).catch((const user2 = new User({
//   namerr)=>{
//   console.log(err);
// });
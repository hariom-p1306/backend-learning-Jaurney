const mongoose = require('mongoose');


main()
.then(()=>{
    console.log("connection successful");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

const userSchema = new mongoose.Schema({
    name:String,
    email:String,
    age:Number,
});

// const User = mongoose.model("User",userSchema);

const User = mongoose.model("Employee",userSchema);



User.deleteMany({age :{$gt:40}})
.then((res)=>{
    console.log(res);
});
.catch((err)=>{
    console.log(err);
});



// User.findOneAndupdate({name:"Tony"},{ age:6},{new:true})
// .then((res)=>{
//     console.log(res);

// })
// .catch((err)=>{
//     console.log(err);
// });



// User.findById({'68b7cc4c4cb642a6933de407'})
// .then((res)=>{
//     console.log(res);
// })
// .catch((err)=>{
//     console.log(err);
// });

// User.insertMany([
//     {name:"Tony", email:"fjaja@gmail.com",age:54},
//     {name:"Tony", email:"fjaja@gmail.com",age:54},
//     {name:"Tony", email:"fjaja@gmail.com",age:54},
//     {name:"Tony", email:"fjaja@gmail.com",age:54},
//     {name:"Tony", email:"fjaja@gmail.com",age:54},
//     {name:"Tony", email:"fjaja@gmail.com",age:54},
//     {name:"Tony", email:"fjaja@gmail.com",age:54},
//     {name:"Tony", email:"fjaja@gmail.com",age:54},

//     {name:"Tony", email:"fjaja@gmail.com",age:54},


// ]).then((res) =>{
//     console.log(res);
// });

// const user2 = new User({
//     name:"Eve",
//     email:"hp3432884@gmail.com",
//     age:48,
// });

// user2
// .save()
// .then(res => {
//     console.log(res)})

// .catch((err)=>{
//     console.log(err);
// });
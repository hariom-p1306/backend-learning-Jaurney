const mongoose = require('mongoose');


main()
.then(()=>{
    console.log("connection successful");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/amazon');
}

const bookSchema = new mongoose.Schema({
    title :{
        type:String,
        required:true,
    },
    author:{
        type: String,
    },

    genre:[String],

    price:{
        type:Number,
    },

   
});

const Book = mongoose.model("Book",bookSchema);

Book.findByIdAndDelete("68b8fe745c41c8b08c739312")
  .then(res => console.log("Deleted:", res))
  .catch(err => console.log(err));

// let book1 = new Book({
//     title : "Mathematics",
//     author :"Rd sharma",
//     price :-1,
//     genre:["comics", "superheroes","fiction"],
// });

// book1
// .save()
// .then((res)=>{
//     console.log(res)
// })
// .catch((err)=>{
//     console.log(err);
// });
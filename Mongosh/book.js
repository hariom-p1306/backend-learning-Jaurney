const mongoose = require('mongoose');

main()
.then(()=> {
console.log("connection successfull");
})
.catch(err => console.log(err));
async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/amazon");
}

const bookSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
        maxLenght:20,
    },
    author:{
        type:String,
    },
    price:{
        type:Number,
        min:[1,"Price is too low for Amazon selling"],
    },
    discount:{
        type:Number,
        defoult:0,
    },
    category:{
        type: String,
        enum:["fiction", "non-finction"]
    },
    genre:[String]
});
const Book = mongoose.model("Book",bookSchema);

let book1 = new Book({
    title:"holyday v2",
    price:120,
    genre:["comics","superheroes","fiction"]
});
Book.findByIdAndUpdate("682f2cbbfd709076757d64b4",{price:500},{runValidators:true}).then((res)=>{
    console.log(res);
}).catch((err)=>{
    console.log(err.errors);
});

const mongoose = require("mongoose");
main()
  .then(() => {
    console.log("connection successful!");
  })

  .catch((err) => {
    console.log(err);
  });
async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/amazon");
}

//schema

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  author: {
    type: String,
  },
  price: { 
    type: Number,
    min: 1,
  },
  discount: {
    type: Number,
    default: 0,
  },
  category: {
    type: String,
    enum: ["frictional", "education", "non-frictional"],
  },
  genre: [String],
});

const Book = mongoose.model("Book", bookSchema);

let book1 = new Book({
  title: "Mathematics",
  author: "RD SHARMA",
  price: 800,
});

// book1.save().then(res=>{
//     console.log(res);
// }).catch(err =>{
//     console.log(err);
// });

let book2 = new Book({
  title: "how to kill a mockingbird",
  author: "Harper lee",
  price: 200,
});

// book2.save().then(res=>{
//     console.log(res);
// }).catch(err =>{
//     console.log(err);
// });

let book3 = new Book({
  title: "Happy happy",
  author: "samsung",
  price: 200,
});

// book3.save().then(res=>{
//     console.log(res);
// }).catch(err =>{
//     console.log(err);
// });

let book4 = new Book({
  title: "marvel Comics",
  author: "Marvel",
  price: 1800,
});

// book4.save().then(res=>{
//     console.log(res);
// }).catch(err =>{
//     console.log(err);
// });

let book5 = new Book({
  title: "WD",
  author: "EB",
  price: 1600,
  category: "frictional",
});

// book5.save().then(res=>{
//     console.log(res);
// }).catch(err =>{
//     console.log(err);
// });

let book6 = new Book({
  title: "xman",
  author: "dc",
  price: 1800,
  category: "frictional",
  genre: ["comic", "comedy", "Romantic"],
});

// book6.save().then(res=>{
//     console.log(res);
// }).catch(err =>{
//     console.log(err);
// });

// update
// Book.findByIdAndUpdate("69114884abc16d18d6fd2221",{price:-500}).then(result=>{
//     console.log(result);
// }).catch(err=>{
//     console.log(err);
// })

// check schemas at time of updation

// using min at the schema to check
Book.findByIdAndUpdate("69114884abc16d18d6fd2221",
     { price: -100 }, 
     {runValidators:true}
   
    ).then((result) => {
    console.log(result);
  })
  .catch((err) => {
    console.log(err.errors.price.message);
  });

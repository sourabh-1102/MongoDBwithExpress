const mongoose = require("mongoose");
main()
  .then(() => {
    console.log("connection successful!");
  })

  .catch((err) => {
    console.log(err);
  });
async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/test");
}

//schema

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number,
});

const User = mongoose.model("User", userSchema);


// // DELETE
// User.deleteOne({name:"Tony"}).then((result)=>{
//     console.log(result);
// })
// .catch((err)=>{
//     console.log(err);
// })
 
// User.findByIdAndDelete("690de98bc9e819c5763ea782").then((result)=>{
//     console.log(result);
// })
// .catch((err)=>{
//     console.log(err);
// })

// User.findOneAndDelete({name:" Adam"}).then((rsl)=>{
//     console.log(rsl);
// }).catch((err)=>{
//     console.log(err);
// })








// FIND
// User.findById("690dec2022ebf342fadf8584")
//                         .then((result)=>{
//                             console.log(result);
//                         })
//                         .catch((err)=>{
//                             console.log(err);
//                         });

//  User.find({_id:"690de8fae36d0d077c096d10" })
//                         .then((result)=>{
//                             console.log(result[0]);
//                         })
//                         .catch((err)=>{
//                             console.log(err);
//                         });

// const user1 = new User({
//   name: "Adam",
//   email: "adamxeve@143@gmail.com",
//   age: 48,
// });

// User.insertMany([
//     {name:"Tony", email:"tony@tt@mail.com", age:50},
//     {name:"Tai", email:"tai@mail.com", age:46},
//     {name:"Cahi", email:"cahi@c@mail.com", age:45},
//     {name:"Moyo", email:"moyo@m@mail.com", age:25},
// ]).then((res)=>{
//     console.log(res);
// }).catch((err)=>{
//     console.log(err);
// })

// user1.save();

// const user2 = new User({
//   name: "Eve",
//   email: "evexadam@141@gmail.com",
//   age: 48,
// });
// user2.save().then((res)=>{
//     console.log(res);
// }).catch((err)=>{
//     console.log(err);
// })

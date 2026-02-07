const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

main()
.then( () => {
    console.group("connection successful");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}


let allChats = [
    {
        from : "Om",
        to : "Omkar",
        msg : "Helloo",
        created_at : new Date()
    },
    {
        from : "Rohan",
        to : "Arti",
        msg : "Hiiii",
        created_at : new Date()
    },
    {
        from : "Sanket",
        to : "Omkar",
        msg : "Send pdfs",
        created_at : new Date()
    },
    {
        from : "Om",
        to : "priya",
        msg : "GM",
        created_at : new Date()
    },
    {
        from : "Paddu",
        to : "rahul",
        msg : "Exam kad hai",
        created_at : new Date()
    },
];

Chat.insertMany(allChats);


const express = require("express");
const {default:mongoose} = require("mongoose");
const cors = require("cors");
const db = require('./schema/database')
const port = 5000;
require('dotenv').config();

const server = express();
server.use(express.json())
server.use(cors());

// mongoose.connect("mongodb://localhost:27017/Netfix",{useNewUrlParser:true,useUnifiedTopology:true})
// mongoose.connect("mongodb+srv://ganapathisoftlogic_db_user:6NgEnAqkdpg6ATRf@cluster0.ezxwamt.mongodb.net/Netfix?appName=Cluster0",
// mongoose.connect(process.env.localdb,{useNewUrlParser:true,useUnifiedTopology:true})
mongoose.connect(process.env.webdb,{useNewUrlParser:true,useUnifiedTopology:true})
.then(()=>{console.log("Mongo db Connected successfully..👌")})
.catch((err)=>{console.log("error inconnectind db",err)});

// server.get("/",(req,res)=>{
//     res.write("Server Ready");
//     res.end();
// });
server.get("/", async (req, res) => {
  const users = await db.find();
  res.json(users);
});


server.post("/useraccount",async(req,res)=>{
    try{
        const {userEmail} = req.body;
        console.log(userEmail);
        if(!userEmail){
            console.error("Data not recived in front end");
            return res.status(400).json({Error:"Cleint Error 404"});
        }
        else{
           let userData = new db({userEmail});
           await userData.save();
           return res.status(200).json({Message:"Data saved in db"})
        }
    }
    catch(err){
        console.error("backend error",err);
        return res.status(500).json({Error:"Server error 505"});
    }
});


server.listen(port,(err)=>{
    if(err){
        console.error(err);
    }
    else{
        console.log(`server running on port ${port}`);
    }
});
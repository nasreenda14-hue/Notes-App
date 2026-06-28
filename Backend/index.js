const express=require("express")
const mongoose=require("mongoose")
const cors=require("cors")
const NotesModel=require ("./Models/note")

const app=express()

app.use(express.json())
app.use(cors())

mongoose.connect("mongodb://localhost:27017/notesapp")
.then(()=>{ console.log("Connected to MongoDB")})
.catch((err)=>{ console.log("Error connecting to MongoDB",err)}) 

app.get("/notes",(req,res)=>{
    NotesModel.find()
    .then((notes)=>{res.json(notes)})
    .catch((err)=>{res.json(err)})
})

app.post("/notes",(req,res)=>{
    NotesModel.create(req.body)
    .then((note)=>{res.json(note)})
    .catch((err)=>{res.json(err)})
})

app.put("/notes/:id",(req,res)=>{
    NotesModel.findByIdAndUpdate(req.params.id,req.body,{new:true})
    .then((note)=>{res.json(note)})
    .catch((err)=>{res.json(err)})
})

app.delete("/notes/:id",(req,res)=>{
    NotesModel.findByIdAndDelete(req.params.id)
    .then((note)=>{res.json(note)})
    .catch((err)=>{res.json(err)})
})


app.listen(5000,()=>{
    console.log("Server is running on port 5000")
})
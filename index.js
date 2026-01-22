const express = require("express");
const path=require("path");
const {v4:uuidv4}=require("uuid");
const methodOverride=require("method-override");


const app = express();
const port = 3000;

app.use(methodOverride("_method"))
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"))
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));


let posts = [
    {
        id:uuidv4(),
        username: "Tanim123",
        content: "Showing any picture",
        image: "https://preview.redd.it/first-wild-animal-ive-ever-captured-completely-by-chance-v0-9vq4qw05augf1.jpeg?width=640&crop=smart&auto=webp&s=0f029f17a0b4de4bdf8ef7728020e228173307ac"
    },
    {
        id:uuidv4(),
        username: "Ashraful890",
        content: "Showing any picture",
        image: "https://cdn.pixabay.com/photo/2024/12/27/14/58/owl-9294302_1280.jpg"
    },
    {
        id:uuidv4(),
        username: "Rofikul567",
        content: "Showing any picture",
        image: "https://images.pexels.com/photos/761437/pexels-photo-761437.jpeg"
    },
    {
        id:uuidv4(),
        username: "Kamrul196",
        content: "Showing any picture",
        image: "https://media.istockphoto.com/id/1458215547/photo/brown-bear.jpg?s=612x612&w=0&k=20&c=MRQhtNC_-P0llLRwwA3wmbQL6iroSjUla1PmvvEWCZU="
    }
]
//home page
app.get("/posts", (req, res) => {
    res.render("index.ejs",{posts});
})
//create post
app.get("/posts/new",(req,res)=>{
    res.render("newPost.ejs")
})
app.post("/posts",(req,res)=>{
    let{username,content,image}=req.body;
    let id=uuidv4();
    posts.push({id,username,content,image})
    res.redirect("/posts");
})
//view details
app.get("/posts/:id",(req,res)=>{
    let{id}=req.params;
    let post=posts.find((p)=>id===p.id)
    res.render("detail.ejs",{post})
})
//edit post
app.get("/posts/:id/new",(req,res)=>{
    let{id}=req.params;
    let post=posts.find((p)=>id===p.id)
    res.render("editPost.ejs",{post});
})
app.patch("/posts/:id",(req,res)=>{
    let{id}=req.params;
    let newContent=req.body.content;
    let newImage=req.body.image;
    let post=posts.find((p)=>id===p.id);
    post.content=newContent;
    post.image=newImage;
    res.redirect("/posts");
})



app.listen(port, () => {
    console.log("server is running on port 3000");
})
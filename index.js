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
        content: "A deer (pl.: deer) or true deer is a hoofed ruminant ungulate of the family Cervidae (informally the deer family). Cervidae is divided into subfamilies Cervinae (which includes, among others, muntjac, elk (wapiti), red deer, and fallow deer) and Capreolinae (which includes, among others reindeer (caribou), white-tailed deer, roe deer, and moose). Male deer of almost all species (except the water deer), as well as female reindeer, grow and shed new antlers each year. These antlers are bony extensions of the skull and are often used for combat between males.",
        image: "https://a-z-animals.com/media/2022/11/shutterstock_1722903079-1-1024x683.jpg"
    },
    {
        id:uuidv4(),
        username: "Ashraful890",
        content: "Lionel Andrés Messi[note 1] (born 24 June 1987) is an Argentine professional footballer who plays as a forward for and captains both Major League Soccer club Inter Miami and the Argentina national team. Widely regarded as one of the greatest players in history, Messi has set numerous records for individual accolades won throughout his professional footballing career, including eight Ballon d'Ors, six European Golden Shoes, and eight times being named the world's best player by FIFA.[note 2] In 2025, he was named the All Time Men's World Best Player by the IFFHS. He is the most decorated player in the history of professional football having won 46 team trophies.[note 3] Messi's records include most goals in a calendar year (91), most goals for a single club (672 for Barcelona), most goals in La Liga (474), most assists in international football (61), most goal contributions in the FIFA World Cup (21), and most goal contributions in the Copa América (32)",
        image: "https://cdn-thegame.imago-images.com/wp-content/uploads/imago1020550105h.jpg"
    },
    {
        id:uuidv4(),
        username: "Rofikul567",
        content: "Japan[a] is an island country in East Asia. Located in the Pacific Ocean off the northeast coast of the Asian mainland, it is bordered to the west by the Sea of Japan and extends from the Sea of Okhotsk in the north to the East China Sea in the south. The Japanese archipelago consists of four major islands alongside 14,121 smaller islands. Japan is divided into 47 administrative prefectures and eight traditional regions, and around 75% of its terrain is mountainous and heavily forested, concentrating its agriculture and highly urbanized population along its eastern coastal plains. With a population of over 123 million as of 2025, it is the world's 11th most populous country. Tokyo is the country's capital and largest city.",
        image: "https://www.superprof.ca/blog/wp-content/uploads/2017/11/fushimi-inari-taisha-shrine-kyoto-japan-temple-161401-980x574.jpeg"
    },
    {
        id:uuidv4(),
        username: "Kamrul196",
        content: "Bears are carnivoran mammals of the family Ursidae (/ˈɜːrsɪdiː, -daɪ/). They are classified as caniforms, or doglike carnivorans. Although only eight species of bears are extant, they are widespread, appearing in a wide variety of habitats throughout most of the Northern Hemisphere and partially in the Southern Hemisphere. Bears are found on the continents of North America, South America, and Eurasia. Common characteristics of modern bears include large bodies with stocky legs, long snouts, small rounded ears, shaggy hair, plantigrade paws with five nonretractile claws, and short tails.",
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
//delete post
app.delete("/posts/:id",(req,res)=>{
    let{id}=req.params;
    posts=posts.filter((p)=>id!==p.id);
    res.redirect("/posts");
})


app.listen(port, () => {
    console.log("server is running on port 3000");
})
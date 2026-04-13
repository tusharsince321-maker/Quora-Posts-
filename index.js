const express = require('express');
const app = express();
const port = 8080;
const path = require("path");
const { v4: uuidv4 } = require(`uuid`);
const methodOverride = require('method-override');

app.use(express.urlencoded ({ extended : true }));
app.use(methodOverride('_method'));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));

let posts = [
    {
        id: uuidv4(),
        username: "Tushar",
        content: "web developer",
    },
      {
        id: uuidv4(),
        username: "Sharadha",
        content: "Data analyst",
    },
      {
        id: uuidv4(),
        username: "rahulkumar",
        content: "Ai developer",
    },
];
let nextId = 4;

app.get("/posts",(req,res)=>
{
   res.render("index.ejs",{ posts });
});
app.get("/posts/new",(req,res)=>
{
    res.render("new.ejs");
     

});

app.post("/posts",(req,res)=>
{
    let {username, content} = req.body;
    let newId = uuidv4();
    posts.push({ id: String(nextId++), username, content });
    res.redirect("/posts");
    
});
app.patch("/posts/:id",(req,res)=>
{
   let { id } = req.params;
   let newContent = req.body.content;
   let post = posts.find((p)=>id === p.id);
   post.content = newContent;
   res.redirect("/posts");
    
});
app.get("/posts/:id/edit",(req,res)=>
{
   let { id } = req.params;
   let post = posts.find((p)=> p.id === id);
   if (!post) {
      return res.status(404).send("Post not found");
   }
   res.render("edit.ejs", { post });
});

app.get("/posts/:id",(req,res)=>
{
   let { id } = req.params;
   let post = posts.find((p)=> p.id === id);
    console.log(id);
   if (!post) {
      return res.status(404).send("Post not found");
   }

   res.render("show.ejs", { post });
});
app.delete("/posts/:id",(req,res)=>
{
    let { id } = req.params;
    posts = posts.filter((p) => p.id !== id);
    res.redirect("/posts");
});
app.listen(port, () => {
    console.log(`Listening on port ${port}`);
});

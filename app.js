import express from "express";
import bodyParser from "body-parser";

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");

// In-memory posts
let posts = [];
let postId = 1;

// Home – View Posts
app.get("/", (req, res) => {
  res.render("index", { posts });
});

// Create Post
app.post("/create", (req, res) => {
  const { title, content } = req.body;

  posts.push({
    id: postId++,
    title,
    content,
    date: new Date().toLocaleDateString(),
  });

  res.redirect("/");
});

// Edit Post Page
app.get("/edit/:id", (req, res) => {
  const post = posts.find(p => p.id === Number(req.params.id));
  res.render("edit", { post });
});

// Update Post
app.post("/edit/:id", (req, res) => {
  const post = posts.find(p => p.id === Number(req.params.id));
  post.title = req.body.title;
  post.content = req.body.content;

  res.redirect("/");
});

// Delete Post
app.post("/delete/:id", (req, res) => {
  posts = posts.filter(p => p.id !== Number(req.params.id));
  res.redirect("/");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

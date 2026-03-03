const { JSDOM } = require("jsdom");
const createDOMPurify = require("dompurify");
const express = require("express");
const helmet = require("helmet");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

const comments = [];

app.use(
  helmet.contentSecurityPolicy({
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
    },
  }),
);

app.get("/", (req, res) => {
  res.render("index", { comments });
});

app.post("/comment", (req, res) => {
  const window = new JSDOM("").window;
  const DOMPurify = createDOMPurify(window);
  const cleanText = DOMPurify.sanitize(req.body.text);
  comments.push(cleanText);
  res.redirect("/");
});

app.listen(3000, () => console.log("Сервер запущен на http://localhost:3000"));

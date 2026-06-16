const express = require("express");
const path = require("path");
const hbs = require("hbs");
const cookieParser = require("cookie-parser");

//setting paths
const static_path = path.join(__dirname,"../public");
const templates_path = path.join(__dirname,"../templates/views");
const templates_partials = path.join(__dirname,"../templates/partials");

//express app configs
const app = express();
app.use(express.static(static_path));
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({extended: false}));

//related to hbs
app.set("view engine", "hbs");
app.set("views", templates_path);
hbs.registerPartials(templates_partials);


app.get("/", (req, res) => {
    res.render("index");
});

app.get("/product_page", (req, res) => {
    res.render("product_page");
});

app.get("/cart", (req, res) => {
    res.render("cart");
});

//defining port and running server
const dotenv = require("dotenv").config();
const port = process.env.port | 80;
app.listen(port, () => console.log(`Server running at port ${port}`));
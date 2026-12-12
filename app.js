// @author Shan Narayanan Sivakumar
// TechFox final project - app.js
// @reference Week 10 lecture and lab (Express app setup) and Week 11 lecture and lab (Mongoose connection)
// @reference dotenv package require("dotenv").config() loads values from .env (npmjs.com/package/dotenv)
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const app = express();
const Product = require("./models/products");
const Contact = require("./models/contact");

// @reference Week 11 lecture and lab mongoose.connect().then().catch(), app.listen inside .then
const dbURI = process.env.MONGODB_URI;

mongoose.connect(dbURI)
    .then(() => {
        app.listen(process.env.PORT || 3000);
        console.log("Connected to MongoDB");
    })
    .catch((err) => console.log(err));

// @reference: Week 10 lecture and lab for EJS view engine Week 11 lectureand lab for static files
app.set("view engine", "ejs");
app.use(express.static("public"));

// @reference Week 11 lecture and lab for Model.find() Week 10 lecture and lab for passing data to a view
app.get("/", (req, res) => {
    res.render("index", { title: "Home" });
});

// @reference MDN for Array.reduce() and Array.filter() (developer.mozilla.org)
app.get("/dashboard", (req, res) => {
    Product.find()
        .then((products) => {
            const totalProducts = products.length;
            const totalStock = products.reduce((sum, product) => sum + product.quantity, 0);
            const totalValue = products.reduce((sum, product) => sum + product.quantity * product.unit_price, 0);
            const outOfStock = products.filter((product) => product.quantity === 0).length;
            res.render("dashboard", { title: "Dashboard", totalProducts: totalProducts, totalStock: totalStock, totalValue: totalValue, outOfStock: outOfStock });
        })
        .catch((err) => {
            console.log(err);
            res.status(500).render("500", { title: "Error" });
        });
});

// @reference Week 13 for REST endpoints (/api/albums) Week 11 lecture and lab for Model.find()
app.get("/api/products", (req, res) => {
    Product.find()
        .then((products) => res.json(products))
        .catch((err) => { console.log(err); res.status(500).render("500", { title: "Error" }); });
});

// @reference Week 11 lecture and lab for rendering a list Week 10 lecture and lab for passing data to a view
// @reference: CA-1 inventory.js 
app.get("/products", (req, res) => {
    const categories = ["Monitors", "Computers", "Laptops", "Peripherals", "Audio", "Storage", "Mobile", "Wearables", "Accessories", "Other"];
    const searchBy = req.query.searchBy || "code";
    const filter = {};
    if (searchBy === "code" && req.query.code) {
        filter.code = req.query.code;
    } else if (searchBy === "category" && req.query.category) {
        filter.category = req.query.category;
    }
    let query = Product.find(filter);
    if (req.query.sort === "price-asc") {
        query = query.sort({ unit_price: 1 });
    } else if (req.query.sort === "price-desc") {
        query = query.sort({ unit_price: -1 });
    } else if (req.query.sort === "name") {
        query = query.sort({ name: 1 });
    } else if (req.query.sort === "stock") {
        query = query.sort({ quantity: -1 });
    }
    query
        .then((products) => {
            // @reference MDN for Array.sort() (sort by total value, quantity x unit price, high to low)
            if (req.query.sort === "value") {
                products.sort((a, b) => (b.quantity * b.unit_price) - (a.quantity * a.unit_price));
            }
            res.render("products", { title: "Products", products: products, categories: categories, searchBy: searchBy, code: req.query.code || "", category: req.query.category || "", sort: req.query.sort || "" });
        })
        .catch((err) => { console.log(err); res.status(500).render("500", { title: "Error" }); });
});

app.use(express.urlencoded({ extended: true }));

// @reference Week 12 lecture and lab to create form
// @reference MDN
app.post("/products", (req, res) => {
    if (typeof req.body.tags === "string") {
        req.body.tags = req.body.tags.split(",").map((tag) => tag.trim()).filter((tag) => tag !== "");
    }
    const product = new Product(req.body);
    product.save()
        .then(() => res.redirect("/products"))
        // @reference music-dashboard lab and Mongoose docs ValidationError 
        .catch((err) => {
            console.log(err);
            if (err.name === "ValidationError") {
                res.status(400).send("Could not add product. " + err.message);
            } else if (err.code === 11000) {
                res.status(400).send("A product with that Code already exists.");
            } else {
                res.status(500).render("500", { title: "Error" });
            }
        });
});

// @reference Week 10 lecture and lab for rendering a view and passing data
app.get("/contact", (req, res) => {
    res.render("contact", { title: "Contact", sent: false });
});

// @reference Week 10 lecture and lab
app.post("/contact", (req, res) => {
    const contact = new Contact(req.body);
    contact.save()
        .then(() => {
            res.render("contact", { title: "Contact", sent: true });
        })

        .catch((err) => {
            console.log(err);
            if (err.name === "ValidationError") {
                res.status(400).send("Could not send message. " + err.message);
            } else {
                res.status(500).render("500", { title: "Error" });
            }
        });
});

// @reference Week 10 lecture and lab
app.get("/faq", (req, res) => {
    res.render("faq", { title: "FAQ" });
});

// @reference Week 12 lecture and lab POST /:id 
// @reference music-dashboard lab app
app.post("/products/:id", (req, res) => {
    if (typeof req.body.tags === "string") {
        req.body.tags = req.body.tags.split(",").map((tag) => tag.trim()).filter((tag) => tag !== "");
    }
    Product.findOneAndUpdate({ _id: req.params.id }, req.body, { runValidators: true })
        .then(() => res.redirect("/products"))
        // @reference music-dashboard lab app for res.status(400) for bad input, res.status(500); Mongoose docs for ValidationError name, duplicate key error code 11000
        .catch((err) => {
            console.log(err);
            if (err.name === "ValidationError") {
                res.status(400).send("Could not update product. " + err.message);
            } else if (err.code === 11000) {
                res.status(400).send("A product with that Code already exists.");
            } else {
                res.status(500).render("500", { title: "Error" });
            }
        });
});

// @reference Week 12 lecture and lab
app.delete("/products/:id", (req, res) => {
    Product.findByIdAndDelete(req.params.id)
        .then(() => res.json({ redirect: "/products" }))
        .catch((err) => { console.log(err); res.status(500).render("500", { title: "Error" }); });
});

// @reference Week 10 lecture and lab
app.get("/products/new", (req, res) => {
    res.render("add-product", { title: "Add Product" });
});


// @reference Week 12 lecture and lab
app.get("/products/:id", (req, res) => {
    Product.findById(req.params.id)
        .then((product) => {
            if (!product) {
                return res.status(404).render("404", { title: "Page not found" });
            }
            res.render("product-detail", { title: product.name, product: product });
        })
        .catch((err) => { console.log(err); res.status(500).render("500", { title: "Error" }); });
});

// @reference Week 12 lecture and lab
app.get("/products/:id/edit", (req, res) => {
    Product.findById(req.params.id)
        .then((product) => {
            if (!product) {
                return res.status(404).render("404", { title: "Page not found" });
            }
            const categories = ["Monitors", "Computers", "Laptops", "Peripherals", "Audio", "Storage", "Mobile", "Wearables", "Accessories", "Other"];
            res.render("edit-product", { title: "Edit Product", product: product, categories: categories });
        })
        .catch((err) => { console.log(err); res.status(500).render("500", { title: "Error" }); });
});

// @reference Week 10 lecture and lab
app.use((req, res) => {
    res.status(404).render("404", { title: "Page not found" });
});

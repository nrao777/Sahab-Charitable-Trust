const express = require("express");
const app = express();
const path = require("path");
const ejsMate = require('ejs-mate');
const listingRouter = require("./routes/listing.js");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({extended: true}));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "public")));



//INDEX ROUTE
app.get("/", async(req, res) => {
    res.render("pages/index.ejs");
});



app.use("/listings", listingRouter);


app.listen(8080, () => {
    console.log("server is listing on port 8080")
});                                                            
const express =  require("express");
const router = express.Router();

//about
router.get("/about", async(req, res) => {
    res.render("pages/about.ejs");
});

//cancer
router.get("/cancer-care", async(req, res) => {
    res.render("pages/cancer.ejs")
});

//child education
router.get("/child-education", async(req, res) => {
    res.render("pages/child.ejs");
});

//women empowerment
router.get("/women-empowerment", async(req, res) => {
    res.render("pages/women.ejs");
});

//job placement
router.get("/job-placement", async(req, res) => {
    res.render("pages/job.ejs");
});

//about-mission
router.get("/mission", async(req, res) => {
    res.render("pages/mission.ejs");
});


//about-objective
router.get("/objective", async(req, res) => {
    res.render("pages/objective.ejs");
});

//gallery
router.get("/gallery", async(req, res) => {
    res.render("pages/gallery.ejs");
});

//membership - join-sct
router.get("/join-sct", async(req, res) => {
    res.render("pages/join-sct.ejs");
});

//membership-why-join
router.get("/why-join", async(req, res) => {
    res.render("pages/why-join.ejs");
});

//contact
router.get("/contact", async(req, res) => {
    res.render("pages/contact.ejs");
});

router.get("/donation", async(req, res) => {
    res.render("pages/donation.ejs");
});

router.post("/contact", async(req, res) => {
    console.log(req.body);
    res.send("Thank you for contacting us. We will get back to you soon!");
});

router.post("/join-sct", async(req, res) => {
    console.log(req.body);
    res.send("Thank you for Sending Message. We will get back to you soon!");
});

module.exports = router;
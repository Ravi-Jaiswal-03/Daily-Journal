   
const homecontent = "A Daily Jurnal is a website or blog that publishes content about technology, covering topics like gadgets, software, coding, and cybersecurity. These blogs are regularly updated with new posts, which can range from technical tutorials for professionals to reviews for everyday consumers.";
const aboutcontent = "aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit ess";
const contactcontent = "cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.";





const express = require("express");
const body_parser = require("body-parser");
const https = require("https");
const bodyParser = require("body-parser");
const _ = require("lodash")

const app = express();

app.set("view engine", "ejs");

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

const post_arr = [];

app.get("/", function (req, res) {
    res.render("home", { startingcontent: homecontent, post_arr: post_arr });
})
app.get("/contact", function (req, res) {
    res.render("contact", { contactcont: contactcontent });
})
app.get("/about", function (req, res) {
    res.render("about", { Aboutcontent: aboutcontent });
})
app.get("/compose", function (req, res) {
    res.render("compose");
})


app.post("/compose", function (req, res) {

    // data=req.body.postTitle +  + req.body.post ;
    const data = {
        title: req.body.postTitle,
        content: req.body.post
    }
    
    post_arr.push(data);
    
    // console.log(post_arr)
    res.redirect("/");
})



app.get("/topic/:topicName", function (req, res) {
    const requestTitle = _.lowerCase(req.params.topicName);
    


    post_arr.forEach(function (data) {
        const storedTitle = _.lowerCase(data.title);

        if (requestTitle === storedTitle) {
            
            
            res.render("post",{title:data.title, content:data.content});

            
        } else {
            console.log("mission unsuccesful");

        }
    })



})

app.listen(3000, function () {

})






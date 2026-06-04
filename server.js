const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let contacts = [];

app.get("/", (req, res) => {
    res.send("HOME WORKING");
});

// Add Contact
app.post("/contacts", (req, res) => {

    if (contacts.length >= 3) {
        return res.send("Maximum 3 contacts allowed");
    }

    contacts.push(req.body);

    console.log("New Contact Added:");
    console.log(req.body);

    res.send("Contact Added");
});

// View Contacts
app.get("/contacts", (req, res) => {
    res.json(contacts);
});

// SOS Alert
app.post("/sos", (req, res) => {

    console.log("🚨 SOS ALERT RECEIVED");

    console.log(req.body);

console.log(
    "Google Maps Link:",
    `https://www.google.com/maps?q=${req.body.latitude},${req.body.longitude}`
);

    res.send("SOS Received");

});

app.listen(5000, () => {
    console.log("SERVER STARTED");
});
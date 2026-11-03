//{ "id": 1, "text": "Simplicity is the soul of efficiency.", "author": "Austin Freeman" }

const express = require("express");
const app = express();
const PORT = 3000;
const json = require("express").json;

app.use(json());

//end-point for getting a random quote + req + res
//listen to the server

app.get("/", (req, res) => {
    res.send("The api is running!")
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
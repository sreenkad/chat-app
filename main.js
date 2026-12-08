const express = require("express")
const app = express();

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

app.get("/api/data", (req, res) =>{
    res.json({
        message: "Hello from Express!",
        status: "success",
        data: {
            name: "Kunju",
            role: "Student"
        }
    });
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
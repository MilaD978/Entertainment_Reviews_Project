const http = require("node:http");

let app = express();
app.set("view engine", "ejs");

app.get("/", (req, res) => {
    res.render("index.ejs")
}) 

app.listen(5000);
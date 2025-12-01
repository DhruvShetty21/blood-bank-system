require("dotenv").config();
const connectDB  = require("./src/config/db.js");
const app = require("./src/app.js");

connectDB();
const port = process.env.port || 5000;
app.listen(port, ()=>console.log(`server is running at ${port}`));
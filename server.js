// server ko start krna or data base se connect krna

// dns setup
const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
dns.setDefaultResultOrder("ipv4first");

require("dotenv").config();
const connectToDb = require("./src/config/database");
const app = require("./src/app");

connectToDb();

app.listen(3000, () => {
  console.log("server is running on port 3000");
});

import express from "express";
import session from "express-session";
import bodyParser from "body-parser";
import fs from "fs";

const app = express();
const PORT = 3000;

app.use(express.static("."));
app.use(bodyParser.urlencoded({ extended: true }));

app.use(
  session({
    secret: "analog-secret",
    resave: false,
    saveUninitialized: true,
  })
);

// Load users
function loadUsers() {
  if (!fs.existsSync("users.json")) return [];
  return JSON.parse(fs.readFileSync("users.json"));
}

// Save users
function saveUsers(users) {
  fs.writeFileSync("users.json", JSON.stringify(users, null, 2));
}

// -------- ROUTES --------

// Homepage (redirect depending on login)
app.get("/", (req, res) => {
  if (req.session.user) {
    res.sendFile("partials/portfolio.html", { root: "." });
  } else {
    res.sendFile("partials/login.html", { root: "." });
  }
});

// Login request
app.post("/login", (req, res) => {
  const users = loadUsers();
  const user = users.find(
    (u) => u.username === req.body.username && u.password === req.body.password
  );

  if (!user) return res.send("Invalid credentials. <a href='/'>Try again</a>");

  req.session.user = user;
  res.redirect("/");
});

// Register request
app.post("/register", (req, res) => {
  const users = loadUsers();
  const exists = users.find((u) => u.username === req.body.username);

  if (exists) return res.send("Username already exists.");

  users.push({
    username: req.body.username,
    password: req.body.password,
  });

  saveUsers(users);
  res.redirect("/");
});

// Logout
app.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/");
  });
});

// Creepy page
app.get("/creepy", (req, res) => {
  res.sendFile("partials/creepy.html", { root: "." });
});

app.listen(PORT, () => console.log(`Running at http://localhost:${PORT}`));
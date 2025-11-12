import express, { Request, Response, NextFunction } from "express";
import cookieParser from "cookie-parser";
import path from "path";

const app = express();

const users = [{ username: "admin", password: "admin12345" }];

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public"))); 

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

function requireLogin(req: Request, res: Response, next: NextFunction) {
  if (!req.cookies.username) {
    return res.redirect("/login");
  }
  next();
}

// Home
app.get("/", (req: Request, res: Response) => {
  res.render("home", { username: req.cookies.username || null });
});

// Login (GET)
app.get("/login", (req: Request, res: Response) => {
  res.render("login", { error: null });
});

// Login (POST)
app.post("/login", (req: Request, res: Response) => {
  const { username, password } = req.body;

  const foundUser = users.find(
    (user) => user.username === username && user.password === password
  );

  if (!foundUser) {
    return res.render("login", { error: "❌ Credenciales incorrectas" });
  }

  res.cookie("username", username, { maxAge: 1000 * 60 * 60 }); 
  res.redirect("/profile");
});

app.get("/profile", requireLogin, (req: Request, res: Response) => {
  res.render("profile", { username: req.cookies.username });
});

// Logout
app.get("/logout", (req: Request, res: Response) => {
  res.clearCookie("username");
  res.redirect("/login");
});

app.listen(3500, () => {
  console.log("✅ Servidor corriendo en http://localhost:3500");
});

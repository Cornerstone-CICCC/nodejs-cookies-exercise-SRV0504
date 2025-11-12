"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const path_1 = __importDefault(require("path"));
const app = (0, express_1.default)();
const users = [{ username: "admin", password: "admin12345" }];
app.use(express_1.default.urlencoded({ extended: true }));
app.use((0, cookie_parser_1.default)());
app.use(express_1.default.static(path_1.default.join(__dirname, "public")));
app.set("view engine", "ejs");
app.set("views", path_1.default.join(__dirname, "views"));
function requireLogin(req, res, next) {
    if (!req.cookies.username) {
        return res.redirect("/login");
    }
    next();
}
// Home
app.get("/", (req, res) => {
    res.render("home", { username: req.cookies.username || null });
});
// Login (GET)
app.get("/login", (req, res) => {
    res.render("login", { error: null });
});
// Login (POST)
app.post("/login", (req, res) => {
    const { username, password } = req.body;
    const foundUser = users.find((user) => user.username === username && user.password === password);
    if (!foundUser) {
        return res.render("login", { error: "❌ Credenciales incorrectas" });
    }
    res.cookie("username", username, { maxAge: 1000 * 60 * 60 });
    res.redirect("/profile");
});
app.get("/profile", requireLogin, (req, res) => {
    res.render("profile", { username: req.cookies.username });
});
// Logout
app.get("/logout", (req, res) => {
    res.clearCookie("username");
    res.redirect("/login");
});
app.listen(3500, () => {
    console.log("✅ Servidor corriendo en http://localhost:3500");
});

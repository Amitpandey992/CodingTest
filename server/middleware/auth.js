import jwt from "jsonwebtoken";

function auth(req, res, next) {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;
    if (!token) return res.status(401).json({ message: "Unauthorized" });
    try {
        const secret = process.env.JWT_SECRET || "dev_secret";
        const payload = jwt.verify(token, secret);
        req.user = { id: payload.id };
        next();
    } catch (e) {
        return res.status(401).json({ message: "Invalid token" });
    }
}

export default auth;

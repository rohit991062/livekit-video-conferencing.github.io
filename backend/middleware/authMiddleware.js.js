// middleware/authMiddleware.js
import { admin } from "../config/firebaseAdmin.js";

export function authMiddleware(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.replace("Bearer ", "");
  if (!token) return res.status(401).json({ error: "No token provided" });

  admin.auth().verifyIdToken(token)
    .then(decoded => {
      req.user = decoded;
      next();
    })
    .catch(err => {
      console.error("Token verification failed:", err);
      res.status(401).json({ error: "Invalid token" });
    });
}

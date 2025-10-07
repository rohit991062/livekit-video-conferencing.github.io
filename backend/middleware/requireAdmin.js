// backend/middleware/requireAdmin.js
export default function requireAdmin(req, res, next) {
  const admins = (process.env.ADMINS || "").split(",").filter(Boolean);
  const uid = req.user?.uid;
  const isAdmin = admins.includes(uid) || req.user?.admin === true || req.user?.role === "admin";
  if (!isAdmin) return res.status(403).json({ error: "forbidden" });
  next();
}

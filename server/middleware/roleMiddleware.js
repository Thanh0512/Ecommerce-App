// Chỉ cho admin
const adminOnly = (req, res, next) => {
    if (req.user && req.user.role === "admin") {
        return next();
    }
    return res.status(403).json({ message: "Not authorized as admin" });
};

// Cho admin hoặc consultant
const adminOrConsultant = (req, res, next) => {
    if (req.user && (req.user.role === "admin" || req.user.role === "consultant")) {
        return next();
    }
    return res.status(403).json({ message: "Not authorized" });
};

// Chỉ cho consultant
const consultantOnly = (req, res, next) => {
    if (req.user && req.user.role === "consultant") {
        return next();
    }
    return res.status(403).json({ message: "Not authorized as consultant" });
};

module.exports = {
    adminOnly,
    adminOrConsultant,
    consultantOnly,
};
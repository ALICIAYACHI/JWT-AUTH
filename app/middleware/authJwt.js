import jwt from "jsonwebtoken";
import authConfig from "../config/auth.config.js";
import db from "../models/index.js";

const User = db.user;

// Verifica el token JWT
const verifyToken = async (req, res, next) => {
  let token = req.headers["authorization"];

  if (!token) {
    return res.status(403).json({ message: "No se proporcionó token." });
  }

  // Soporta formato "Bearer <token>"
  if (token.startsWith("Bearer ")) {
    token = token.slice(7, token.length);
  }

  try {
    const decoded = jwt.verify(token, authConfig.secret);
    req.userId = decoded.id;

    const user = await User.findByPk(req.userId);
    if (!user) {
      return res.status(401).json({ message: "Usuario no encontrado." });
    }

    next();
  } catch (err) {
    return res.status(401).json({ message: "No autorizado: Token inválido." });
  }
};

// Verifica si el usuario es Admin
const isAdmin = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.userId);
    const roles = await user.getRoles();

    for (let role of roles) {
      if (role.name === "admin") {
        return next();
      }
    }

    return res.status(403).json({ message: "Requiere rol de Administrador." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Verifica si el usuario es Moderador
const isModerator = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.userId);
    const roles = await user.getRoles();

    for (let role of roles) {
      if (role.name === "moderator") {
        return next();
      }
    }

    return res.status(403).json({ message: "Requiere rol de Moderador." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Verifica si es Moderador o Admin
const isModeratorOrAdmin = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.userId);
    const roles = await user.getRoles();

    for (let role of roles) {
      if (role.name === "moderator" || role.name === "admin") {
        return next();
      }
    }

    return res.status(403).json({ message: "Requiere rol de Moderador o Administrador." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const authJwt = {
  verifyToken,
  isAdmin,
  isModerator,
  isModeratorOrAdmin
};

export default authJwt;
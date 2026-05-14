import db from "../models/index.js";

const ROLES = db.ROLES;
const User = db.user;

// Verifica si el username o email ya existen
const checkDuplicateUsernameOrEmail = async (req, res, next) => {
  try {
    // Verificar username
    const userByUsername = await User.findOne({
      where: { username: req.body.username }
    });

    if (userByUsername) {
      return res.status(400).json({
        message: "Error: El nombre de usuario ya está en uso."
      });
    }

    // Verificar email
    const userByEmail = await User.findOne({
      where: { email: req.body.email }
    });

    if (userByEmail) {
      return res.status(400).json({
        message: "Error: El email ya está en uso."
      });
    }

    next();
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Verifica si los roles enviados son válidos
const checkRolesExisted = (req, res, next) => {
  if (req.body.roles) {
    for (let role of req.body.roles) {
      if (!ROLES.includes(role)) {
        return res.status(400).json({
          message: `Error: El rol '${role}' no existe.`
        });
      }
    }
  }
  next();
};

const verifySignUp = {
  checkDuplicateUsernameOrEmail,
  checkRolesExisted
};

export default verifySignUp;
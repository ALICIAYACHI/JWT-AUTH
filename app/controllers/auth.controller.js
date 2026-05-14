import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "../models/index.js";
import authConfig from "../config/auth.config.js";

const User = db.user;
const Role = db.role;

// REGISTRO
export const signup = async (req, res) => {
  try {
    // Crear usuario con contraseña encriptada
    const user = await User.create({
      username: req.body.username,
      email: req.body.email,
      password: bcrypt.hashSync(req.body.password, 8)
    });

    // Asignar roles
    if (req.body.roles && req.body.roles.length > 0) {
      const roles = await Role.findAll({
        where: { name: req.body.roles }
      });
      await user.setRoles(roles);
    } else {
      // Rol por defecto: user (id=1)
      await user.setRoles([1]);
    }

    res.status(201).json({ message: "Usuario registrado exitosamente." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// INICIO DE SESIÓN
export const signin = async (req, res) => {
  try {
    const user = await User.findOne({
      where: { username: req.body.username }
    });

    if (!user) {
      return res.status(404).json({ message: "Usuario no encontrado." });
    }

    // Verificar contraseña
    const passwordIsValid = bcrypt.compareSync(req.body.password, user.password);

    if (!passwordIsValid) {
      return res.status(401).json({
        accessToken: null,
        message: "Contraseña incorrecta."
      });
    }

    // Generar token JWT
    const token = jwt.sign({ id: user.id }, authConfig.secret, {
      expiresIn: authConfig.jwtExpiration
    });

    // Obtener roles del usuario
    const roles = await user.getRoles();
    const authorities = roles.map(role => `ROLE_${role.name.toUpperCase()}`);

    res.status(200).json({
      id: user.id,
      username: user.username,
      email: user.email,
      roles: authorities,
      accessToken: token
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
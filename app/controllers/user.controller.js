// Contenido público - sin autenticación
export const allAccess = (req, res) => {
  res.status(200).json({ message: "Contenido Público - Acceso para todos." });
};

// Contenido para usuarios autenticados
export const userBoard = (req, res) => {
  res.status(200).json({ message: "Contenido de Usuario - Solo usuarios autenticados." });
};

// Contenido solo para administradores
export const adminBoard = (req, res) => {
  res.status(200).json({ message: "Contenido de Administrador - Solo admins." });
};

// Contenido solo para moderadores
export const moderatorBoard = (req, res) => {
  res.status(200).json({ message: "Contenido de Moderador - Solo moderadores." });
};
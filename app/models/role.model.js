export default (sequelize, Sequelize) => {
  const Role = sequelize.define("roles", {
    id: {
      type: Sequelize.DataTypes.INTEGER,
      primaryKey: true
    },
    name: {
      type: Sequelize.DataTypes.STRING
    }
  });

  return Role;
};
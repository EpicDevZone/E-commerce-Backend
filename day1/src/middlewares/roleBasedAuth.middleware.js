const roleBasedAuth = (role) => (req, res, next) => {
  const userRoles = req.user.roles;

  if (userRoles.includes(role)) return next();

  res.status(403).json({ message: "Forbidden" });
};

export default roleBasedAuth;

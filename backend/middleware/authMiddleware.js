const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      req.user = await User.findById(decoded.id).select('-password').populate('roles', 'name permissions');

      next();
    } catch (error) {
      console.error(error);
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};

const authorizeRoles = (requiredRolesOrPermissions) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Not authorized, user not found' });
    }

    // Extract all permissions from the user's roles
    const userPermissions = req.user.roles.reduce((acc, role) => {
      return acc.concat(role.permissions || []);
    }, []);

    // Extract all role names from the user's roles
    const userRoleNames = req.user.roles.map(role => role.name);

    const hasAccess = requiredRolesOrPermissions.some(requirement => {
      // Check if the requirement is a role name
      if (userRoleNames.includes(requirement)) {
        return true;
      }
      // Check if the requirement is a permission
      if (userPermissions.includes(requirement)) {
        return true;
      }
      return false;
    });

    if (hasAccess) {
      next();
    } else {
      res.status(403).json({ message: 'Not authorized to access this route' });
    }
  };
};

module.exports = { protect, authorizeRoles };

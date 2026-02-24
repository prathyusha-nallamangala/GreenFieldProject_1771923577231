const User = require('../models/User');
const Role = require('../models/Role');
const generateToken = require('../utils/generateToken');

// @desc    Register a new user
// @route   POST /api/users/register
// @access  Public
const registerUser = async (req, res) => {
  const { name, email, password, roles } = req.body;

  const userExists = await User.findOne({ email });

  if (userExists) {
    return res.status(400).json({ message: 'User already exists' });
  }

  // Default to a 'user' role if no roles are provided
  let userRoles = [];
  if (roles && roles.length > 0) {
    const existingRoles = await Role.find({ _id: { $in: roles } });
    if (existingRoles.length !== roles.length) {
      return res.status(400).json({ message: 'One or more roles do not exist' });
    }
    userRoles = existingRoles.map(role => role._id);
  } else {
    const defaultUserRole = await Role.findOne({ name: 'user' });
    if (defaultUserRole) {
      userRoles.push(defaultUserRole._id);
    } else {
      // Create a default 'user' role if it doesn't exist
      const newUserRole = await Role.create({ name: 'user', permissions: ['profile:read'] });
      userRoles.push(newUserRole._id);
    }
  }

  const user = await User.create({
    name,
    email,
    password,
    roles: userRoles,
  });

  if (user) {
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      roles: user.roles,
      token: generateToken(user._id),
    });
  } else {
    res.status(400).json({ message: 'Invalid user data' });
  }
};

// @desc    Authenticate user & get token
// @route   POST /api/users/login
// @access  Public
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).populate('roles', 'name permissions');

  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      roles: user.roles,
      token: generateToken(user._id),
    });
  } else {
    res.status(401).json({ message: 'Invalid email or password' });
  }
};

// @desc    Get all users
// @route   GET /api/users
// @access  Private/Admin
const getAllUsers = async (req, res) => {
  const users = await User.find({}).populate('roles', 'name permissions');
  res.json(users);
};

// @desc    Get user by ID
// @route   GET /api/users/:id
// @access  Private/Admin
const getUserById = async (req, res) => {
  const user = await User.findById(req.params.id).populate('roles', 'name permissions');

  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ message: 'User not found' });
  }
};

// @desc    Update user
// @route   PUT /api/users/:id
// @access  Private/Admin
const updateUser = async (req, res) => {
  const user = await User.findById(req.params.id);

  if (user) {
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    user.isActive = req.body.hasOwnProperty('isActive') ? req.body.isActive : user.isActive;

    // Handle password change if provided
    if (req.body.password) {
      user.password = req.body.password;
    }

    // Roles should be managed via a separate assignRoleToUser or a dedicated role update endpoint for an admin
    // For this basic update, we'll ignore roles in the main update, or implement a specific endpoint for it.

    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      isActive: updatedUser.isActive,
      roles: updatedUser.roles,
    });
  } else {
    res.status(404).json({ message: 'User not found' });
  }
};

// @desc    Delete user
// @route   DELETE /api/users/:id
// @access  Private/Admin
const deleteUser = async (req, res) => {
  const user = await User.findById(req.params.id);

  if (user) {
    await user.deleteOne();
    res.json({ message: 'User removed' });
  } else {
    res.status(404).json({ message: 'User not found' });
  }
};

// @desc    Assign roles to a user
// @route   PUT /api/users/:id/assign-role
// @access  Private/Admin
const assignRoleToUser = async (req, res) => {
  const { roles } = req.body;

  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  if (!roles || !Array.isArray(roles) || roles.length === 0) {
    return res.status(400).json({ message: 'Please provide an array of role IDs' });
  }

  const existingRoles = await Role.find({ _id: { $in: roles } });

  if (existingRoles.length !== roles.length) {
    return res.status(400).json({ message: 'One or more provided role IDs are invalid' });
  }

  user.roles = existingRoles.map(role => role._id);
  const updatedUser = await user.save();

  res.json({
    _id: updatedUser._id,
    name: updatedUser.name,
    email: updatedUser.email,
    roles: updatedUser.roles,
    message: 'User roles updated successfully'
  });
};

module.exports = {
  registerUser,
  loginUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  assignRoleToUser
};

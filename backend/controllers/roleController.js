const mongoose = require('mongoose');
const Role = require('../models/Role');

// Utility: validate ObjectId
const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

// Utility: sanitize string input
const sanitizeString = (value) => {
  if (typeof value !== 'string') return null;
  return value.trim();
};

// Utility: sanitize permissions array
const sanitizePermissions = (permissions) => {
  if (!Array.isArray(permissions)) return [];
  return permissions
    .filter(p => typeof p === 'string')
    .map(p => p.trim());
};

// @desc    Create a new role
const createRole = async (req, res) => {
  try {
    const name = sanitizeString(req.body.name);
    const permissions = sanitizePermissions(req.body.permissions);

    if (!name) {
      return res.status(400).json({ message: 'Invalid role name' });
    }

    const roleExists = await Role.findOne({ name: name });

    if (roleExists) {
      return res.status(400).json({ message: 'Role with this name already exists' });
    }

    const role = await Role.create({
      name,
      permissions,
    });

    res.status(201).json(role);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get all roles
const getRoles = async (req, res) => {
  try {
    const roles = await Role.find().lean();
    res.json(roles);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get role by ID
const getRoleById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid role ID' });
    }

    const role = await Role.findById(id).lean();

    if (!role) {
      return res.status(404).json({ message: 'Role not found' });
    }

    res.json(role);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update a role
const updateRole = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid role ID' });
    }

    const role = await Role.findById(id);

    if (!role) {
      return res.status(404).json({ message: 'Role not found' });
    }

    const name = sanitizeString(req.body.name);
    const permissions = sanitizePermissions(req.body.permissions);

    if (name) role.name = name;
    if (permissions.length > 0) role.permissions = permissions;

    const updatedRole = await role.save();
    res.json(updatedRole);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete a role
const deleteRole = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid role ID' });
    }

    const role = await Role.findById(id);

    if (!role) {
      return res.status(404).json({ message: 'Role not found' });
    }

    await role.deleteOne();
    res.json({ message: 'Role removed' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  createRole,
  getRoles,
  getRoleById,
  updateRole,
  deleteRole,
};
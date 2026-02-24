const express = require('express');
const {
  createRole,
  getRoles,
  getRoleById,
  updateRole,
  deleteRole,
} = require('../controllers/roleController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

// Admin-only routes for roles management
router.post('/', protect, authorizeRoles(['admin', 'roles:write']), createRole);
router.get('/', protect, authorizeRoles(['admin', 'roles:read']), getRoles);
router.get('/:id', protect, authorizeRoles(['admin', 'roles:read']), getRoleById);
router.put('/:id', protect, authorizeRoles(['admin', 'roles:write']), updateRole);
router.delete('/:id', protect, authorizeRoles(['admin', 'roles:delete']), deleteRole);

module.exports = router;

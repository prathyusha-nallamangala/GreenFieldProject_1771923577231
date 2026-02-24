const express = require('express');
const {
  registerUser,
  loginUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  assignRoleToUser
} = require('../controllers/userController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);

// Admin-only routes (requires 'admin' role, or 'users:write' permission for update/delete)
router.get('/', protect, authorizeRoles(['admin', 'users:read']), getAllUsers);
router.get('/:id', protect, authorizeRoles(['admin', 'users:read']), getUserById);
router.put('/:id', protect, authorizeRoles(['admin', 'users:write']), updateUser);
router.delete('/:id', protect, authorizeRoles(['admin', 'users:delete']), deleteUser);
router.put('/:id/assign-role', protect, authorizeRoles(['admin', 'users:assign_role']), assignRoleToUser);

module.exports = router;

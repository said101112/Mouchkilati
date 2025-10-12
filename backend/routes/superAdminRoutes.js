import express from 'express';
import {
  getAllAdmins,
  createAdmin,
  updateAdmin,
  deleteAdmin,
  getAllUsers,
  suspendUser,
  activateUser,
  getAllCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  getPlatformStatistics,
  generateReport
} from '../controllers/superAdminController.js';
import { authenticate, authorizeSuperAdmin } from '../middlewares/auth.js';
import { validateCreateAdmin, validateCreateCategory } from '../middlewares/validation.js';

const router = express.Router();

// Appliquer l'authentification et autorisation SuperAdmin à toutes les routes
/* router.use(authenticate, authorizeSuperAdmin); */

// ==================== ROUTES ADMINISTRATEURS ====================
router.get('/admins', getAllAdmins);
router.post('/admins', validateCreateAdmin, createAdmin);
router.put('/admins/:id', updateAdmin);
router.delete('/admins/:id', deleteAdmin);

// ==================== ROUTES UTILISATEURS ====================
router.get('/users', getAllUsers);
router.patch('/users/:id/suspend', suspendUser);
router.patch('/users/:id/activate', activateUser);

// ==================== ROUTES CATÉGORIES ====================
router.get('/categories', getAllCategories);
router.post('/categories', validateCreateCategory, createCategory);
router.put('/categories/:id', updateCategory);
router.delete('/categories/:id', deleteCategory);

// ==================== ROUTES STATISTIQUES ET RAPPORTS ====================
router.get('/statistics', getPlatformStatistics);
router.post('/reports/generate', generateReport);

export default router;
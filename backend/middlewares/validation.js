import { body, validationResult } from 'express-validator';

export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Données de validation invalides',
      errors: errors.array()
    });
  }
  next();
};

// Validation pour la création d'admin
export const validateCreateAdmin = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Email invalide'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Le mot de passe doit contenir au moins 6 caractères'),
  body('firstName')
    .notEmpty()
    .trim()
    .withMessage('Le prénom est requis'),
  body('lastName')
    .notEmpty()
    .trim()
    .withMessage('Le nom est requis'),
  body('commune')
    .notEmpty()
    .withMessage('La commune est requise'),
  body('region')
    .notEmpty()
    .withMessage('La région est requise'),
  handleValidationErrors
];

// Validation pour la création de catégorie
export const validateCreateCategory = [
  body('name')
    .notEmpty()
    .trim()
    .withMessage('Le nom de la catégorie est requis'),
  body('name_ar')
    .notEmpty()
    .trim()
    .withMessage('Le nom en arabe est requis'),
  body('subCategories')
    .isArray({ min: 1 })
    .withMessage('Au moins une sous-catégorie est requise'),
  handleValidationErrors
];
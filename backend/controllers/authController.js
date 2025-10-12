import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/index.js';
import { apiResponse } from '../utils/helpers.js';
import dotenv from 'dotenv';
dotenv.config();
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation basique
    if (!email || !password) {
      return res.status(400).json(apiResponse(
        false,
        'Email et mot de passe sont requis'
      ));
    }

    // Trouver l'utilisateur
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json(apiResponse(
        false,
        'Identifiants invalides'
      ));
    }

    // Vérifier le mot de passe
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json(apiResponse(
        false,
        'Identifiants invalides'
      ));
    }

    // Vérifier si le compte est actif
    if (!user.isActive) {
      return res.status(401).json(apiResponse(
        false,
        'Compte désactivé. Contactez l\'administrateur.'
      ));
    }

    // Générer le token JWT
    const token = jwt.sign(
      { 
        id: user._id, 
        email: user.email, 
        role: user.role 
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE }
    );

    // Mettre à jour la dernière connexion
    user.lastLogin = new Date();
    await user.save();

    // Retourner la réponse sans le mot de passe
    const userData = user.toObject();
    delete userData.password;

    res.json(apiResponse(
      true,
      'Connexion réussie',
      {
        user: userData,
        token,
        redirectTo: getRedirectPath(user.role)
      }
    ));

  } catch (error) {
    res.status(500).json(apiResponse(
      false,
      'Erreur lors de la connexion',
      null,
      error.message
    ));
  }
};



function getRedirectPath(role) {
  switch (role) {
    case 'superadmin':
      return '/super-admin/dashboard';
    case 'admin':
      return '/admin/dashboard';
    case 'user':
    default:
      return '/citoyen/dashboard';
  }
}
export const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(apiResponse(
      true,
      'Utilisateur récupéré avec succès',
      { user }
    ));
  } catch (error) {
    res.status(500).json(apiResponse(
      false,
      'Erreur lors de la récupération de l\'utilisateur',
      null,
      error.message
    ));
  }
};


export const register = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      cin,
      commune,
      region,
      password
    } = req.body;

    // Validation des champs obligatoires
    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json(apiResponse(
        false,
        'Les champs prénom, nom, email et mot de passe sont obligatoires'
      ));
    }

    // Validation de l'email
    const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json(apiResponse(
        false,
        'Format d\'email invalide'
      ));
    }

    // Vérifier si l'email existe déjà
    const existingUserByEmail = await User.findOne({ email: email.toLowerCase() });
    if (existingUserByEmail) {
      return res.status(409).json(apiResponse(
        false,
        'Un compte avec cet email existe déjà'
      ));
    }

    // Vérifier si le téléphone existe déjà (si fourni)
    if (phone) {
      const existingUserByPhone = await User.findOne({ phone });
      if (existingUserByPhone) {
        return res.status(409).json(apiResponse(
          false,
          'Un compte avec ce numéro de téléphone existe déjà'
        ));
      }
    }

    // Vérifier si le CIN existe déjà (si fourni)
    if (cin) {
      const existingUserByCIN = await User.findOne({ cin: cin.toUpperCase() });
      if (existingUserByCIN) {
        return res.status(409).json(apiResponse(
          false,
          'Un compte avec ce CIN existe déjà'
        ));
      }
    }

    // Valider la longueur du mot de passe
    if (password.length < 6) {
      return res.status(400).json(apiResponse(
        false,
        'Le mot de passe doit contenir au moins 6 caractères'
      ));
    }

    // Hacher le mot de passe
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Créer l'utilisateur
    const user = new User({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.toLowerCase().trim(),
      phone: phone ? phone.trim() : null,
      cin: cin ? cin.toUpperCase().trim() : null,
      commune: commune || null,
      region: region || null,
      password: hashedPassword,
      role: 'user',
      isActive: true,
      isVerified: false,
      stats: {
        totalReports: 0,
        resolvedReports: 0,
        rejectedReports: 0
      }
    });

    // Sauvegarder l'utilisateur
    await user.save();

  

    // Préparer les données de réponse sans le mot de passe
    const userResponse = user.toObject();
    delete userResponse.password;

    res.status(201).json(apiResponse(
      true,
      'Compte créé avec succès',
      {
        user: userResponse,
       
      }
    ));

  } catch (error) {
    console.error('Erreur lors de l\'inscription:', error);

    // Gestion des erreurs MongoDB
    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern)[0];
      const message = field === 'email' 
        ? 'Un compte avec cet email existe déjà'
        : field === 'phone' 
          ? 'Un compte avec ce numéro de téléphone existe déjà'
          : 'Une valeur en double a été détectée';
      
      return res.status(409).json(apiResponse(
        false,
        message
      ));
    }

    // Erreur de validation MongoDB
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json(apiResponse(
        false,
        'Données d\'inscription invalides',
        null,
        errors.join(', ')
      ));
    }

    res.status(500).json(apiResponse(
      false,
      'Erreur lors de la création du compte',
      null,
      error.message
    ));
  }
};
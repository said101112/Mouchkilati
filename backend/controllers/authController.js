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
        token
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
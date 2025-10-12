import bcrypt from 'bcryptjs';
import { 
  User, 
  Category, 
  AdminAssignment, 
  Report, 
  ModerationAction,
  Statistics 
} from '../models/index.js';
import { apiResponse, generateRandomPassword, paginate, buildUserFilter } from '../utils/helpers.js';

// ==================== GESTION DES ADMINISTRATEURS ====================

export const getAllAdmins = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, commune, region } = req.query;
    const { skip, limit: perPage } = paginate(parseInt(page), parseInt(limit));
    
    const filter = { role: 'admin' };
    if (search) {
      filter.$or = [
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }
    if (commune) filter.commune = commune;
    if (region) filter.region = region;

    const [admins, total] = await Promise.all([
      User.find(filter)
        .select('-password')
        .populate('stats')
        .skip(skip)
        .limit(perPage)
        .sort({ createdAt: -1 }),
      User.countDocuments(filter)
    ]);

    res.json(apiResponse(
      true,
      'Liste des administrateurs récupérée avec succès',
      {
        admins,
        pagination: {
          current: parseInt(page),
          total,
          pages: Math.ceil(total / perPage)
        }
      }
    ));
  } catch (error) {
    res.status(500).json(apiResponse(
      false,
      'Erreur lors de la récupération des administrateurs',
      null,
      error.message
    ));
  }
};

export const createAdmin = async (req, res) => {
  try {
    const { email, firstName, lastName, commune, region, assignedCategories, maxReports } = req.body;

    // Vérifier si l'email existe déjà
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json(apiResponse(
        false,
        'Un utilisateur avec cet email existe déjà'
      ));
    }

    // Générer un mot de passe aléatoire
    const tempPassword = generateRandomPassword();
    const hashedPassword = await bcrypt.hash(tempPassword, 12);

    // Créer l'utilisateur admin
    const admin = new User({
      email,
      password: hashedPassword,
      firstName,
      lastName,
      role: 'admin',
      commune,
      region,
      isVerified: true
    });

    await admin.save();

    // Créer l'assignation administrative
    const adminAssignment = new AdminAssignment({
      adminId: admin._id,
      commune,
      region,
      assignedCategories: assignedCategories || [],
      maxReports: maxReports || 100,
      createdBy: req.user._id
    });

    await adminAssignment.save();

    // TODO: Envoyer email avec mot de passe temporaire (à implémenter)
    console.log(`Mot de passe temporaire pour ${email}: ${tempPassword}`);

    const adminData = await User.findById(admin._id)
      .select('-password')
      .populate('stats');

    res.status(201).json(apiResponse(
      true,
      'Administrateur créé avec succès',
      { 
        admin: adminData,
        tempPassword // À retirer en production après l'envoi d'email
      }
    ));
  } catch (error) {
    res.status(500).json(apiResponse(
      false,
      'Erreur lors de la création de l\'administrateur',
      null,
      error.message
    ));
  }
};

export const updateAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const { commune, region, assignedCategories, maxReports, isActive } = req.body;

    const admin = await User.findById(id);
    if (!admin || admin.role !== 'admin') {
      return res.status(404).json(apiResponse(
        false,
        'Administrateur non trouvé'
      ));
    }

    // Mettre à jour l'assignation administrative
    const adminAssignment = await AdminAssignment.findOne({ adminId: id });
    if (adminAssignment) {
      if (commune) adminAssignment.commune = commune;
      if (region) adminAssignment.region = region;
      if (assignedCategories) adminAssignment.assignedCategories = assignedCategories;
      if (maxReports) adminAssignment.maxReports = maxReports;
      await adminAssignment.save();
    }

    // Mettre à jour les informations de base si fournies
    if (commune) admin.commune = commune;
    if (region) admin.region = region;
    if (isActive !== undefined) admin.isActive = isActive;
    
    await admin.save();

    const updatedAdmin = await User.findById(id)
      .select('-password')
      .populate('stats');

    res.json(apiResponse(
      true,
      'Administrateur mis à jour avec succès',
      { admin: updatedAdmin }
    ));
  } catch (error) {
    res.status(500).json(apiResponse(
      false,
      'Erreur lors de la mise à jour de l\'administrateur',
      null,
      error.message
    ));
  }
};

export const deleteAdmin = async (req, res) => {
  try {
    const { id } = req.params;

    const admin = await User.findById(id);
    if (!admin || admin.role !== 'admin') {
      return res.status(404).json(apiResponse(
        false,
        'Administrateur non trouvé'
      ));
    }

    // Vérifier si l'admin a des signalements en cours
    const activeReports = await Report.countDocuments({ 
      assignedTo: id, 
      status: { $in: ['pending', 'in_progress'] } 
    });

    if (activeReports > 0) {
      return res.status(400).json(apiResponse(
        false,
        `Impossible de supprimer l'administrateur. Il a ${activeReports} signalement(s) en cours.`
      ));
    }

    // Supprimer l'assignation administrative
    await AdminAssignment.findOneAndDelete({ adminId: id });

    // Désactiver l'utilisateur au lieu de le supprimer
    admin.isActive = false;
    await admin.save();

    res.json(apiResponse(
      true,
      'Administrateur désactivé avec succès'
    ));
  } catch (error) {
    res.status(500).json(apiResponse(
      false,
      'Erreur lors de la désactivation de l\'administrateur',
      null,
      error.message
    ));
  }
};

// ==================== GESTION DES UTILISATEURS ====================

export const getAllUsers = async (req, res) => {
  try {
    const { page = 1, limit = 10, ...query } = req.query;
    const { skip, limit: perPage } = paginate(parseInt(page), parseInt(limit));
    
    const filter = buildUserFilter(query);
    filter.role = 'user'; // Seulement les utilisateurs normaux

    const [users, total] = await Promise.all([
      User.find(filter)
        .select('-password')
        .populate('stats')
        .skip(skip)
        .limit(perPage)
        .sort({ createdAt: -1 }),
      User.countDocuments(filter)
    ]);

    res.json(apiResponse(
      true,
      'Liste des utilisateurs récupérée avec succès',
      {
        users,
        pagination: {
          current: parseInt(page),
          total,
          pages: Math.ceil(total / perPage)
        }
      }
    ));
  } catch (error) {
    res.status(500).json(apiResponse(
      false,
      'Erreur lors de la récupération des utilisateurs',
      null,
      error.message
    ));
  }
};

export const suspendUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { reason, duration } = req.body;

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json(apiResponse(
        false,
        'Utilisateur non trouvé'
      ));
    }

    // Désactiver l'utilisateur
    user.isActive = false;
    await user.save();

    // Enregistrer l'action de modération
    const moderationAction = new ModerationAction({
      userId: id,
      action: 'suspension',
      reason,
      duration: duration || 30, // 30 jours par défaut
      performedBy: req.user._id,
      details: {
        reportsCount: user.stats?.totalReports || 0,
        rejectedReports: user.stats?.rejectedReports || 0
      }
    });

    await moderationAction.save();

    res.json(apiResponse(
      true,
      'Utilisateur suspendu avec succès',
      { 
        user: await User.findById(id).select('-password'),
        moderationAction 
      }
    ));
  } catch (error) {
    res.status(500).json(apiResponse(
      false,
      'Erreur lors de la suspension de l\'utilisateur',
      null,
      error.message
    ));
  }
};

export const activateUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json(apiResponse(
        false,
        'Utilisateur non trouvé'
      ));
    }

    user.isActive = true;
    await user.save();

    // Enregistrer l'action de modération
    const moderationAction = new ModerationAction({
      userId: id,
      action: 'activation',
      reason: 'Compte réactivé par SuperAdmin',
      performedBy: req.user._id
    });

    await moderationAction.save();

    res.json(apiResponse(
      true,
      'Utilisateur activé avec succès',
      { user: await User.findById(id).select('-password') }
    ));
  } catch (error) {
    res.status(500).json(apiResponse(
      false,
      'Erreur lors de l\'activation de l\'utilisateur',
      null,
      error.message
    ));
  }
};

// ==================== GESTION DES CATÉGORIES ====================

export const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find()
      .populate('createdBy', 'firstName lastName email')
      .sort({ createdAt: -1 });

    res.json(apiResponse(
      true,
      'Liste des catégories récupérée avec succès',
      { categories }
    ));
  } catch (error) {
    res.status(500).json(apiResponse(
      false,
      'Erreur lors de la récupération des catégories',
      null,
      error.message
    ));
  }
};

export const createCategory = async (req, res) => {
  try {
    const { name, name_ar, description, icon, color, subCategories } = req.body;

    const category = new Category({
      name,
      name_ar,
      description,
      icon,
      color,
      subCategories,
      createdBy: req.user._id
    });

    await category.save();

    const populatedCategory = await Category.findById(category._id)
      .populate('createdBy', 'firstName lastName email');

    res.status(201).json(apiResponse(
      true,
      'Catégorie créée avec succès',
      { category: populatedCategory }
    ));
  } catch (error) {
    res.status(500).json(apiResponse(
      false,
      'Erreur lors de la création de la catégorie',
      null,
      error.message
    ));
  }
};

export const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const category = await Category.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    ).populate('createdBy', 'firstName lastName email');

    if (!category) {
      return res.status(404).json(apiResponse(
        false,
        'Catégorie non trouvée'
      ));
    }

    res.json(apiResponse(
      true,
      'Catégorie mise à jour avec succès',
      { category }
    ));
  } catch (error) {
    res.status(500).json(apiResponse(
      false,
      'Erreur lors de la mise à jour de la catégorie',
      null,
      error.message
    ));
  }
};

export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    // Vérifier si la catégorie est utilisée dans des signalements
    const reportsCount = await Report.countDocuments({ category: id });
    if (reportsCount > 0) {
      return res.status(400).json(apiResponse(
        false,
        `Impossible de supprimer la catégorie. Elle est utilisée dans ${reportsCount} signalement(s).`
      ));
    }

    const category = await Category.findByIdAndDelete(id);
    if (!category) {
      return res.status(404).json(apiResponse(
        false,
        'Catégorie non trouvée'
      ));
    }

    res.json(apiResponse(
      true,
      'Catégorie supprimée avec succès'
    ));
  } catch (error) {
    res.status(500).json(apiResponse(
      false,
      'Erreur lors de la suppression de la catégorie',
      null,
      error.message
    ));
  }
};

// ==================== STATISTIQUES ET RAPPORTS ====================

export const getPlatformStatistics = async (req, res) => {
  try {
    const [
      totalUsers,
      totalAdmins,
      totalReports,
      pendingReports,
      resolvedReports,
      categoriesStats,
      regionalStats
    ] = await Promise.all([
      User.countDocuments({ role: 'user' }),
      User.countDocuments({ role: 'admin', isActive: true }),
      Report.countDocuments(),
      Report.countDocuments({ status: 'pending' }),
      Report.countDocuments({ status: 'resolved' }),
      Report.aggregate([
        {
          $group: {
            _id: '$category',
            total: { $sum: 1 },
            resolved: { $sum: { $cond: [{ $eq: ['$status', 'resolved'] }, 1, 0] } }
          }
        },
        {
          $lookup: {
            from: 'categories',
            localField: '_id',
            foreignField: '_id',
            as: 'categoryInfo'
          }
        },
        {
          $unwind: '$categoryInfo'
        },
        {
          $project: {
            categoryName: '$categoryInfo.name',
            total: 1,
            resolved: 1,
            resolutionRate: { $divide: ['$resolved', '$total'] }
          }
        }
      ]),
      Report.aggregate([
        {
          $group: {
            _id: '$commune',
            total: { $sum: 1 },
            resolved: { $sum: { $cond: [{ $eq: ['$status', 'resolved'] }, 1, 0] } }
          }
        },
        {
          $project: {
            commune: '$_id',
            total: 1,
            resolved: 1,
            resolutionRate: { $divide: ['$resolved', '$total'] }
          }
        },
        { $sort: { total: -1 } },
        { $limit: 10 }
      ])
    ]);

    const statistics = {
      users: {
        total: totalUsers,
        admins: totalAdmins
      },
      reports: {
        total: totalReports,
        pending: pendingReports,
        resolved: resolvedReports,
        resolutionRate: totalReports > 0 ? (resolvedReports / totalReports) : 0
      },
      categories: categoriesStats,
      topCommunes: regionalStats
    };

    res.json(apiResponse(
      true,
      'Statistiques de la plateforme récupérées avec succès',
      { statistics }
    ));
  } catch (error) {
    res.status(500).json(apiResponse(
      false,
      'Erreur lors de la récupération des statistiques',
      null,
      error.message
    ));
  }
};

export const generateReport = async (req, res) => {
  try {
    const { startDate, endDate, reportType, commune } = req.body;

    // Implémentation basique - à étendre selon les besoins
    let reportData = {};
    
    if (reportType === 'reports') {
      const matchStage = {};
      if (startDate || endDate) {
        matchStage.createdAt = {};
        if (startDate) matchStage.createdAt.$gte = new Date(startDate);
        if (endDate) matchStage.createdAt.$lte = new Date(endDate);
      }
      if (commune) matchStage.commune = commune;

      reportData = await Report.aggregate([
        { $match: matchStage },
        {
          $group: {
            _id: '$status',
            count: { $sum: 1 }
          }
        }
      ]);
    }

    res.json(apiResponse(
      true,
      'Rapport généré avec succès',
      { 
        report: {
          type: reportType,
          period: { startDate, endDate },
          data: reportData,
          generatedAt: new Date(),
          generatedBy: req.user._id
        }
      }
    ));
  } catch (error) {
    res.status(500).json(apiResponse(
      false,
      'Erreur lors de la génération du rapport',
      null,
      error.message
    ));
  }
};
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { User, AdminAssignment, Category } from '../models/index.js';

dotenv.config();

const createSuperAdmin = async () => {
  try {
    // Connexion à la base de données
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connecté à la base de données');

    // Vérifier si le superAdmin existe déjà
    const existingSuperAdmin = await User.findOne({ email: 'superadmin@citoyen.ma' });
    if (existingSuperAdmin) {
      console.log('⚠️ SuperAdmin existe déjà');
      await mongoose.connection.close();
      return;
    }

    // Créer le superAdmin
    const hashedPassword = await bcrypt.hash('SuperAdmin123!', 12);
    
    const superAdmin = new User({
      email: 'superadmin@citoyen.ma',
      password: hashedPassword,
      firstName: 'Super',
      lastName: 'Admin',
      role: 'superadmin',
      commune: 'Toutes',
      region: 'Toutes',
      isVerified: true,
      isActive: true
    });

    await superAdmin.save();
    console.log('✅ SuperAdmin créé avec succès');
    console.log('📧 Email: superadmin@citoyen.ma');
    console.log('🔑 Mot de passe: SuperAdmin123!');

    // Créer des catégories par défaut si elles n'existent pas
    const defaultCategories = [
      {
        name: 'Voirie',
        name_ar: 'الطرق',
        description: 'Problèmes liés aux routes et trottoirs',
        icon: 'road',
        color: '#FF6B35',
        subCategories: [
          { name: 'Nid-de-poule', name_ar: 'حفرة في الطريق', severity: 'medium' },
          { name: 'Trottoir endommagé', name_ar: 'رصيف متضرر', severity: 'medium' },
          { name: 'Signalisation manquante', name_ar: 'إشارة مفقودة', severity: 'high' }
        ]
      },
      {
        name: 'Propreté',
        name_ar: 'النظافة',
        description: 'Problèmes de propreté et déchets',
        icon: 'trash',
        color: '#4ECDC4',
        subCategories: [
          { name: 'Déchets sauvages', name_ar: 'نفايات عشوائية', severity: 'medium' },
          { name: 'Poubelle pleine', name_ar: 'حاوية ممتلئة', severity: 'low' },
          { name: 'Nettoyage nécessaire', name_ar: 'تنظيف مطلوب', severity: 'medium' }
        ]
      },
      {
        name: 'Éclairage Public',
        name_ar: 'الإضاءة العمومية',
        description: 'Problèmes d\'éclairage public',
        icon: 'light',
        color: '#FFE66D',
        subCategories: [
          { name: 'Lampadaire défectueux', name_ar: 'عمود إنارة معطل', severity: 'high' },
          { name: 'Éclairage insuffisant', name_ar: 'إضاءة غير كافية', severity: 'medium' }
        ]
      },
      {
        name: 'Eau & Électricité',
        name_ar: 'الماء والكهرباء',
        description: 'Problèmes liés à l\'eau et l\'électricité',
        icon: 'utilities',
        color: '#1A535C',
        subCategories: [
          { name: 'Fuite d\'eau', name_ar: 'تسرب الماء', severity: 'high' },
          { name: 'Panne électrique', name_ar: 'عطل كهربائي', severity: 'high' },
          { name: 'Cable dangereux', name_ar: 'كابل خطر', severity: 'critical' }
        ]
      }
    ];

    for (const categoryData of defaultCategories) {
      const existingCategory = await Category.findOne({ name: categoryData.name });
      if (!existingCategory) {
        const category = new Category({
          ...categoryData,
          createdBy: superAdmin._id
        });
        await category.save();
        console.log(`✅ Catégorie créée: ${categoryData.name}`);
      }
    }

    console.log('\n🎉 Initialisation terminée avec succès!');
    console.log('Vous pouvez maintenant vous connecter avec:');
    console.log('📧 Email: superadmin@citoyen.ma');
    console.log('🔑 Mot de passe: SuperAdmin123!');

  } catch (error) {
    console.error('❌ Erreur lors de la création du SuperAdmin:', error);
  } finally {
    await mongoose.connection.close();
    console.log('📡 Déconnexion de la base de données');
  }
};

// Exécuter le script
createSuperAdmin();
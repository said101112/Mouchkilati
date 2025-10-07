import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { User} from './models/index.js'
import authRoutes from './routes/authRoutes.js';
// Configuration
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
import superAdminRoutes from './routes/superAdminRoutes.js';

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log("✅ MongoDB connecté"))
  .catch((err) => console.error("❌ Erreur de connexion MongoDB :", err));

  app.use('/api/auth', authRoutes);
  app.use('/api/super-admin', superAdminRoutes);
// Exemple de routes






// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur le port ${PORT}`);
  console.log(`📝 Environnement: ${process.env.NODE_ENV || 'development'}`);
});
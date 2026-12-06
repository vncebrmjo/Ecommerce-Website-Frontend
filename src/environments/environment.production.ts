import { Environment } from '../app/core/models/environment.model';

export const environment: Environment = {
  production: true,
  apiUrl: 'https://ecommerce-website-backend-production.onrender.com/api',
  apiTimeout: 30000,
  enableLogging: false,
  cloudinary: { cloudName: '', uploadPreset: '' },
};
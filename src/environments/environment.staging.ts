import { Environment } from "../app/core/models/environment.model";

export const environment: Environment = {
  production: true,
  apiUrl: '',
  apiTimeout: 30000,
  enableLogging: true,
  cloudinary: { cloudName: '', uploadPreset: '' },
};

import mongoose from 'mongoose';

export async function connectDB() {
  const uri = process.env.mongo_uri;

  if (!uri) {
    throw new Error('Variable mongo_uri no definida en .env');
  }

  await mongoose.connect(uri, {
    dbName: process.env.DB_NAME || 'incidencias_db',
    serverSelectionTimeoutMS: 8000,
  });

  console.log('MongoDB conectado');
}

import mongoose from 'mongoose';

export function healthCheck(req, res) {
  const dbEstado =
    mongoose.connection.readyState === 1 ? 'conectada' : 'desconectada';

  res.json({
    status: 'ok',
    baseDeDatos: dbEstado,
    timestamp: new Date().toISOString(),
  });
}

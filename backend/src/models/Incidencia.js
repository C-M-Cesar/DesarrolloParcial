import mongoose from 'mongoose';

const ubicacionSchema = new mongoose.Schema(
  {
    direccion: { type: String, required: true, trim: true },
    lat: { type: Number },
    lng: { type: Number },
  },
  { _id: false }
);

const adjuntoSchema = new mongoose.Schema(
  {
    tipo: { type: String, enum: ['imagen', 'video', 'audio'], required: true },
    nombre: { type: String, required: true },
    url: { type: String, required: true },
    mimeType: { type: String, required: true },
  },
  { _id: false }
);

const incidenciaSchema = new mongoose.Schema(
  {
    tipo: {
      type: String,
      required: true,
      enum: [
        'bache',
        'luminaria',
        'senalizacion',
        'emergencia_ciudadana',
        'emergencia',
        'otro',
      ],
    },
    descripcion: { type: String, required: true, trim: true },
    ubicacion: { type: ubicacionSchema, required: true },
    estado: {
      type: String,
      enum: ['no_solucionado', 'solucionado'],
      default: 'no_solucionado',
    },
    adjuntos: { type: [adjuntoSchema], default: [] },
    fechaReporte: { type: Date, default: Date.now },
  },
  {
    timestamps: { createdAt: 'creadoEn', updatedAt: 'actualizadoEn' },
    collection: 'incidencias',
  }
);

export default mongoose.model('Incidencia', incidenciaSchema);

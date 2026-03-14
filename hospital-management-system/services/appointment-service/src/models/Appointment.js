const mongoose = require('mongoose');
const appointmentSchema = new mongoose.Schema({
  patientId: { type: String, required: true },
  doctorId: { type: String, required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  status: { type: String, enum: ['scheduled', 'completed', 'cancelled'], default: 'scheduled' }
}, { timestamps: true });
appointmentSchema.index({ doctorId: 1, date: 1, time: 1 }, { unique: true });
module.exports = mongoose.model('Appointment', appointmentSchema);

const Appointment = require('../models/Appointment');
exports.create = async (req, res) => {
  try {
    const { patientId, doctorId, date, time, status } = req.body;
    if (!patientId || !doctorId || !date || !time) {
      return res.status(400).json({ error: 'patientId, doctorId, date and time required' });
    }
    const existing = await Appointment.findOne({ doctorId, date, time, status: 'scheduled' });
    if (existing) {
      return res.status(409).json({ error: 'Doctor is already booked for this date and time' });
    }
    const appointment = await Appointment.create({ patientId, doctorId, date, time, status: status || 'scheduled' });
    res.status(201).json(appointment);
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ error: 'Duplicate booking for same doctor and time slot' });
    res.status(500).json({ error: err.message });
  }
};
exports.getAll = async (req, res) => {
  try {
    const appointments = await Appointment.find();
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
exports.remove = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndDelete(req.params.id);
    if (!appointment) return res.status(404).json({ error: 'Appointment not found' });
    res.json({ message: 'Appointment deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

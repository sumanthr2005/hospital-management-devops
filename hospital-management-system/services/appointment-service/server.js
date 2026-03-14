require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./src/config/db');
const appointmentRoutes = require('./src/routes/appointmentRoutes');
const { register, httpRequestDuration, httpRequestTotal } = require('./src/config/metrics');
const app = express();
const PORT = process.env.PORT || 3004;
app.use(cors());
app.use(express.json());
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = (Date.now() - start) / 1000;
    httpRequestDuration.observe({ method: req.method, route: req.route?.path || req.path, status_code: res.statusCode }, duration);
    httpRequestTotal.inc({ method: req.method, route: req.route?.path || req.path, status_code: res.statusCode });
  });
  next();
});
app.use('/appointments', appointmentRoutes);
app.get('/health', (req, res) => res.json({ status: 'ok', service: 'appointment-service' }));
app.get('/metrics', async (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Appointment service on port ${PORT}`));
}).catch(err => console.error(err));

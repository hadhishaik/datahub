import express from 'express';
import { collectMonitoringData } from './collectors';
import { sendAlert } from './alerting';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON requests
app.use(express.json());

// Endpoint to collect monitoring data
app.post('/monitoring/data', async (req, res) => {
    try {
        const data = req.body;
        await collectMonitoringData(data);
        res.status(200).send('Monitoring data collected successfully');
    } catch (error) {
        res.status(500).send('Error collecting monitoring data');
    }
});

// Endpoint to trigger alerts
app.post('/monitoring/alert', async (req, res) => {
    try {
        const alertData = req.body;
        await sendAlert(alertData);
        res.status(200).send('Alert sent successfully');
    } catch (error) {
        res.status(500).send('Error sending alert');
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`Monitoring service running on port ${PORT}`);
});
import express from 'express';
import { StorageService } from './storage';
import { ProcessorService } from './processors';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

const storageService = new StorageService();
const processorService = new ProcessorService();

app.post('/files/upload', async (req, res) => {
    try {
        const file = req.body.file;
        const result = await storageService.uploadFile(file);
        res.status(201).json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/files/:id', async (req, res) => {
    try {
        const fileId = req.params.id;
        const file = await storageService.getFile(fileId);
        res.status(200).json(file);
    } catch (error) {
        res.status(404).json({ error: error.message });
    }
});

app.post('/files/process', async (req, res) => {
    try {
        const fileId = req.body.fileId;
        const result = await processorService.processFile(fileId);
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(port, () => {
    console.log(`File service running on http://localhost:${port}`);
});
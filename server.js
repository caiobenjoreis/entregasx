import 'dotenv/config';
import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
// FORÇANDO porta 8080 - Discloud exige esta porta para sites
const PORT = 8080;
const HOST = '0.0.0.0';

// Middleware para log de requisições
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

// Serve static files from the 'dist' directory
app.use(express.static(path.join(__dirname, 'dist')));

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Handle client-side routing by serving index.html for all other routes
// Using regex /.*/ to avoid internal path-to-regexp "Missing parameter name" error with '*' in newer Express versions
app.get(/.*/, (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, HOST, () => {
    console.log(`✅ Server is running on http://${HOST}:${PORT}`);
    console.log(`📁 Serving files from: ${path.join(__dirname, 'dist')}`);
    console.log(`🌍 Environment: ${process.env.NODE_ENV || 'production'}`);

    // Debug: List files in dist to confirm build success
    try {
        const distPath = path.join(__dirname, 'dist');
        if (fs.existsSync(distPath)) {
            console.log(`📂 Contents of dist:`, fs.readdirSync(distPath));
        } else {
            console.error(`❌ DIST FOLDER NOT FOUND at ${distPath}`);
        }
    } catch (err) {
        console.error('Error checking dist folder:', err);
    }
});

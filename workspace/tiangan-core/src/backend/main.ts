import express from 'express';
import cors from 'cors';
import * as fs from 'fs';
import * as path from 'path';

import stateRouter from './state-service';
import busRouter from './bus-service';
import agentsRouter from './agents-service';
import sseRouter from './sse-service';
import eventsRouter from './events-service';

// ---------------------------------------------------------------------------
// Sexagenary Fleet Mapping Engine (memory.md §16.8 / §16.6)
// ---------------------------------------------------------------------------
const SEXAGENARY_MAPPER_PATH = 'C:\\dbug\\workspace\\tiangan-core\\src\\sexagenary\\mapper.js';

interface SexagenaryProfile {
    year: number;
    cycleIndex: number;
    element: string;
    animal: string;
    alias: string;
    formal: string;
    inherentPolarity: 'yang' | 'yin';
    ports: { base_yang: number; base_yin: number };
    doctrine_note: string;
}

let getSexagenaryProfile: ((year: number) => SexagenaryProfile) | null = null;
try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    getSexagenaryProfile = require(SEXAGENARY_MAPPER_PATH).getSexagenaryProfile;
} catch (err) {
    console.warn(`[tiangan-core] sexagenary mapper unavailable: ${(err as Error).message}`);
}

// Ratified fleet port bands (memory.md §16.6.5)
const FLEET_BANDS = {
    base_yang: '5101-5160',
    base_yin: '5201-5260',
    element: '5301-5335',
    animal: '5341-5420',
    pair_yang: '5501-5800',
    pair_yin: '7001-7300',
    register: 'bugbase.db port_register (notes: sexagenary fleet)',
    index_csv: 'C:\\dbug\\dev\\x\\0\\sexagenary_clients.csv',
    status: 'materialized_build_only'
};

const app = express();
// Canonical port for tiangan-core is 2001
const PORT = process.env.PORT || 2001;

// Type augmentation for globalThis to prevent TS errors
declare global {
    var __AGENTS__: any[];
    var __EVENTS__: any[];
}

globalThis.__AGENTS__ = [];
globalThis.__EVENTS__ = [];

app.use(cors());
app.use(express.json());

app.use('/state', stateRouter);
app.use('/bus', busRouter);
app.use('/agents', agentsRouter);
app.use('/sse', sseRouter);
app.use('/events', eventsRouter);

// --- Sexagenary Fleet Mapping API ---
app.get('/api/sexagenary', (req, res) => {
    if (!getSexagenaryProfile) {
        return res.status(503).json({ status: 'error', message: 'sexagenary mapper not loaded' });
    }
    const year = parseInt(String(req.query.year), 10);
    if (isNaN(year)) {
        return res.status(400).json({ status: 'error', message: 'Invalid year parameter (expected ?year=YYYY)' });
    }
    try {
        const profile = getSexagenaryProfile(year);
        return res.json({ status: 'success', data: profile });
    } catch (err) {
        return res.status(500).json({ status: 'error', message: (err as Error).message });
    }
});

app.get('/api/sexagenary/bands', (_req, res) => {
    res.json({ status: 'success', data: FLEET_BANDS });
});

// ============================================================================
// ADCO PIPELINE API ENDPOINTS (Supports .adco, .adco8, and .adco10)
// ============================================================================
const ADCO_BASE_DIR = "C:\\dbug\\workspace\\sessions\\Client-Supe\\0\\analysis\\pipeline\\adco";

// GET /api/adco/list -> Returns a dictionary of dates and their ADCO files
app.get('/api/adco/list', (req: express.Request, res: express.Response) => {
    try {
        if (!fs.existsSync(ADCO_BASE_DIR)) {
            return res.status(404).json({ error: "ADCO pipeline directory not found" });
        }

        const dates = fs.readdirSync(ADCO_BASE_DIR).filter(item => {
            return fs.statSync(path.join(ADCO_BASE_DIR, item)).isDirectory();
        });

        const fileStructure: Record<string, string[]> = {};
        
        dates.forEach(dateDir => {
            const fullPath = path.join(ADCO_BASE_DIR, dateDir);
            // Filter for all supported ADCO protocol extensions
            const files = fs.readdirSync(fullPath).filter(f => 
                f.endsWith('.adco') || f.endsWith('.adco8') || f.endsWith('.adco10')
            );
            if (files.length > 0) {
                fileStructure[dateDir] = files;
            }
        });

        res.json(fileStructure);
    } catch (err: any) {
        console.error("Error scanning ADCO directory:", err);
        res.status(500).json({ error: err.message });
    }
});

// GET /api/adco/file?date=YYYY-MM-DD&file=filename.adco[8|10] -> Returns file metadata and base64 content
app.get('/api/adco/file', (req: express.Request, res: express.Response) => {
    const date = req.query.date as string;
    const file = req.query.file as string;
    
    if (!date || !file) {
        return res.status(400).json({ error: "Missing date or file parameter" });
    }
    
    const filePath = path.join(ADCO_BASE_DIR, date, file);
    
    if (!fs.existsSync(filePath)) {
        return res.status(404).json({ error: "File not found" });
    }
    
    try {
        const fileBuffer = fs.readFileSync(filePath);
        res.json({ 
            filename: file, 
            size: fileBuffer.length, 
            data: fileBuffer.toString('base64') 
        });
    } catch (err: any) {
        console.error("Error reading ADCO file:", err);
        res.status(500).json({ error: err.message });
    }
});

app.get('/', (req, res) => {
    res.json({
        service: 'tiangan-core',
        status: 'online',
        uptime: process.uptime(),
        agents: globalThis.__AGENTS__,
        events: globalThis.__EVENTS__.length,
        sexagenary: '/api/sexagenary?year=YYYY',
        adco: '/api/adco/list'
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Tiangan Core running on port ${PORT}`);
    console.log(`   - State:       http://127.0.0.1:${PORT}/state`);
    console.log(`   - Bus:         http://127.0.0.1:${PORT}/bus`);
    console.log(`   - SSE:         http://127.0.0.1:${PORT}/sse`);
    console.log(`   - Sexagenary:  http://127.0.0.1:${PORT}/api/sexagenary?year=1984`);
    console.log(`   - ADCO List:   http://127.0.0.1:${PORT}/api/adco/list`);
    console.log(`   - ADCO File:   http://127.0.0.1:${PORT}/api/adco/file?date=YYYY-MM-DD&file=name.adco`);
});
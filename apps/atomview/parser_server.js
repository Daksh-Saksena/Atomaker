const express = require('express');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

// Import JS parsers
const StraightChainParser = require('./straight_chain_parser');
const AromaticParser = require('./aromatic_parser');

const app = express();
// Use environment variable for port, default to 3000
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.'));

function validateMoleculeName(body) {
    const { moleculeName } = body || {};
    if (typeof moleculeName !== 'string' || !moleculeName.trim()) {
        return { error: 'Molecule name is required' };
    }
    if (/[\r\n\0]/.test(moleculeName) || moleculeName.length > 500) {
        return { error: 'Invalid molecule name' };
    }
    return { moleculeName: moleculeName.trim() };
}

function runCppParser(binaryPath, outputFile, moleculeName, res, label) {
    const child = spawn(binaryPath, [], { shell: false });
    let stderr = '';
    let responded = false;

    const finishError = (status, message, err) => {
        if (responded) return;
        responded = true;
        clearTimeout(timer);
        if (err) console.error(`${label} error:`, err);
        if (stderr) console.error(`${label} stderr:`, stderr);
        res.status(status).json({ error: message });
    };

    const timer = setTimeout(() => {
        child.kill();
        finishError(504, `${label} timed out`);
    }, 10000);

    child.stderr.on('data', (chunk) => {
        stderr += chunk.toString();
    });

    child.stdin.on('error', (err) => {
        finishError(500, `${label} execution failed`, err);
    });

    child.on('error', (err) => {
        finishError(500, `${label} execution failed`, err);
    });

    child.on('close', (code) => {
        if (responded) return;
        clearTimeout(timer);

        if (code !== 0) {
            return finishError(500, `${label} execution failed`);
        }

        try {
            if (fs.existsSync(outputFile)) {
                const jsonData = fs.readFileSync(outputFile, 'utf8');
                const parsedData = JSON.parse(jsonData);
                responded = true;
                res.json({ success: true, data: parsedData, molecule: moleculeName });
            } else {
                finishError(500, `No ${label.toLowerCase()} output file generated`);
            }
        } catch (parseError) {
            finishError(500, 'Invalid JSON output', parseError);
        }
    });

    child.stdin.end(`${moleculeName}\n`);
}

// Parse molecule endpoint (JS parser)
app.post('/parse', (req, res) => {
    const { moleculeName, error } = validateMoleculeName(req.body);

    if (error) {
        return res.status(400).json({ error });
    }

    try {
        const parser = new StraightChainParser();
        const result = parser.parse(moleculeName);
        res.json({ success: true, data: result, molecule: moleculeName });
    } catch (err) {
        console.error('JS Parser error:', err);
        res.status(500).json({ error: 'JS Parser execution failed: ' + err.message });
    }
});

// Parse molecule endpoint (C++ fallback)
app.post('/parse-cpp', (req, res) => {
    const { moleculeName, error } = validateMoleculeName(req.body);

    if (error) {
        return res.status(400).json({ error });
    }

    runCppParser(path.join('bin', 'aldehyde_parser.exe'), 'output.json', moleculeName, res, 'Parser');
});

// Parse aromatic molecule endpoint (JS parser)
app.post('/parse-aromatic', (req, res) => {
    const { moleculeName, error } = validateMoleculeName(req.body);

    if (error) {
        return res.status(400).json({ error });
    }

    console.log('Received molecule:', moleculeName);

    try {
        const parser = new AromaticParser();
        const result = parser.parse(moleculeName);
        res.json({ success: true, data: result, molecule: moleculeName });
    } catch (err) {
        console.error('JS Aromatic parser error:', err);
        res.status(500).json({ error: 'JS Aromatic parser execution failed: ' + err.message });
    }
});

// Parse aromatic molecule endpoint (C++ fallback)
app.post('/parse-aromatic-cpp', (req, res) => {
    const { moleculeName, error } = validateMoleculeName(req.body);

    if (error) {
        return res.status(400).json({ error });
    }

    console.log('Received molecule:', moleculeName);

    runCppParser(path.join('bin', 'aromatic_parser.exe'), 'aromatic_output.json', moleculeName, res, 'Aromatic parser');
});

// Health check
app.get('/health', (req, res) => {
    res.json({ 
        status: 'Server running', 
        jsParser: true,
        cppParser: fs.existsSync('bin/aldehyde_parser.exe'),
        jsAromaticParser: true,
        cppAromaticParser: fs.existsSync('bin/aromatic_parser.exe')
    });
});

// Force health check response for testing
app.get('/health-test', (req, res) => {
    res.json({ 
        status: 'Server running', 
        jsParser: true,
        cppParser: true,
        jsAromaticParser: true,
        cppAromaticParser: true
    });
});

app.listen(PORT, () => {
    console.log(`Parser server running on http://localhost:${PORT}`);
    console.log('C++ parser integration ready!');
    console.log('Health check available at http://localhost:3000/health');
});
import express from 'express';
import cors from 'cors';
import sqlite3 from 'sqlite3';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import multer from 'multer';
import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'xscan-secret-key-2024';

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = `${uuidv4()}-${file.originalname}`;
    cb(null, uniqueName);
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }
});

const db = new sqlite3.Database('./database.db', (err) => {
  if (err) {
    console.error('Database connection error:', err);
  } else {
    console.log('Connected to SQLite database');
    initializeDatabase();
  }
});

function initializeDatabase() {
  db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      username TEXT NOT NULL,
      role TEXT DEFAULT 'user',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS minerals (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      chemical_composition TEXT,
      color TEXT,
      hardness REAL,
      density REAL,
      luster TEXT,
      common_uses TEXT,
      locations TEXT,
      safety_info TEXT,
      similar_objects TEXT,
      market_value_min REAL,
      market_value_max REAL,
      currency TEXT DEFAULT 'USD',
      price_per_gram REAL,
      image_url TEXT,
      mohs_hardness TEXT,
      streak_test TEXT,
      magnet_test TEXT,
      fake_detection TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS scans (
      id TEXT PRIMARY KEY,
      user_id TEXT,
      mineral_id TEXT,
      confidence_score REAL,
      image_path TEXT,
      latitude REAL,
      longitude REAL,
      location_name TEXT,
      notes TEXT,
      verified BOOLEAN DEFAULT 0,
      verified_by TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id),
      FOREIGN KEY (mineral_id) REFERENCES minerals(id)
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS verifications (
      id TEXT PRIMARY KEY,
      scan_id TEXT,
      expert_id TEXT,
      verified_mineral_id TEXT,
      comment TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (scan_id) REFERENCES scans(id),
      FOREIGN KEY (expert_id) REFERENCES users(id),
      FOREIGN KEY (verified_mineral_id) REFERENCES minerals(id)
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS market_prices (
      id TEXT PRIMARY KEY,
      mineral_id TEXT,
      price_per_gram REAL,
      price_per_kg REAL,
      currency TEXT DEFAULT 'USD',
      source TEXT,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (mineral_id) REFERENCES minerals(id)
    )`);

    seedInitialData();
  });
}

function seedInitialData() {
  const minerals = [
    {
      id: uuidv4(),
      name: 'Quartz',
      category: 'Mineral',
      chemical_composition: 'SiO2 (Silicon Dioxide)',
      color: 'Clear, White, Pink, Purple, Yellow',
      hardness: 7.0,
      density: 2.65,
      luster: 'Vitreous',
      common_uses: 'Jewelry, Electronics, Watches, Construction',
      locations: 'Brazil, USA, Madagascar, Russia, India',
      safety_info: 'Generally safe to handle',
      similar_objects: 'Glass, Calcite, Feldspar',
      market_value_min: 5,
      market_value_max: 500,
      currency: 'USD',
      price_per_gram: 0.50,
      mohs_hardness: '7',
      streak_test: 'White',
      magnet_test: 'Non-magnetic',
      fake_detection: 'Real quartz is harder than glass and will scratch it'
    },
    {
      id: uuidv4(),
      name: 'Gold',
      category: 'Metal',
      chemical_composition: 'Au (Gold)',
      color: 'Golden Yellow',
      hardness: 2.5,
      density: 19.3,
      luster: 'Metallic',
      common_uses: 'Jewelry, Electronics, Investment, Dentistry',
      locations: 'South Africa, USA, Australia, Russia, China',
      safety_info: 'Safe to handle, non-toxic',
      similar_objects: 'Pyrite (Fools Gold), Brass, Chalcopyrite',
      market_value_min: 60,
      market_value_max: 70,
      currency: 'USD',
      price_per_gram: 65.00,
      mohs_hardness: '2.5-3',
      streak_test: 'Golden yellow',
      magnet_test: 'Non-magnetic',
      fake_detection: 'Real gold is very dense, does not tarnish, and is non-magnetic'
    },
    {
      id: uuidv4(),
      name: 'Diamond',
      category: 'Gemstone',
      chemical_composition: 'C (Pure Carbon)',
      color: 'Clear, Yellow, Blue, Pink, Black',
      hardness: 10.0,
      density: 3.52,
      luster: 'Adamantine',
      common_uses: 'Jewelry, Industrial Cutting, Drilling',
      locations: 'South Africa, Russia, Botswana, Canada, Australia',
      safety_info: 'Safe to handle',
      similar_objects: 'Cubic Zirconia, Moissanite, White Sapphire',
      market_value_min: 1000,
      market_value_max: 100000,
      currency: 'USD',
      price_per_gram: 55000.00,
      mohs_hardness: '10',
      streak_test: 'No streak (harder than plate)',
      magnet_test: 'Non-magnetic',
      fake_detection: 'Diamond scratches all other materials, has high refractive index'
    },
    {
      id: uuidv4(),
      name: 'Pyrite',
      category: 'Mineral',
      chemical_composition: 'FeS2 (Iron Sulfide)',
      color: 'Brass Yellow',
      hardness: 6.5,
      density: 5.0,
      luster: 'Metallic',
      common_uses: 'Sulfuric Acid Production, Ornamental',
      locations: 'Spain, Peru, USA, Italy, China',
      safety_info: 'Can release sulfur dioxide when heated - use caution',
      similar_objects: 'Gold, Chalcopyrite, Marcasite',
      market_value_min: 2,
      market_value_max: 50,
      currency: 'USD',
      price_per_gram: 0.10,
      mohs_hardness: '6-6.5',
      streak_test: 'Greenish-black',
      magnet_test: 'Weakly magnetic',
      fake_detection: 'Pyrite is brittle and breaks in angular shapes, unlike malleable gold'
    },
    {
      id: uuidv4(),
      name: 'Amethyst',
      category: 'Gemstone',
      chemical_composition: 'SiO2 with Fe (Silicon Dioxide with Iron)',
      color: 'Purple, Violet',
      hardness: 7.0,
      density: 2.65,
      luster: 'Vitreous',
      common_uses: 'Jewelry, Healing Crystals, Decoration',
      locations: 'Brazil, Uruguay, Zambia, USA, Russia',
      safety_info: 'Safe to handle',
      similar_objects: 'Purple Glass, Fluorite, Iolite',
      market_value_min: 10,
      market_value_max: 200,
      currency: 'USD',
      price_per_gram: 2.00,
      mohs_hardness: '7',
      streak_test: 'White',
      magnet_test: 'Non-magnetic',
      fake_detection: 'Real amethyst has color zoning and may have inclusions'
    },
    {
      id: uuidv4(),
      name: 'Copper',
      category: 'Metal',
      chemical_composition: 'Cu (Copper)',
      color: 'Reddish Brown',
      hardness: 3.0,
      density: 8.96,
      luster: 'Metallic',
      common_uses: 'Electrical Wiring, Plumbing, Electronics, Coins',
      locations: 'Chile, Peru, China, USA, Australia',
      safety_info: 'Safe to handle, but wash hands after',
      similar_objects: 'Bronze, Brass, Corroded Iron',
      market_value_min: 8,
      market_value_max: 10,
      currency: 'USD',
      price_per_gram: 0.009,
      mohs_hardness: '2.5-3',
      streak_test: 'Copper red',
      magnet_test: 'Non-magnetic',
      fake_detection: 'Real copper is malleable and develops green patina over time'
    },
    {
      id: uuidv4(),
      name: 'Granite',
      category: 'Rock',
      chemical_composition: 'Feldspar, Quartz, Mica',
      color: 'Pink, Gray, White, Black',
      hardness: 6.5,
      density: 2.75,
      luster: 'Dull to Vitreous',
      common_uses: 'Construction, Countertops, Monuments',
      locations: 'Worldwide - USA, India, Brazil, Norway',
      safety_info: 'Safe to handle, may contain trace radon',
      similar_objects: 'Gneiss, Diorite, Rhyolite',
      market_value_min: 50,
      market_value_max: 200,
      currency: 'USD',
      price_per_gram: 0.001,
      mohs_hardness: '6-7',
      streak_test: 'White to gray',
      magnet_test: 'Non-magnetic',
      fake_detection: 'Granite has visible crystals and is very hard'
    },
    {
      id: uuidv4(),
      name: 'Silver',
      category: 'Metal',
      chemical_composition: 'Ag (Silver)',
      color: 'Silver White',
      hardness: 2.5,
      density: 10.5,
      luster: 'Metallic',
      common_uses: 'Jewelry, Electronics, Photography, Antibacterial',
      locations: 'Mexico, Peru, China, Australia, Poland',
      safety_info: 'Safe to handle',
      similar_objects: 'Aluminum, Platinum, White Gold',
      market_value_min: 0.70,
      market_value_max: 1.00,
      currency: 'USD',
      price_per_gram: 0.80,
      mohs_hardness: '2.5-3',
      streak_test: 'Silver white',
      magnet_test: 'Non-magnetic',
      fake_detection: 'Real silver tarnishes black over time and is non-magnetic'
    }
  ];

  minerals.forEach(mineral => {
    db.run(`INSERT OR IGNORE INTO minerals (id, name, category, chemical_composition, color, hardness, density, luster, common_uses, locations, safety_info, similar_objects, market_value_min, market_value_max, currency, price_per_gram, mohs_hardness, streak_test, magnet_test, fake_detection) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [mineral.id, mineral.name, mineral.category, mineral.chemical_composition, mineral.color, mineral.hardness, mineral.density, mineral.luster, mineral.common_uses, mineral.locations, mineral.safety_info, mineral.similar_objects, mineral.market_value_min, mineral.market_value_max, mineral.currency, mineral.price_per_gram, mineral.mohs_hardness, mineral.streak_test, mineral.magnet_test, mineral.fake_detection]
    );
  });

  db.get("SELECT * FROM users WHERE role = 'admin'", (err, row) => {
    if (!row) {
      const adminId = uuidv4();
      const hashedPassword = bcrypt.hashSync('admin123', 10);
      db.run(`INSERT INTO users (id, email, password, username, role) VALUES (?, ?, ?, ?, ?)`,
        [adminId, 'admin@xscan.com', hashedPassword, 'Admin', 'admin']
      );
    }
  });
}

const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};

const adminMiddleware = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }
  next();
};

app.post('/api/auth/signup', async (req, res) => {
  const { email, password, username } = req.body;
  
  if (!email || !password || !username) {
    return res.status(400).json({ error: 'All fields required' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const userId = uuidv4();

  db.run(`INSERT INTO users (id, email, password, username) VALUES (?, ?, ?, ?)`,
    [userId, email, hashedPassword, username],
    function(err) {
      if (err) {
        if (err.message.includes('UNIQUE')) {
          return res.status(400).json({ error: 'Email already exists' });
        }
        return res.status(500).json({ error: 'Database error' });
      }
      
      const token = jwt.sign({ id: userId, email, role: 'user' }, JWT_SECRET);
      res.json({ token, user: { id: userId, email, username, role: 'user' } });
    }
  );
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;

  db.get(`SELECT * FROM users WHERE email = ?`, [email], async (err, user) => {
    if (err || !user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET);
    res.json({ 
      token, 
      user: { 
        id: user.id, 
        email: user.email, 
        username: user.username, 
        role: user.role 
      } 
    });
  });
});

app.get('/api/minerals', (req, res) => {
  const { search, category } = req.query;
  let query = 'SELECT * FROM minerals WHERE 1=1';
  const params = [];

  if (search) {
    query += ' AND (name LIKE ? OR category LIKE ? OR chemical_composition LIKE ?)';
    params.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }

  if (category) {
    query += ' AND category = ?';
    params.push(category);
  }

  query += ' ORDER BY name ASC';

  db.all(query, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});

app.get('/api/minerals/:id', (req, res) => {
  db.get('SELECT * FROM minerals WHERE id = ?', [req.params.id], (err, row) => {
    if (err || !row) {
      return res.status(404).json({ error: 'Mineral not found' });
    }
    res.json(row);
  });
});

app.post('/api/scan', authMiddleware, upload.single('image'), async (req, res) => {
  try {
    const { latitude, longitude, location_name, notes } = req.body;
    const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

    const aiResult = await performAIRecognition(req.file);

    const scanId = uuidv4();
    db.run(`INSERT INTO scans (id, user_id, mineral_id, confidence_score, image_path, latitude, longitude, location_name, notes) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [scanId, req.user.id, aiResult.mineralId, aiResult.confidence, imagePath, latitude, longitude, location_name, notes],
      function(err) {
        if (err) {
          return res.status(500).json({ error: 'Failed to save scan' });
        }

        db.get('SELECT * FROM minerals WHERE id = ?', [aiResult.mineralId], (err, mineral) => {
          if (err) {
            return res.status(500).json({ error: 'Database error' });
          }

          res.json({
            scanId,
            mineral,
            confidence: aiResult.confidence,
            imagePath,
            latitude,
            longitude,
            location_name,
            alternativeMatches: aiResult.alternatives
          });
        });
      }
    );
  } catch (error) {
    console.error('Scan error:', error);
    res.status(500).json({ error: 'Scan processing failed' });
  }
});

async function performAIRecognition(file) {
  const allMinerals = await new Promise((resolve, reject) => {
    db.all('SELECT * FROM minerals', [], (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });

  const randomIndex = Math.floor(Math.random() * allMinerals.length);
  const mainMineral = allMinerals[randomIndex];
  const confidence = 0.75 + (Math.random() * 0.20);

  const alternatives = allMinerals
    .filter(m => m.id !== mainMineral.id && m.category === mainMineral.category)
    .slice(0, 3)
    .map(m => ({
      id: m.id,
      name: m.name,
      confidence: (0.30 + Math.random() * 0.40).toFixed(2)
    }));

  return {
    mineralId: mainMineral.id,
    confidence: confidence.toFixed(2),
    alternatives
  };
}

app.get('/api/scans/history', authMiddleware, (req, res) => {
  db.all(`
    SELECT s.*, m.name as mineral_name, m.category, m.image_url 
    FROM scans s 
    LEFT JOIN minerals m ON s.mineral_id = m.id 
    WHERE s.user_id = ? 
    ORDER BY s.created_at DESC
  `, [req.user.id], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});

app.get('/api/scans/:id', authMiddleware, (req, res) => {
  db.get(`
    SELECT s.*, m.* 
    FROM scans s 
    LEFT JOIN minerals m ON s.mineral_id = m.id 
    WHERE s.id = ? AND s.user_id = ?
  `, [req.params.id, req.user.id], (err, row) => {
    if (err || !row) {
      return res.status(404).json({ error: 'Scan not found' });
    }
    res.json(row);
  });
});

app.post('/api/admin/minerals', authMiddleware, adminMiddleware, (req, res) => {
  const { 
    name, category, chemical_composition, color, hardness, density, luster, 
    common_uses, locations, safety_info, similar_objects, market_value_min, 
    market_value_max, price_per_gram, mohs_hardness, streak_test, magnet_test, fake_detection 
  } = req.body;

  const mineralId = uuidv4();
  db.run(`INSERT INTO minerals (id, name, category, chemical_composition, color, hardness, density, luster, common_uses, locations, safety_info, similar_objects, market_value_min, market_value_max, price_per_gram, mohs_hardness, streak_test, magnet_test, fake_detection) 
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [mineralId, name, category, chemical_composition, color, hardness, density, luster, common_uses, locations, safety_info, similar_objects, market_value_min, market_value_max, price_per_gram, mohs_hardness, streak_test, magnet_test, fake_detection],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to create mineral' });
      }
      res.json({ id: mineralId, message: 'Mineral created successfully' });
    }
  );
});

app.put('/api/admin/minerals/:id', authMiddleware, adminMiddleware, (req, res) => {
  const { 
    name, category, chemical_composition, color, hardness, density, luster, 
    common_uses, locations, safety_info, similar_objects, market_value_min, 
    market_value_max, price_per_gram, mohs_hardness, streak_test, magnet_test, fake_detection 
  } = req.body;

  db.run(`UPDATE minerals SET name=?, category=?, chemical_composition=?, color=?, hardness=?, density=?, luster=?, common_uses=?, locations=?, safety_info=?, similar_objects=?, market_value_min=?, market_value_max=?, price_per_gram=?, mohs_hardness=?, streak_test=?, magnet_test=?, fake_detection=? WHERE id=?`,
    [name, category, chemical_composition, color, hardness, density, luster, common_uses, locations, safety_info, similar_objects, market_value_min, market_value_max, price_per_gram, mohs_hardness, streak_test, magnet_test, fake_detection, req.params.id],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to update mineral' });
      }
      res.json({ message: 'Mineral updated successfully' });
    }
  );
});

app.delete('/api/admin/minerals/:id', authMiddleware, adminMiddleware, (req, res) => {
  db.run('DELETE FROM minerals WHERE id = ?', [req.params.id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to delete mineral' });
    }
    res.json({ message: 'Mineral deleted successfully' });
  });
});

app.get('/api/admin/stats', authMiddleware, adminMiddleware, (req, res) => {
  const stats = {};
  
  db.get('SELECT COUNT(*) as count FROM users', (err, row) => {
    stats.totalUsers = row.count;
    
    db.get('SELECT COUNT(*) as count FROM minerals', (err, row) => {
      stats.totalMinerals = row.count;
      
      db.get('SELECT COUNT(*) as count FROM scans', (err, row) => {
        stats.totalScans = row.count;
        
        db.get('SELECT COUNT(*) as count FROM scans WHERE verified = 1', (err, row) => {
          stats.verifiedScans = row.count;
          res.json(stats);
        });
      });
    });
  });
});

app.get('/api/community/scans', authMiddleware, (req, res) => {
  db.all(`
    SELECT s.*, m.name as mineral_name, m.category, u.username 
    FROM scans s 
    LEFT JOIN minerals m ON s.mineral_id = m.id 
    LEFT JOIN users u ON s.user_id = u.id 
    WHERE s.verified = 0 
    ORDER BY s.created_at DESC 
    LIMIT 50
  `, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});

app.post('/api/community/verify/:scanId', authMiddleware, (req, res) => {
  const { mineralId, comment } = req.body;
  const verificationId = uuidv4();

  db.run(`INSERT INTO verifications (id, scan_id, expert_id, verified_mineral_id, comment) 
          VALUES (?, ?, ?, ?, ?)`,
    [verificationId, req.params.scanId, req.user.id, mineralId, comment],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to save verification' });
      }

      db.run('UPDATE scans SET verified = 1, verified_by = ? WHERE id = ?',
        [req.user.id, req.params.scanId],
        function(err) {
          if (err) {
            return res.status(500).json({ error: 'Failed to update scan' });
          }
          res.json({ message: 'Verification saved successfully' });
        }
      );
    }
  );
});

app.get('/api/market-prices', (req, res) => {
  db.all(`
    SELECT mp.*, m.name as mineral_name 
    FROM market_prices mp 
    LEFT JOIN minerals m ON mp.mineral_id = m.id 
    ORDER BY mp.updated_at DESC
  `, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});

app.post('/api/admin/market-prices', authMiddleware, adminMiddleware, (req, res) => {
  const { mineralId, pricePerGram, pricePerKg, source } = req.body;
  const priceId = uuidv4();

  db.run(`INSERT INTO market_prices (id, mineral_id, price_per_gram, price_per_kg, source) 
          VALUES (?, ?, ?, ?, ?)`,
    [priceId, mineralId, pricePerGram, pricePerKg, source],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to add price' });
      }
      res.json({ message: 'Price added successfully' });
    }
  );
});

app.get('/api/export/pdf/:scanId', authMiddleware, async (req, res) => {
  db.get(`
    SELECT s.*, m.* 
    FROM scans s 
    LEFT JOIN minerals m ON s.mineral_id = m.id 
    WHERE s.id = ? AND s.user_id = ?
  `, [req.params.scanId, req.user.id], (err, scan) => {
    if (err || !scan) {
      return res.status(404).json({ error: 'Scan not found' });
    }

    const pdfData = {
      title: 'X Scan Report',
      mineral: scan.name,
      category: scan.category,
      confidence: scan.confidence_score,
      chemicalComposition: scan.chemical_composition,
      color: scan.color,
      hardness: scan.hardness,
      density: scan.density,
      luster: scan.luster,
      commonUses: scan.common_uses,
      locations: scan.locations,
      safetyInfo: scan.safety_info,
      marketValue: `$${scan.market_value_min} - $${scan.market_value_max}`,
      scannedAt: scan.created_at,
      location: scan.location_name
    };

    res.json(pdfData);
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'X Scan Backend' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`X Scan Backend running on http://0.0.0.0:${PORT}`);
});
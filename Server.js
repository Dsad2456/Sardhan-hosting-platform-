const express = require('express');
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const app = express();
const port = 3000;

// Set upload path
const upload = multer({ dest: 'uploads/' });

// Serve frontend
app.use(express.static('public'));

// Upload handler
app.post('/upload', upload.array('files'), (req, res) => {
  const folderName = Date.now().toString();
  const folderPath = path.join(__dirname, 'uploads', folderName);
  fs.mkdirSync(folderPath);
  
  req.files.forEach(file => {
    const ext = path.extname(file.originalname);
    fs.renameSync(file.path, path.join(folderPath, file.originalname));
  });

  res.send(`Uploaded! View your site at /site/${folderName}/index.html`);
});

// Serve uploaded sites
app.use('/site', express.static(path.join(__dirname, 'uploads')));

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

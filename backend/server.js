const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// API GET POST 
app.get('/api/posts', (req, res) => {
  res.json([
    { id: 1, titre: "Premier post", contenu: "détails premier post" },
    { id: 2, titre: "Deuxième post", contenu: "détails deuxième post" }
  ]);
});

// Catch-all route 
app.use((req, res) => {
  res.send("Backend running");
});


// lancer le serveur 
const PORT = 3000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});

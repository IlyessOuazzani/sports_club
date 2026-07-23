const express = require('express');
const router = express.Router();
const db = require('../config/db');
require('dotenv').config();


// Récupérer tous les sports (READ)
router.get('/api/sports', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Sport');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: 'Erreur de base de données.' });
  }
});

// Ajouter un sport favori à un utilisateur
router.post('/api/favorites', async (req, res) => {
  const { user_id, sport_id } = req.body;
  try {
    await pool.query(
      'INSERT INTO Favorites (user_id, sport_id) VALUES (?, ?)',
      [user_id, sport_id]
    );
    res.status(201).json({ message: 'Sport ajouté aux favoris avec succès.' });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      res.status(400).json({ error: 'Cet utilisateur a déjà ce sport en favori.' });
    } else {
      res.status(500).json({ error: 'Erreur de base de données.' });
    }
  }
});

// Récupérer les sports favoris d'un utilisateur spécifique
router.get('/api/users/:id/sports', async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT s.id, s.title
       FROM Sport s 
       JOIN Favorites f ON s.id = f.sport_id 
       WHERE f.user_id = ?`,
      [req.params.id]
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: 'Impossible de récupérer les favoris.' });
  }
});

// Supprimer un sport des favoris d'un utilisateur
router.delete('/api/users/:user_id/sports/:sport_id', async (req, res) => {
  try {
    const [result] = await pool.query(
      'DELETE FROM Favorites WHERE user_id = ? AND sport_id = ?',
      [req.params.user_id, req.params.sport_id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Favori non trouvé.' });
    }
    res.json({ message: 'Sport retiré des favoris.' });
  } catch (error) {
    res.status(500).json({ error: 'Impossible de retirer le favori.' });
  }
});

module.exports = router;
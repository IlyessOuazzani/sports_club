const express = require('express');
const router = express.Router();
const db = require('../config/db');
require('dotenv').config();


// Get all sports
router.get('/sports', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM Sports');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: 'Server error.' });
  }
});

// Get all favorites
router.get('/favorites', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM Favorites');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: 'Server error.' });
  }
});

// Add a favorite sport to a user
router.post('/favorites', async (req, res) => {
  const { user_id, sport_id } = req.body;
  try {
    await db.query(
      'INSERT INTO Favorites (user_id, sport_id) VALUES (?, ?)',
      [user_id, sport_id]
    );
    res.status(201).json({ message: 'Favorite sport added.' });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      res.status(400).json({ error: 'User has already this favorite.' });
    } else {
      res.status(500).json({ error: 'Server error.' });
    }
  }
});

// Get favorite sports from a user
router.get('/users/:user_id/sports', async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT s.id, s.title
        FROM Sports s 
        JOIN Favorites f ON s.id = f.sport_id 
        WHERE f.user_id = ?`,
      [req.params.user_id]
    );
    console.log(rows);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: 'Server error, looking for favorites sports.' });
  }
});

// Delete user favorite sport
router.delete('/users/:user_id/sports/:sport_id', async (req, res) => {
  try {
    const [result] = await db.query(
      'DELETE FROM Favorites WHERE user_id = ? AND sport_id = ?',
      [req.params.user_id, req.params.sport_id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Favorite not found.' });
    }
    res.json({ message: 'Sport removed from favorites.' });
  } catch (error) {
    res.status(500).json({ error: 'Server error, removing a favorite sport.' });
  }
});

module.exports = router;
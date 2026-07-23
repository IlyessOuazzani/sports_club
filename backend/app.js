const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const sportRoutes = require('./routes/sport');
const newsRoutes = require('./routes/news');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api', authRoutes);
app.use('/api', sportRoutes);
app.use('/api', newsRoutes);

app.get('/', (req, res) => {
    res.send('Auth and Sport API is running.');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
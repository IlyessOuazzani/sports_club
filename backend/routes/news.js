const express = require('express');
const router = express.Router();
const Parser = require('rss-parser');
const parser = new Parser();

const newsRss = 'https://www.espn.com/espn/rss/news';
const sourcesRss = {
    'Soccer': 'https://www.espn.com/espn/rss/soccer/news',
    'NFL': 'https://www.espn.com/espn/rss/nfl/news',
    'NBA': 'https://www.espn.com/espn/rss/nba/news',
    'MLB': 'https://www.espn.com/espn/rss/mlb/news',
    'NHL': 'https://www.espn.com/espn/rss/nhl/news',
    'Golf': 'https://www.espn.com/espn/rss/golf/news',
    'Poker': 'https://www.espn.com/espn/rss/poker/master',
    'RPM': 'https://www.espn.com/espn/rss/rpm/news',
    'Tennis': 'https://www.espn.com/espn/rss/tennis/news',
    'Boxing': 'https://www.espn.com/espn/rss/boxing/news',
    'Olympics': 'https://www.espn.com/espn/rss/oly/news',
    'Horse': 'https://www.espn.com/espn/rss/horse/news'
};

// READ general news
router.get('/news', async (req, res) => {
    try {
        const flux = await parser.parseURL(newsRss);

        const articles = flux.items.map(article => ({
            title: article.title,
            date: new Date(article.pubDate).toLocaleString('fr-FR'),
            link: article.link,
            sport: 'Sports', // Valeur par défaut pour les actualités générales
            excerpt: article.contentSnippet || article.content || null
        }));

        res.json({ source: flux.title, articles: articles });

    } catch (erreur) {
        console.error(`Erreur RSS :`, erreur.message);
        res.status(500).json({ error });
    }
});

// READ news by sport
router.get('/news/:sport', async (req, res) => {
    const requestedSport = req.params.sport.toLowerCase();
    
    const sportKey = Object.keys(sourcesRss).find(
        key => key.toLowerCase() === requestedSport
    );

    if (!sportKey) {
        return res.status(404).json({
            error: 'Sport non trouvé.',
            availableSports: Object.keys(sourcesRss)
        });
    }

    try {
        const flux = await parser.parseURL(sourcesRss[sportKey]);

        const articles = flux.items.map(article => ({
            title: article.title,
            date: new Date(article.pubDate).toLocaleString('fr-FR'),
            link: article.link,
            sport: sportKey,
            excerpt: article.contentSnippet || article.content || null
        }));

        res.json({ source: flux.title, articles: articles });

    } catch (erreur) {
        console.error(`Erreur RSS pour ${sportKey} :`, erreur.message);
        res.status(500).json({ error });
    }
});

module.exports = router;
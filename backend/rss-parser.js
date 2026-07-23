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

async function getNews() {
  try {
    const flux = await parser.parseURL(newsRss);
    
    console.log(`=== ${flux.title} ===`);
    
    const articlesRecents = flux.items.slice(0, 3);
    
    articlesRecents.forEach(article => {
      console.log(` Titre : ${article.title}`);
      console.log(` Date  : ${new Date(article.pubDate).toLocaleString('fr-FR')}`);
      console.log(` Lien  : ${article.link}`);
      console.log('-----------------------------------');
    });

  } catch (erreur) {
    console.error(`Erreur lors de la lecture du flux ${url} :`, erreur.message);
  }
}

async function getNewsFromSport(sport) {
  if (!(sport in sourcesRss)) {
    return null;
  }

  try {
    const flux = await parser.parseURL(sourcesRss[sport]);
    
    console.log(`=== ${flux.title} ===`);
    
    const articlesRecents = flux.items.slice(0, 3);
    
    articlesRecents.forEach(article => {
      console.log(` Titre : ${article.title}`);
      console.log(` Date  : ${new Date(article.pubDate).toLocaleString('fr-FR')}`);
      console.log(` Lien  : ${article.link}`);
      console.log('-----------------------------------');
    });

  } catch (erreur) {
    console.error(`Erreur lors de la lecture du flux ${url} :`, erreur.message);
  }
  
}

// Exécution de la fonction
getNewsFromSport('NFL');
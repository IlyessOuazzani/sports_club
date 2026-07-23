/**
 * Single entry point for all data.
 * While the API is not ready: MOCK is on (local data).
 * Once it ships, create frontend/.env with
 *   VITE_MOCK=false
 *   VITE_API_URL=http://localhost:3000/api
 * No view needs to change.
 */

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'
const MOCK = import.meta.env.VITE_MOCK !== 'false'

export const SPORTS = ['Football', 'Basketball', 'Tennis', 'Athletics', 'Cycling', 'Swimming']

/* ------------------------------------------------------------------ */
/* Mock data                                                           */
/* ------------------------------------------------------------------ */

const ARTICLES = [
  {
    id: 1,
    sport: 'Football',
    title: 'First team books its semi-final place',
    excerpt: 'Two late goals were enough. The night turned on three minutes of football.',
    body: "Behind until the 78th minute, the team turned the tie around in three minutes. The first goal came from a poorly cleared corner, the second from a counter-attack that started on the halfway line.\n\nThe opposing keeper, untouchable until then, was beaten by a deflected strike. The bench watched the closing minutes on its feet.\n\nThe semi-final will be played at home. Tickets open on Monday for club members, Wednesday for everyone else.",
    author: 'Club newsroom',
    date: '2026-07-22T19:40:00Z',
    readingTime: 3,
    image: null,
    tags: ['cup', 'first team', 'home'],
  },
  {
    id: 2,
    sport: 'Athletics',
    title: 'Club record falls over 800 m',
    excerpt: 'The previous mark had stood for eleven years. It went down by six tenths.',
    body: "The race was run at an even pace, passing 400 m in 54 seconds. The move came over the last 200 metres.\n\nThe clock stopped at 1:52.3, six tenths under the 2015 mark.\n\nThe time qualifies directly for September's regional championships.",
    author: 'Athletics section',
    date: '2026-07-21T08:15:00Z',
    readingTime: 2,
    image: null,
    tags: ['record', 'middle distance', 'qualifying'],
  },
  {
    id: 3,
    sport: 'Basketball',
    title: 'Three signings join the first team',
    excerpt: 'A point guard, a wing and a centre have signed for two seasons.',
    body: "Recruitment targeted bench depth, which fell short last season: over the final ten games the rotation had shrunk to seven players.\n\nAll three join the squad when pre-season starts on 10 August.\n\nOpen training sessions resume the following week, Tuesday and Thursday evenings.",
    author: 'Sporting department',
    date: '2026-07-20T16:00:00Z',
    readingTime: 2,
    image: null,
    tags: ['transfer', 'first team', 'pre-season'],
  },
  {
    id: 4,
    sport: 'Tennis',
    title: 'Club tournament opens for entries',
    excerpt: 'Four draws, from social to competitive. Entries close on 5 August.',
    body: "The tournament runs over two weekends. Social draws are best of three sets, competitive draws best of five.\n\nGroup matches start at 9 am on the Saturday, finals the following Sunday at 2 pm.\n\nEntry is handled from the member area, once your account is created.",
    author: 'Tennis section',
    date: '2026-07-19T10:30:00Z',
    readingTime: 1,
    image: null,
    tags: ['tournament', 'entry', 'social'],
  },
  {
    id: 5,
    sport: 'Cycling',
    title: 'Sunday long ride takes a new route',
    excerpt: 'Roadworks on the main road send the group through the valley until September.',
    body: "The new route covers 92 km with 1,100 m of climbing, against 84 km and 800 m before. The start stays at 8 am outside the clubhouse.\n\nBoth ability groups remain, regrouping at the feed stop at kilometre 50.\n\nThe return uses the same road: take care on the descent, the surface is new but greasy in the wet.",
    author: 'Cycling section',
    date: '2026-07-18T07:00:00Z',
    readingTime: 2,
    image: null,
    tags: ['ride', 'route', 'road'],
  },
  {
    id: 6,
    sport: 'Swimming',
    title: 'Pool closes for two weeks of maintenance',
    excerpt: 'Closed 3–17 August. Sessions move to the municipal pool.',
    body: "Water treatment and the poolside tiling are being redone. Licensed swimmers keep their slots, transferred to the municipal pool.\n\nClub access cards are accepted there on presentation of a licence.\n\nThe pool reopens on Monday 17 August with the usual timetable.",
    author: 'Club office',
    date: '2026-07-16T12:00:00Z',
    readingTime: 1,
    image: null,
    tags: ['pool', 'timetable', 'works'],
  },
  {
    id: 7,
    sport: 'Football',
    title: 'Youth academy is looking for coaches',
    excerpt: 'Six Saturday morning slots to cover, with training paid for by the club.',
    body: "No coaching experience is needed to start: the federation course is funded by the club and runs over two weekends in October.\n\nSlots run from 9 am to noon, by age group, from U7 to U13.\n\nApply at the club office or through the contact form.",
    author: 'Club newsroom',
    date: '2026-07-14T09:20:00Z',
    readingTime: 2,
    image: null,
    tags: ['volunteering', 'youth', 'training'],
  },
  {
    id: 8,
    sport: 'Basketball',
    title: 'U15s finish third at the regional tournament',
    excerpt: 'One semi-final defeat, then a comfortable win in the classification game.',
    body: "The squad played five games in two days. A wide rotation kept the legs fresh through the closing stages.\n\nThe semi-final was decided by three points, on a ball lost with five seconds left.\n\nThe season restarts with a training camp in late August.",
    author: 'Basketball section',
    date: '2026-07-12T18:45:00Z',
    readingTime: 2,
    image: null,
    tags: ['youth', 'tournament', 'standings'],
  },
  {
    id: 9,
    sport: 'Tennis',
    title: 'Two outdoor courts resurfaced before the new term',
    excerpt: 'New acrylic surface and LED floodlights on courts 3 and 4.',
    body: "Work starts on 24 July and runs for three weeks. Courts 1 and 2 stay open with unchanged hours.\n\nLED floodlights allow play until 10 pm from September.\n\nEvening slots will be bookable from the member area.",
    author: 'Tennis section',
    date: '2026-07-10T11:00:00Z',
    readingTime: 1,
    image: null,
    tags: ['works', 'courts', 'floodlights'],
  },
  {
    id: 10,
    sport: 'Athletics',
    title: 'Pre-season camp open to all licensed members',
    excerpt: 'Three days in late August: sprint work in the morning, endurance after lunch.',
    body: "The camp runs from 26 to 28 August at the club track. It is open from the under-18 category upwards.\n\nMornings cover technical work, afternoons aerobic volume.\n\nLunch is provided on site. Entries close on 20 August.",
    author: 'Athletics section',
    date: '2026-07-08T15:30:00Z',
    readingTime: 2,
    image: null,
    tags: ['camp', 'pre-season', 'entry'],
  },
]

const COMMENTS = {
  1: [
    {
      id: 101,
      author: 'Nadia B.',
      date: '2026-07-22T21:10:00Z',
      body: 'The noise in the stand over those last minutes was something else. Nobody saw it coming.',
    },
    {
      id: 102,
      author: 'Marc L.',
      date: '2026-07-23T07:02:00Z',
      body: 'Any word yet on the kick-off time for the semi-final?',
    },
  ],
  3: [
    {
      id: 103,
      author: 'Sofia K.',
      date: '2026-07-20T18:20:00Z',
      body: 'Good news for the bench, that was the weak spot all last season.',
    },
  ],
}

let nextCommentId = 200

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const wait = (ms = 300) => new Promise((r) => setTimeout(r, ms))

async function request(path, options = {}) {
  const token = localStorage.getItem('sc_token')
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
    ...options,
  })

  const data = await response.json().catch(() => null)
  if (!response.ok) {
    throw new Error(data?.message || 'The server did not respond correctly.')
  }
  return data
}

/* ------------------------------------------------------------------ */
/* News                                                                */
/* ------------------------------------------------------------------ */

export async function fetchSports() {
  if (MOCK) {
    await wait(100)
    return SPORTS
  }
  return request('/sports')
}

/**
 * @param {{ sports?: string[], keywords?: string, sort?: 'recent'|'oldest', limit?: number }} options
 */
export async function fetchArticles({ sports = [], keywords = '', sort = 'recent', limit } = {}) {
  if (MOCK) {
    await wait()
    const q = keywords.trim().toLowerCase()
    let result = ARTICLES.filter((a) => !sports.length || sports.includes(a.sport)).filter(
      (a) => !q || `${a.title} ${a.excerpt} ${a.tags.join(' ')}`.toLowerCase().includes(q),
    )
    result = result.sort((a, b) =>
      sort === 'oldest' ? new Date(a.date) - new Date(b.date) : new Date(b.date) - new Date(a.date),
    )
    return limit ? result.slice(0, limit) : result
  }

  const params = new URLSearchParams()
  sports.forEach((s) => params.append('sport', s))
  if (keywords) params.set('q', keywords)
  if (sort) params.set('sort', sort)
  if (limit) params.set('limit', limit)
  return request(`/articles?${params}`)
}

export async function fetchArticle(id) {
  if (MOCK) {
    await wait(200)
    const article = ARTICLES.find((a) => a.id === Number(id))
    if (!article) throw new Error('This article does not exist, or it has been taken down.')
    return article
  }
  return request(`/articles/${id}`)
}

export async function fetchArticlesByIds(ids = []) {
  if (!ids.length) return []
  if (MOCK) {
    await wait(200)
    return ARTICLES.filter((a) => ids.includes(a.id))
  }
  return request(`/articles?ids=${ids.join(',')}`)
}

/* ------------------------------------------------------------------ */
/* Comments                                                            */
/* ------------------------------------------------------------------ */

export async function fetchComments(articleId) {
  if (MOCK) {
    await wait(250)
    return [...(COMMENTS[Number(articleId)] || [])]
  }
  return request(`/articles/${articleId}/comments`)
}

export async function postComment(articleId, { author, body }) {
  if (MOCK) {
    await wait(400)
    const comment = { id: ++nextCommentId, author, body, date: new Date().toISOString() }
    const key = Number(articleId)
    COMMENTS[key] = [...(COMMENTS[key] || []), comment]
    return comment
  }
  return request(`/articles/${articleId}/comments`, {
    method: 'POST',
    body: JSON.stringify({ body }),
  })
}

/* ------------------------------------------------------------------ */
/* Accounts                                                            */
/* ------------------------------------------------------------------ */

export async function login({ email, password }) {
  if (MOCK) {
    await wait(450)
    if (!email.includes('@') || password.length < 6) {
      throw new Error('Those details did not match. Check your email and password.')
    }
    return {
      token: 'demo-token',
      user: {
        id: 1,
        firstName: email.split('@')[0],
        lastName: '',
        email,
        favoriteSports: ['Football', 'Basketball'],
        memberSince: '2024-09-01',
      },
    }
  }
  return request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) })
}

export async function register({ firstName, lastName, email, password, favoriteSports }) {
  if (MOCK) {
    await wait(550)
    return {
      token: 'demo-token',
      user: {
        id: 2,
        firstName,
        lastName,
        email,
        favoriteSports,
        memberSince: new Date().toISOString().slice(0, 10),
      },
    }
  }
  return request('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ firstName, lastName, email, password, favoriteSports }),
  })
}

export async function updateFavoriteSports(favoriteSports) {
  if (MOCK) {
    await wait(300)
    return { favoriteSports }
  }
  return request('/me/sports', { method: 'PUT', body: JSON.stringify({ favoriteSports }) })
}

export async function syncSavedArticles(ids) {
  if (MOCK) {
    await wait(200)
    return { ids }
  }
  return request('/me/saved', { method: 'PUT', body: JSON.stringify({ ids }) })
}
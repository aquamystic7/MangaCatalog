const grid = document.getElementById('manga-grid');
const searchBar = document.getElementById('search-bar');
let debounce;

const fetchManga = async (query = '') => {
    grid.innerHTML = '<li style="grid-column: 1/-1; text-align: center;">Loading...</li>';
    
    const gql = `
        query ($page: Int, $search: String) {
            Page(page: $page, perPage: 50) {
                media(type: MANGA, search: $search, sort: POPULARITY_DESC) {
                    title { english romaji }
                    coverImage { large }
                    genres
                }
            }
        }
    `;

    const pages = query ? [1] : [1, 2, 3, 4];

    try {
        const reqs = pages.map(p => fetch('https://graphql.anilist.co', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                query: gql, 
                variables: { page: p, search: query || null } 
            })
        }).then(r => r.json()));

        const res = await Promise.all(reqs);
        let rawData = [];

        res.forEach(r => {
            if (r.data?.Page?.media) {
                rawData = rawData.concat(r.data.Page.media);
            }
        });

        if (!rawData.length) {
            grid.innerHTML = '<li style="grid-column: 1/-1; text-align: center;">No results found.</li>';
            return;
        }

        const list = rawData.map((m, i) => ({
            id: i + 1,
            name: m.title.english || m.title.romaji,
            img: m.coverImage.large,
            tags: m.genres.slice(0, 2).join(', ') || 'Unknown'
        }));

        grid.innerHTML = list.map(m => `
            <li class="card">
                <img class="card-image" src="${m.img}" alt="${m.name}" loading="lazy">
                <h2 class="card-title">${m.id}. ${m.name}</h2>
                <p class="card-subtitle">Genres: ${m.tags}</p>
            </li>
        `).join('');

    } catch (e) {
        console.error(e);
        grid.innerHTML = '<li style="grid-column: 1/-1; text-align: center;">Failed to load data.</li>';
    }
};

searchBar.addEventListener('input', e => {
    clearTimeout(debounce);
    debounce = setTimeout(() => fetchManga(e.target.value.trim()), 500);
});

fetchManga();
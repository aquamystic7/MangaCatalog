const grid = document.getElementById('manga-grid');
const searchBar = document.getElementById('search-bar');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

let page = 1;
let query = '';
let debounce;

const fetchManga = async () => {
    grid.innerHTML = '<p>Loading...</p>';
        let url = `https://api.jikan.moe/v4/manga?page=${page}&limit=20`;
            
                if (query) {
                        url += `&q=${encodeURIComponent(query)}`;
                            }

                                try {
                                        const res = await fetch(url);
                                                
                                                        if (!res.ok) {
                                                                    throw new Error(`Status: ${res.status}`);
                                                                            }

                                                                                    const json = await res.json();
                                                                                            const data = json.data || [];
                                                                                                    const pagination = json.pagination || {};

                                                                                                            if (data.length === 0) {
                                                                                                                        grid.innerHTML = '<p>No results found :(</p>';
                                                                                                                                    return;
                                                                                                                                            }

                                                                                                                                                    grid.innerHTML = data.map(manga => {
                                                                                                                                                                const cover = manga.images?.jpg?.image_url || 'https://via.placeholder.com/180x250';
                                                                                                                                                                            return `
                                                                                                                                                                                            <div class="manga-card">
                                                                                                                                                                                                                <img src="${cover}" alt="${manga.title}">
                                                                                                                                                                                                                                    <h3>${manga.title}</h3>
                                                                                                                                                                                                                                                    </div>
                                                                                                                                                                                                                                                                `;
                                                                                                                                                                                                                                                                        }).join('');

                                                                                                                                                                                                                                                                                prevBtn.disabled = page === 1;
                                                                                                                                                                                                                                                                                        nextBtn.disabled = !pagination.has_next_page;
                                                                                                                                                                                                                                                                                                
                                                                                                                                                                                                                                                                                                    } catch (err) {
                                                                                                                                                                                                                                                                                                            console.error(err);
                                                                                                                                                                                                                                                                                                                    grid.innerHTML = `<p style="color: red;">Error: ${err.message}</p>`;
                                                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                                                        };

                                                                                                                                                                                                                                                                                                                        searchBar.addEventListener('input', (e) => {
                                                                                                                                                                                                                                                                                                                            clearTimeout(debounce);
                                                                                                                                                                                                                                                                                                                                debounce = setTimeout(() => {
                                                                                                                                                                                                                                                                                                                                        query = e.target.value.trim();
                                                                                                                                                                                                                                                                                                                                                page = 1;
                                                                                                                                                                                                                                                                                                                                                        fetchManga();
                                                                                                                                                                                                                                                                                                                                                            }, 500);
                                                                                                                                                                                                                                                                                                                                                            });

                                                                                                                                                                                                                                                                                                                                                            nextBtn.addEventListener('click', () => {
                                                                                                                                                                                                                                                                                                                                                                page++;
                                                                                                                                                                                                                                                                                                                                                                    fetchManga();
                                                                                                                                                                                                                                                                                                                                                                        window.scrollTo(0, 0);
                                                                                                                                                                                                                                                                                                                                                                        });

                                                                                                                                                                                                                                                                                                                                                                        prevBtn.addEventListener('click', () => {
                                                                                                                                                                                                                                                                                                                                                                            if (page > 1) {
                                                                                                                                                                                                                                                                                                                                                                                    page--;
                                                                                                                                                                                                                                                                                                                                                                                            fetchManga();
                                                                                                                                                                                                                                                                                                                                                                                                    window.scrollTo(0, 0);
                                                                                                                                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                                                                                                                                        });

                                                                                                                                                                                                                                                                                                                                                                                                        fetchManga();

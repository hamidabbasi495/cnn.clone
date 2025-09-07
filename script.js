// script.js
const newsData = {
  featured: [
    { id:1, title:'Breaking: New Tech Launch', excerpt:'A new device announced...', content:'Full article: details about the device...', category:'technology' },
    { id:2, title:'Sports: Big Match Tonight', excerpt:'Teams prepare for the final...', content:'Match details, lineups and preview...', category:'sports' }
  ],
  categories: {
    world: [
      { id:3, title:'World Politics Update', excerpt:'Short description...', content:'Full content of world news...', category:'world' }
    ],
    sports: [
      { id:4, title:'Football League Results', excerpt:'Short description...', content:'Full content of sports news...', category:'sports' }
    ],
    technology: [
      { id:5, title:'AI Breakthrough', excerpt:'Short description...', content:'Full content of tech news...', category:'technology' }
    ],
    entertainment: [
      { id:6, title:'New Movie Released', excerpt:'Short description...', content:'Full content of entertainment news...', category:'entertainment' }
    ]
  }
};

function getAllArticles(){
  return newsData.featured.concat(Object.values(newsData.categories).flat());
}

function renderFeatured(){
  const el = document.getElementById('featured-news');
  if(!el) return;
  newsData.featured.forEach(a=>{
    const div = document.createElement('div');
    div.className = 'featured-card';
    div.innerHTML = `<h3><a href="article.html?id=${a.id}">${a.title}</a></h3><p>${a.excerpt}</p>`;
    el.appendChild(div);
  });
}

function renderCategory(){
  const el = document.getElementById('category-news');
  const titleEl = document.getElementById('category-title');
  if(!el) return;
  const params = new URLSearchParams(window.location.search);
  const cat = (params.get('cat') || 'world').toLowerCase();
  titleEl.textContent = cat.charAt(0).toUpperCase() + cat.slice(1) + ' News';
  const articles = newsData.categories[cat] || [];
  if(!articles.length){
    el.innerHTML = '<p>No articles found for this category.</p>';
    return;
  }
  articles.forEach(a=>{
    const d = document.createElement('div');
    d.className = 'article-card';
    d.innerHTML = `<h3><a href="article.html?id=${a.id}">${a.title}</a></h3><p>${a.excerpt}</p>`;
    el.appendChild(d);
  });
}

function renderArticle(){
  const el = document.getElementById('article-content');
  if(!el) return;
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'));
  if(!id){ el.innerHTML = '<p>Article ID missing.</p>'; return; }
  const article = getAllArticles().find(x=>x.id===id);
  if(!article){ el.innerHTML = '<p>Article not found.</p>'; return; }
  el.innerHTML = `<h1>${article.title}</h1><p class="meta">Category: ${article.category}</p><p>${article.content}</p>`;
  // Related (same category)
  const related = getAllArticles().filter(x=>x.category===article.category && x.id!==article.id).slice(0,3);
  if(related.length){
    el.innerHTML += '<h3>Related</h3><ul>' + related.map(r=>`<li><a href="article.html?id=${r.id}">${r.title}</a></li>`).join('') + '</ul>';
  }
}

document.addEventListener('DOMContentLoaded', ()=>{
  renderFeatured();
  renderCategory();
  renderArticle();
});

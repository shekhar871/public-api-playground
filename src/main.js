import './style.css'

// API URLs
const API_URLS = {
  dog: 'https://dog.ceo/api/breeds/image/random',
  joke: 'https://official-joke-api.appspot.com/random_joke',
  user: 'https://randomuser.me/api/',
  json: 'https://jsonplaceholder.typicode.com/posts?_limit=3'
};

// DOM Elements
const elements = {
  dogDisplay: document.getElementById('dog-display'),
  jokeDisplay: document.getElementById('joke-display'),
  userDisplay: document.getElementById('user-display'),
  jsonDisplay: document.getElementById('json-display'),
  btnGetDog: document.getElementById('btn-get-dog'),
  btnCopyDog: document.getElementById('btn-copy-dog'),
  btnGetJoke: document.getElementById('btn-get-joke'),
  btnGetUser: document.getElementById('btn-get-user'),
  btnGetJson: document.getElementById('btn-get-json'),
  navItems: document.querySelectorAll('.nav-item'),
  cards: document.querySelectorAll('.card')
};

// Helper: Show Loading
const showLoading = (container) => {
  container.innerHTML = '<div class="loading-spinner"></div>';
  container.classList.remove('loaded');
};

// Helper: Show Error
const showError = (container, message) => {
  container.innerHTML = `<div class="error-message">Oops! ${message}</div>`;
  container.classList.remove('loaded');
};

// --- Dog API Logic ---
const fetchDog = async () => {
  showLoading(elements.dogDisplay);
  try {
    const response = await fetch(API_URLS.dog);
    if (!response.ok) throw new Error('Failed to fetch dog');
    const data = await response.json();
    
    // Extract breed from URL (e.g., https://images.dog.ceo/breeds/hound-english/n02089973_1132.jpg)
    const breedMatch = data.message.match(/breeds\/([^/]+)/);
    const breed = breedMatch ? breedMatch[1].replace('-', ' ') : 'Unknown Breed';

    elements.dogDisplay.innerHTML = `
      <img src="${data.message}" class="dog-img" alt="Dog">
      <span class="breed-tag">${breed}</span>
    `;
    elements.dogDisplay.classList.add('loaded');
    elements.btnCopyDog.classList.remove('hidden');
    elements.btnCopyDog.onclick = () => {
      navigator.clipboard.writeText(data.message);
      const originalText = elements.btnCopyDog.innerHTML;
      elements.btnCopyDog.innerHTML = 'Copied!';
      setTimeout(() => elements.btnCopyDog.innerHTML = originalText, 2000);
    };
  } catch (err) {
    showError(elements.dogDisplay, err.message);
  }
};

// --- Joke API Logic ---
const fetchJoke = async () => {
  showLoading(elements.jokeDisplay);
  try {
    const response = await fetch(API_URLS.joke);
    if (!response.ok) throw new Error('Failed to fetch joke');
    const data = await response.json();

    elements.jokeDisplay.innerHTML = `
      <div class="joke-setup">"${data.setup}"</div>
      <div class="joke-punchline">${data.punchline}</div>
    `;
    elements.jokeDisplay.classList.add('loaded');
    elements.btnGetJoke.innerHTML = '<i data-lucide="refresh-cw"></i> Next Joke';
    lucide.createIcons();
  } catch (err) {
    showError(elements.jokeDisplay, err.message);
  }
};

// --- User API Logic ---
const fetchUser = async () => {
  showLoading(elements.userDisplay);
  try {
    const response = await fetch(API_URLS.user);
    if (!response.ok) throw new Error('Failed to fetch user');
    const data = await response.json();
    const user = data.results[0];

    elements.userDisplay.innerHTML = `
      <div class="user-profile">
        <img src="${user.picture.large}" class="user-avatar" alt="User">
        <div class="user-info">
          <h3>${user.name.first} ${user.name.last}</h3>
          <p><i data-lucide="mail" style="width:12px"></i> ${user.email}</p>
          <p><i data-lucide="map-pin" style="width:12px"></i> ${user.location.country}</p>
          <p style="margin-top: 8px; font-size: 0.75rem;">Age: ${user.dob.age} | Phone: ${user.phone}</p>
        </div>
      </div>
    `;
    elements.userDisplay.classList.add('loaded');
    lucide.createIcons();
  } catch (err) {
    showError(elements.userDisplay, err.message);
  }
};

// --- JSONPlaceholder Logic ---
const fetchJson = async () => {
  const resource = document.getElementById('json-resource').value;
  const baseUrl = 'https://jsonplaceholder.typicode.com';
  const url = `${baseUrl}/${resource}?_limit=5`;

  showLoading(elements.jsonDisplay);
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Failed to fetch ${resource}`);
    const data = await response.json();

    let listHtml = '<div class="json-list">';
    data.forEach(item => {
      const title = item.title || item.name || 'No Title';
      const body = item.body || item.email || item.url || '';
      
      listHtml += `
        <div class="json-item">
          <strong>${title.substring(0, 30)}${title.length > 30 ? '...' : ''}</strong>
          <p style="color: #64748b; font-size: 0.75rem;">${body.substring(0, 100)}${body.length > 100 ? '...' : ''}</p>
          ${resource === 'photos' ? `<img src="${item.thumbnailUrl}" style="width:50px; border-radius:4px; margin-top:4px;">` : ''}
        </div>
      `;
    });
    listHtml += '</div>';

    elements.jsonDisplay.innerHTML = listHtml;
    elements.jsonDisplay.classList.add('loaded');
  } catch (err) {
    showError(elements.jsonDisplay, err.message);
  }
};

// --- Navigation Logic ---
const initNavigation = () => {
  elements.navItems.forEach(item => {
    item.addEventListener('click', () => {
      const tab = item.getAttribute('data-tab');
      
      // Update UI
      elements.navItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');

      // Filter cards
      elements.cards.forEach(card => {
        if (tab === 'all') {
          card.classList.remove('hidden');
        } else {
          card.classList.toggle('hidden', !card.id.includes(tab));
        }
      });
    });
  });
};

// Event Listeners
elements.btnGetDog.addEventListener('click', fetchDog);
elements.btnGetJoke.addEventListener('click', fetchJoke);
elements.btnGetUser.addEventListener('click', fetchUser);
elements.btnGetJson.addEventListener('click', fetchJson);

// Boot
initNavigation();
console.log('API Playground Initialized');

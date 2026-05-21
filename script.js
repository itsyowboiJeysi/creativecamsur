/* ==========================================================================
   GLOBAL UTILITIES & CUSTOM CURSOR
   ========================================================================== */
const cursor = document.querySelector('.cursor-glow');
if (cursor) {
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
    
    document.querySelectorAll('a, button, .art-card, .grid-item, span, input').forEach(el => {
        el.addEventListener('mouseenter', () => { cursor.style.transform = 'translate(-50%, -50%) scale(1.8)'; });
        el.addEventListener('mouseleave', () => { cursor.style.transform = 'translate(-50%, -50%) scale(1)'; });
    });
}

/* ==========================================================================
   AUTHENTICATION & FORMS (LocalStorage Database)
   ========================================================================== */
if (!localStorage.getItem('bicol_users')) {
    localStorage.setItem('bicol_users', JSON.stringify([]));
}
let currentUser = JSON.parse(localStorage.getItem('bicol_session')) || null;

const authNav = document.getElementById('nav-auth-container');
if (authNav) {
    if (currentUser) {
        authNav.innerHTML = `<span style="color:var(--gold-accent); margin-right:15px; font-style:italic;">Welcome, ${currentUser.name}</span> <button class="auth-btn" onclick="logout()">Logout</button>`;
    } else {
        authNav.innerHTML = `<a href="login.html" class="auth-btn">Museum Pass</a>`;
    }
}

function logout() {
    localStorage.removeItem('bicol_session');
    location.reload();
}

// Newsletter form is handled below with nominate form

// Login/Signup Page Logic
function toggleAuth(type) {
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    if (!loginForm || !signupForm) return;
    const lMsg = document.getElementById('login-msg');
    const sMsg = document.getElementById('signup-msg');
    if (lMsg) lMsg.textContent = '';
    if (sMsg) sMsg.textContent = '';

    if (type === 'signup') {
        loginForm.classList.remove('active-form');
        loginForm.classList.add('hidden-form');
        signupForm.classList.remove('hidden-form');
        signupForm.classList.add('active-form');
    } else {
        signupForm.classList.remove('active-form');
        signupForm.classList.add('hidden-form');
        loginForm.classList.remove('hidden-form');
        loginForm.classList.add('active-form');
    }
}

if (document.body.classList.contains('auth-page')) {
    document.getElementById('signup-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('sign-name').value.trim();
        const email = document.getElementById('sign-email').value.trim();
        const pass = document.getElementById('sign-pass').value;
        const msgBox = document.getElementById('signup-msg');

        let users = JSON.parse(localStorage.getItem('bicol_users'));
        if (users.find(u => u.email === email)) {
            msgBox.className = 'form-msg msg-error';
            msgBox.textContent = 'A pass with this email already exists.';
            return;
        }

        const newUser = { id: Date.now(), name, email, pass };
        users.push(newUser);
        localStorage.setItem('bicol_users', JSON.stringify(users));
        
        msgBox.className = 'form-msg msg-success';
        msgBox.textContent = 'Museum Pass created successfully! Entering...';
        
        localStorage.setItem('bicol_session', JSON.stringify(newUser));
        setTimeout(() => { window.location.href = 'index.html'; }, 1500);
    });

    document.getElementById('login-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('log-email').value.trim();
        const pass = document.getElementById('log-pass').value;
        const msgBox = document.getElementById('login-msg');

        let users = JSON.parse(localStorage.getItem('bicol_users'));
        let user = users.find(u => u.email === email && u.pass === pass);

        if (user) {
            msgBox.className = 'form-msg msg-success';
            msgBox.textContent = 'Credentials verified. Accessing exhibit...';
            localStorage.setItem('bicol_session', JSON.stringify(user));
            setTimeout(() => { window.location.href = 'index.html'; }, 1000);
        } else {
            msgBox.className = 'form-msg msg-error';
            msgBox.textContent = 'Invalid email or password.';
        }
    });
}

/* ==========================================================================
   DATA POPULATION & SEARCH ENGINE
   ========================================================================== */
const artistsData = [
    { 
        id: 1, 
        name: "Nora Aunor", 
        cat: "film", 
        loc: "Iriga, Camarines Sur", 
        bio: "Born Nora Cabaltera Villamayor in Iriga, she is the National Artist of the Philippines for Film and Broadcast Arts. Known globally as the 'Superstar' and the 'Grand Dame of Philippine Cinema', her legendary career spans decades. She is immortalized by her role in 'Himala', delivering performances with deep socio-political themes that profoundly shaped Philippine cinema.", 
        img: "images/nora-aunor.jpg", 
        works: ["Himala (1982) - Iconic role as Elsa", "Tatlong Taong Walang Diyos (1976)", "Thy Womb (2012)", "The Flor Contemplacion Story (1995)"] 
    },
    { 
        id: 2, 
        name: "Jericho Rosales", 
        cat: "film", 
        loc: "Bula, Camarines Sur", 
        bio: "Raised in Bula, Camarines Sur, Jericho is dubbed the 'Asian Drama King'. Starting from his humble beginnings to his massive international success, his deep connection to Bicolano roots (speaking Rinconada Bikol) remains. He has brought Filipino artistry to the global stage through highly acclaimed series and award-winning films like 'Alagwa' and 'Baler'.", 
        img: "images/echo.jpg", 
        works: ["Pangako Sa 'Yo (2000-2002)", "Alagwa (2012) - Best Actor Awards", "Baler (2008)", "Siargao (2017)"] 
    },
    { 
        id: 3, 
        name: "Imelda Papin", 
        cat: "music", 
        loc: "Presentacion, Camarines Sur", 
        bio: "Hailing from a remote fishing village in Presentacion, Imelda Papin rose to become the 'Jukebox Queen of the Philippines' and the 'Sentimental Songstress'. Her emotionally powerful ballads have defined an entire era of Philippine music. Beyond her iconic voice, she has dedicated her life to public service for her fellow Bicolanos.", 
        img: "images/imelda.jpg", 
        works: ["Isang Linggong Pag-ibig", "Bakit (Kung Liligaya Ka Sa Piling Ng Iba)", "Katarungan", "Bawal"] 
    },
    { 
        id: 4, 
        name: "Enchong Dee", 
        cat: "performance", 
        loc: "Naga City, Camarines Sur", 
        bio: "Ernest Lorenzo Velasquez Dee is an acclaimed actor, entrepreneur, and former Philippine national swimming team member. Born in Naga City, he seamlessly transitioned from breaking records in the pool to capturing hearts on screen. He continues to champion Filipino heritage, famously portraying Padre Jacinto Zamora in the historical epic 'GomBurZa'.", 
        img: "images/enchong.jpg", 
        works: ["GomBurZa (2023) - Portrayed Padre Jacinto Zamora", "Katorse (2009)", "Ina, Kapatid, Anak (2012)", "National Swimming Champion"] 
    },
    { 
        id: 5, 
        name: "dwta", 
        cat: "music", 
        loc: "Tiwi, Albay", 
        bio: "A breakout folk-pop singer-songwriter redefining Bicol music. Breaking language barriers with irresistible melodies and captivating storytelling, her modern Bikolano songs embrace the region's folklore and emotions, firmly establishing her as a vital voice in the contemporary Philippine indie scene.", 
        img: "images/dwta.jpg", 
        works: ["Santigwar", "Padaba Ta Ka", "Kalangitan", "Delikado"] 
    },
    { 
        id: 6, 
        name: "BINI Gwen", 
        cat: "music", 
        loc: "Daraga, Albay", 
        bio: "Gweneth L. Apuli (born June 19, 2003) better known as Gwen, is a Filipino artist and performer. She is the fourth eldest member, lead vocal & lead rapper of the Filipino girl group BINI.", 
        img: "images/gwen.jpg", 
        works: ["BINI - 'Born to Win' (2020)", "BINI - 'Golden Arrow' (2021)", "BINI - 'Kapit Lang' (2022)", "BINI - 'Up!' (2023)"] 
    }
];

if (document.getElementById('artist-grid')) {
    const grid = document.getElementById('artist-grid');
    const searchInput = document.getElementById('artist-search');
    const searchClear = document.getElementById('search-clear');
    const searchCount = document.getElementById('search-count');
    let currentFilter = "all";

    function updateCount(total, filtered) {
        if (!searchCount) return;
        if (filtered === total) {
            searchCount.textContent = `Showing all ${total} creatives`;
        } else if (filtered === 0) {
            searchCount.textContent = `No creatives found`;
        } else {
            searchCount.textContent = `Showing ${filtered} of ${total} creatives`;
        }
    }

    function renderGallery(filterTerm = "all", searchQuery = "") {
        grid.innerHTML = '';

        let filteredData = artistsData.filter(artist => {
            const matchesFilter = filterTerm === "all" || artist.cat === filterTerm;
            const searchLower = searchQuery.toLowerCase();
            const matchesSearch = !searchLower ||
                artist.name.toLowerCase().includes(searchLower) ||
                artist.loc.toLowerCase().includes(searchLower) ||
                artist.cat.toLowerCase().includes(searchLower);
            return matchesFilter && matchesSearch;
        });

        const total = filterTerm === "all" ? artistsData.length :
            artistsData.filter(a => a.cat === filterTerm).length;
        updateCount(total, filteredData.length);

        filteredData.forEach((artist, i) => {
            const card = document.createElement('div');
            card.className = `grid-item art-card ${artist.cat}`;
            card.innerHTML = `
                <img src="${artist.img}" alt="${artist.name}" loading="lazy">
                <div class="grid-item-info">
                    <p class="accent-text">${artist.cat.toUpperCase()} • ${artist.loc}</p>
                    <h3 class="grid-item-name">${artist.name}</h3>
                </div>
            `;
            card.onclick = () => openProfile(artist);
            grid.appendChild(card);
            gsap.fromTo(card,
                { opacity: 0, scale: 0.95, y: 20 },
                { opacity: 1, scale: 1, y: 0, duration: 0.5, delay: i * 0.06, ease: "power2.out" }
            );
        });

        if (filteredData.length === 0) {
            grid.innerHTML = `<p style="text-align:center; width:100%; grid-column: 1 / -1; color: var(--abaca-beige); padding: 4rem 0;">No artifacts found in the archives for this search.</p>`;
        }

        setTimeout(init3DCards, 200);
    }

    // Initial render
    renderGallery();

    // Search input
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const val = e.target.value;
            if (searchClear) searchClear.classList.toggle('visible', val.length > 0);
            renderGallery(currentFilter, val);
        });
    }

    // Clear button
    if (searchClear) {
        searchClear.addEventListener('click', () => {
            if (searchInput) { searchInput.value = ''; searchInput.focus(); }
            searchClear.classList.remove('visible');
            renderGallery(currentFilter, '');
        });
    }

    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentFilter = e.target.getAttribute('data-filter');
            renderGallery(currentFilter, searchInput ? searchInput.value : '');
        });
    });
}

// Footer category filter shortcut
function filterFromFooter(cat) {
    const btn = document.querySelector(`[data-filter="${cat}"]`);
    if (btn) { btn.click(); }
}

/* ==========================================================================
   NOMINATE FORM
   ========================================================================== */
const nominateForm = document.getElementById('nominate-form');
if (nominateForm) {
    nominateForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const msg = document.getElementById('nominate-msg');
        const yourName = document.getElementById('nom-your-name').value.trim();
        const email    = document.getElementById('nom-email').value.trim();
        const artist   = document.getElementById('nom-artist').value.trim();
        const cat      = document.getElementById('nom-category').value;
        const story    = document.getElementById('nom-story').value.trim();

        if (!yourName || !email || !artist || !cat || !story) {
            msg.className = 'form-msg msg-error';
            msg.textContent = 'Please fill in all required fields.';
            return;
        }

        // Save to localStorage as a simple log
        const nominations = JSON.parse(localStorage.getItem('bicol_nominations') || '[]');
        nominations.push({ yourName, email, artist, cat, story, date: new Date().toISOString() });
        localStorage.setItem('bicol_nominations', JSON.stringify(nominations));

        msg.className = 'form-msg msg-success';
        msg.textContent = `Thank you, ${yourName}! "${artist}" has been submitted for curatorial review.`;
        nominateForm.reset();
        setTimeout(() => { msg.textContent = ''; }, 6000);
    });
}

/* ==========================================================================
   NEWSLETTER FORM
   ========================================================================== */
const nlForm = document.getElementById('newsletter-form');
if (nlForm) {
    nlForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const msg = document.getElementById('nl-msg');
        const emailVal = document.getElementById('nl-email').value.trim();
        if (!emailVal) return;
        msg.className = 'form-msg msg-success';
        msg.textContent = 'Welcome to the archive. You\'re now subscribed.';
        e.target.reset();
        setTimeout(() => { msg.textContent = ''; }, 5000);
    });
}

// SPA Profile Navigation
function openProfile(artist) {
    const spa = document.getElementById('spa-container');
    const footer = document.querySelector('.museum-footer');
    const profileView = document.getElementById('profile-view');

    if (spa) spa.style.display = 'none';
    if (footer) footer.style.display = 'none';
    profileView.classList.remove('hidden');
    document.body.style.overflow = 'hidden'; // prevent double scrollbars

    document.getElementById('profile-bg').src = artist.img;
    document.getElementById('profile-name').textContent = artist.name;
    document.getElementById('profile-category').textContent = artist.cat.toUpperCase();
    document.getElementById('profile-location').textContent = `Rooted in ${artist.loc}`;
    document.getElementById('profile-bio-text').textContent = artist.bio;

    const worksList = document.getElementById('profile-works-list');
    worksList.innerHTML = '';
    artist.works.forEach(work => {
        worksList.innerHTML += `<div class="work-item">${work}</div>`;
    });

    profileView.scrollTop = 0;
    gsap.fromTo(".profile-body", {opacity: 0, y: 30}, {opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.2});
}

function closeProfile() {
    const spa = document.getElementById('spa-container');
    const footer = document.querySelector('.museum-footer');
    const profileView = document.getElementById('profile-view');

    profileView.classList.add('hidden');
    if (spa) spa.style.display = 'block';
    if (footer) footer.style.display = '';
    document.body.style.overflow = '';
}

/* ==========================================================================
   ANIMATIONS & 3D EFFECTS
   ========================================================================== */

if (document.getElementById('loading-screen')) {
    const tl = gsap.timeline();
    tl.to('.loading-progress', { width: '100%', duration: 1.2, ease: "power2.inOut" })
      .to('#loading-screen', { opacity: 0, duration: 0.8, onComplete: () => {
          document.getElementById('loading-screen').style.display = 'none';
          document.body.classList.remove('loading-state');
      }})
      .from('.title-line', { y: 100, opacity: 0, duration: 1, stagger: 0.2, ease: "power4.out" }, "-=0.3")
      .from('.hero-subtitle', { opacity: 0, y: 20, duration: 1 }, "-=0.5")
      .from('.hero-cards .art-card', { scale: 0.8, opacity: 0, duration: 1.5, stagger: 0.2, ease: "elastic.out(1, 0.5)" }, "-=1");
}

if (typeof Lenis !== 'undefined') {
    const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);

    document.querySelectorAll('.nav-link, .footer-links a').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = e.target.getAttribute('href');
            if(href.startsWith('#')) {
                e.preventDefault();
                lenis.scrollTo(document.querySelector(href));
            }
        });
    });
}

if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    gsap.from(".story-text", {
        scrollTrigger: { trigger: ".story-section", start: "top 70%" },
        y: 40, opacity: 0, duration: 1.2, ease: "power3.out"
    });
}

function init3DCards() {
    document.querySelectorAll('.art-card').forEach(card => {
        if (card.dataset.tiltInit) return;
        card.dataset.tiltInit = '1';
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const rotateX = (((e.clientY - rect.top) / rect.height) - 0.5) * -24;
            const rotateY = (((e.clientX - rect.left) / rect.width) - 0.5) * 24;
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02,1.02,1.02)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
}

/* ==========================================================================
   THREE.JS TROPICAL AMBIENT BACKGROUND
   ========================================================================== */
const canvas = document.getElementById('webgl-bg');
if (canvas && typeof THREE !== 'undefined') {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = window.innerWidth < 768 ? 250 : 600;
    const posArray = new Float32Array(particlesCount * 3);

    for(let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 12; 
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    const material = new THREE.PointsMaterial({
        size: 0.025,
        color: 0x48CAE4, 
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending
    });

    const particlesMesh = new THREE.Points(particlesGeometry, material);
    scene.add(particlesMesh);
    camera.position.z = 4;

    let mouseX = 0; let mouseY = 0;
    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX / window.innerWidth) - 0.5;
        mouseY = (event.clientY / window.innerHeight) - 0.5;
    });

    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);
        const elapsedTime = clock.getElapsedTime();

        particlesMesh.rotation.y = elapsedTime * 0.03;
        particlesMesh.rotation.x = elapsedTime * 0.015;

        camera.position.x += (mouseX * 0.8 - camera.position.x) * 0.03;
        camera.position.y += (-mouseY * 0.8 - camera.position.y) * 0.03;
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
    }
    animate();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}
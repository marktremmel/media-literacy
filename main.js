/**
 * Core Logic for Media Literacy Site
 * Handles LocalStorage state, Themes, and Progress Tracking
 */

// 1. Theme Management
function initTheme() {
    const themeBtn = document.getElementById('theme-toggle');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const storedTheme = localStorage.getItem('theme');

    let currentTheme = storedTheme || (prefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', currentTheme);

    if (themeBtn) {
        themeBtn.textContent = currentTheme === 'dark' ? '☀️ Light' : '🌙 Dark';
        themeBtn.addEventListener('click', () => {
            currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', currentTheme);
            localStorage.setItem('theme', currentTheme);
            themeBtn.textContent = currentTheme === 'dark' ? '☀️ Light' : '🌙 Dark';
        });
    }
}

// 2. State & Progress Management
const MODULES = [
    { id: 'module-0', name: '0. Foundations', url: 'module-0-foundations.html' },
    { id: 'module-1', name: '1. Algorithms & Health', url: 'module-1-algorithms.html' },
    { id: 'module-2', name: '2. Persuasion', url: 'module-2-persuasion.html' },
    { id: 'module-3', name: '3. Anatomy', url: 'module-3-anatomy.html' },
    { id: 'module-4', name: '4. Synthetic Reality', url: 'module-4-synthetic.html' },
    { id: 'module-5', name: '5. The SIFT Method', url: 'module-5-sift.html' },
    { id: 'certification', name: 'Final Certification', url: 'certification.html' }
];

function getUserData() {
    const data = localStorage.getItem('media-literacy-user');
    return data ? JSON.parse(data) : null;
}

function saveUserData(name) {
    const currentData = getUserData();
    const newData = {
        name: name,
        progress: currentData ? currentData.progress : {}
    };
    // Initialize all modules as incomplete if new
    if (!currentData) {
        MODULES.forEach(m => newData.progress[m.id] = false);
    }
    localStorage.setItem('media-literacy-user', JSON.stringify(newData));
    renderProfileWidget();
}

function markModuleComplete(moduleId) {
    const data = getUserData();
    if (data) {
        data.progress[moduleId] = true;
        localStorage.setItem('media-literacy-user', JSON.stringify(data));
        renderProfileWidget();
    }
}

// 3. UI Rendering
function renderProfileWidget() {
    const profileContainer = document.getElementById('profile-widget');
    if (!profileContainer) return;

    const data = getUserData();
    if (!data) {
        profileContainer.innerHTML = `<span>Not Signed In</span>`;
        return;
    }

    let completedCount = 0;
    let listHtml = '';

    MODULES.forEach(m => {
        const isDone = data.progress[m.id];
        if (isDone) completedCount++;
        const icon = isDone ? '✅' : '⏳';
        listHtml += `<li class="${isDone ? 'done' : 'pending'}"><a href="${m.url}">${icon} ${m.name}</a></li>`;
    });

    const percent = Math.round((completedCount / MODULES.length) * 100);

    profileContainer.innerHTML = `
        <div class="profile-header" tabindex="0">
            <span class="avatar">👤</span>
            <span class="user-name">${data.name}</span>
            <span class="progress-badge">${percent}%</span>
        </div>
        <div class="profile-dropdown">
            <div class="progress-bar"><div class="progress-fill" style="width: ${percent}%;"></div></div>
            <ul class="module-list">
                ${listHtml}
            </ul>
            <div style="text-align:center; padding-top: 10px; border-top: 1px solid var(--border-color); margin-top: 10px;">
                <a href="about.html" style="font-size:0.85rem; color:var(--text-color); margin-right:10px; text-decoration:none;">About</a>
                <a href="vocab.html" style="font-size:0.85rem; color:var(--text-color); margin-right:10px; text-decoration:none;">Vocab</a>
                <button onclick="logout()" class="btn-small" style="background:transparent; border:none; color:var(--incorrect-text); padding:0; text-decoration:underline; font-size:0.85rem;">Reset Progress</button>
            </div>
        </div>
    `;
}

function logout() {
    if (confirm("Are you sure you want to reset all progress? You will lose your certificate.")) {
        localStorage.removeItem('media-literacy-user');
        window.location.href = 'index.html';
    }
}

// Initialization on DOM Load
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    renderProfileWidget();
});

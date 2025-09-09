const namePrompt = document.getElementById('namePrompt');
const nameInput = document.getElementById('nameInput');
const submitBtn = document.getElementById('submitName');
const welcomeMessage = document.getElementById('welcomeMessage');
const refreshBtn = document.getElementById('refreshBtn');
const showURLBtn = document.getElementById('showURLBtn');
const goBackBtn = document.getElementById('goBackBtn');
const browserStatsBtn = document.getElementById('browserStatsBtn');
const infoModal = document.getElementById('infoModal');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const modalTitle = document.getElementById('modalTitle');
const modalContent = document.getElementById('modalContent');
const sessionStart = Date.now();
function updateTime() {
    const now = new Date();
    document.getElementById('currentTime').textContent = now.toLocaleTimeString();
    const seconds = ((Date.now() - sessionStart) / 1000).toFixed(1);
    document.getElementById('sessionTime').textContent = `${seconds} seconds`;
}
submitBtn.addEventListener('click', () => {
    const name = nameInput.value.trim();
    if (name) {
        updateExtraInfo();
        welcomeMessage.textContent = `Welcome, ${name}`;
        welcomeMessage.style.padding = '1rem';
        welcomeMessage.style.textAlign = 'center';
        welcomeMessage.style.fontSize = '1.2rem';
        namePrompt.style.display = 'none';
        setInterval(updateTime, 1000);
    }
});

refreshBtn.addEventListener('click', () => {
    updateTime();
    welcomeMessage.textContent = 'Info refreshed!';
    setTimeout(() => {
        if (welcomeMessage.textContent === 'Info refreshed!' && nameInput.value.trim()) {
            welcomeMessage.textContent = `Welcome, ${nameInput.value.trim()}`;
        }
    }, 2000);
});

function openModal(title, content) {
    modalTitle.textContent = title;
    modalContent.textContent = content;
    infoModal.classList.remove('hidden');
}

showURLBtn.addEventListener('click', () => {
    const loc = window.location;
    const urlInfo = `
Full URL: ${loc.href}
Protocol: ${loc.protocol}
Host: ${loc.host}
Hostname: ${loc.hostname}
Port: ${loc.port || 'None'}
Pathname: ${loc.pathname}
Search: ${loc.search || 'None'}
Hash: ${loc.hash || 'None'}
  `.trim();
    openModal('URL Info', urlInfo);
});

browserStatsBtn.addEventListener('click', () => {
    const stats = `
User Agent: ${navigator.userAgent}
App Name: ${navigator.appName}
App Version: ${navigator.appVersion}
Platform: ${navigator.platform}
Language: ${navigator.language}
Java Enabled: ${navigator.javaEnabled()}
Online: ${navigator.onLine}
Cookies Enabled: ${navigator.cookieEnabled}
History Length: ${history.length}
  `.trim();
    openModal('Browser Stats', stats);
});

modalCloseBtn.addEventListener('click', () => {
    infoModal.classList.add('hidden');
});
infoModal.addEventListener('click', (e) => {
    if (e.target === infoModal) {
        infoModal.classList.add('hidden');
    }
});
goBackBtn.addEventListener('click', () => {
    if (history.length > 1) {
        history.back();
    } else {
        alert('No previous pages.');
    }
});
function updateExtraInfo() {
  document.getElementById('browserName').textContent = navigator.userAgentData.brands[2].brand || "Unknown";
  document.getElementById('browserStatus').textContent = navigator.onLine ? "Online" : "Offline";
  document.getElementById('browserLanguage').textContent = navigator.language;
  document.getElementById('browserPlatform').textContent = navigator.platform;
  document.getElementById('screenSize').textContent = `${screen.width} x ${screen.height}`;
  document.getElementById('windowSize').textContent = `${window.innerWidth} x ${window.innerHeight}`;
  document.getElementById('availableSpace').textContent = `${screen.availWidth} x ${screen.availHeight}`;
  document.getElementById('colorDepth').textContent = `${screen.colorDepth} bits`;
}

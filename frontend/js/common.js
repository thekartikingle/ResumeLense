// COMMON JS

const API_URL = 'http://localhost:5000/api/analyze';

// --- STORAGE HELPERS ---
function saveToLocalStorage(data) {
    localStorage.setItem('analysisResults', JSON.stringify(data));
}

function getFromLocalStorage(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
}

// --- UI HELPERS ---
function showNotification(msg, type) {
    const notif = document.createElement('div');
    notif.textContent = msg;
    notif.style.position = 'fixed';
    notif.style.top = '20px';
    notif.style.right = '20px';
    notif.style.padding = '1rem 2rem';
    notif.style.borderRadius = '8px';
    notif.style.background = type === 'error' ? '#ef4444' : '#10b981';
    notif.style.color = 'white';
    notif.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
    notif.style.zIndex = '9999';
    notif.style.animation = 'slideInRight 0.3s ease-out forwards';

    document.body.appendChild(notif);
    setTimeout(() => notif.remove(), 3000);
}

function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result.split(',')[1]);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

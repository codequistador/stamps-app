// Stamp styles configuration
const stampStyles = [
    { name: 'Classic Rectangular', class: 'stamp-style1' },
    { name: 'Circular Classic', class: 'stamp-style2' },
    { name: 'Vintage Square', class: 'stamp-style3' },
    { name: 'Modern Rectangular', class: 'stamp-style4' },
    { name: 'Ornate Border', class: 'stamp-style5' },
    { name: 'Minimalist Modern', class: 'stamp-style6' }
];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generateBtn');
    const nameInput = document.getElementById('nameInput');
    const topicInput = document.getElementById('topicInput');
    const dateInput = document.getElementById('dateInput');
    
    // Set default date to today
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    dateInput.value = `${year}-${month}-${day}`;
    
    // Generate on button click
    generateBtn.addEventListener('click', generateStamps);
    
    // Generate on Enter key
    nameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') generateStamps();
    });
    
    topicInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') generateStamps();
    });
    
    dateInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') generateStamps();
    });
    
    // Generate initial stamps
    generateStamps();
});

function generateStamps() {
    const name = document.getElementById('nameInput').value.trim() || 'JOHN DOE';
    const topic = document.getElementById('topicInput').value.trim() || 'PARIS';
    const dateInput = document.getElementById('dateInput').value;
    const container = document.getElementById('stampsContainer');
    
    container.innerHTML = '';
    
    stampStyles.forEach((style, index) => {
        const wrapper = document.createElement('div');
        wrapper.className = 'stamp-wrapper';
        
        const title = document.createElement('h3');
        title.textContent = style.name;
        wrapper.appendChild(title);
        
        const stampDiv = document.createElement('div');
        stampDiv.className = `stamp ${style.class}`;
        stampDiv.id = `stamp-${index}`;
        
        const nameSpan = document.createElement('div');
        nameSpan.className = 'stamp-name';
        nameSpan.textContent = name;
        
        const topicSpan = document.createElement('div');
        topicSpan.className = 'stamp-topic';
        topicSpan.textContent = topic;
        
        const dateSpan = document.createElement('div');
        dateSpan.className = 'stamp-date';
        dateSpan.textContent = formatDate(dateInput);
        
        stampDiv.appendChild(nameSpan);
        stampDiv.appendChild(topicSpan);
        stampDiv.appendChild(dateSpan);
        
        wrapper.appendChild(stampDiv);
        
        // Add save buttons
        const actions = document.createElement('div');
        actions.className = 'stamp-actions';
        
        const savePngBtn = document.createElement('button');
        savePngBtn.className = 'btn-save';
        savePngBtn.textContent = 'Save PNG';
        savePngBtn.onclick = () => saveStamp(index, 'png');
        
        const saveJpgBtn = document.createElement('button');
        saveJpgBtn.className = 'btn-save';
        saveJpgBtn.textContent = 'Save JPG';
        saveJpgBtn.onclick = () => saveStamp(index, 'jpg');
        
        actions.appendChild(savePngBtn);
        actions.appendChild(saveJpgBtn);
        wrapper.appendChild(actions);
        
        container.appendChild(wrapper);
    });
}

function formatDate(dateString) {
    if (!dateString) {
        // Fallback to current date if no date is provided
        const now = new Date();
        const day = String(now.getDate()).padStart(2, '0');
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const year = now.getFullYear();
        return `${month}/${day}/${year}`;
    }
    
    // Parse the date string (format: YYYY-MM-DD)
    const date = new Date(dateString + 'T00:00:00'); // Add time to avoid timezone issues
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${month}/${day}/${year}`;
}

async function saveStamp(index, format) {
    const stampElement = document.getElementById(`stamp-${index}`);
    if (!stampElement) return;
    
    try {
        // Wait for html2canvas to be available
        if (typeof html2canvas === 'undefined') {
            // Load html2canvas library dynamically if not already loaded
            await loadScript('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js');
            // Wait a bit for the library to initialize
            await new Promise(resolve => setTimeout(resolve, 100));
        }
        
        const canvas = await html2canvas(stampElement, {
            backgroundColor: format === 'jpg' ? '#ffffff' : null,
            scale: 2,
            logging: false,
            useCORS: true,
            allowTaint: true
        });
        
        const dataUrl = canvas.toDataURL(`image/${format}`, format === 'jpg' ? 0.95 : 1.0);
        downloadImage(dataUrl, `passport-stamp-${index + 1}-${format}.${format}`);
    } catch (error) {
        console.error('Error saving stamp:', error);
        alert('Error saving stamp. Please make sure html2canvas library is loaded and try again.');
    }
}

function loadScript(src) {
    return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = src;
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
    });
}

function downloadImage(dataUrl, filename) {
    const link = document.createElement('a');
    link.download = filename;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}


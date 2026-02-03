// ANALYZER JS

let uploadedFile = null;

document.addEventListener('DOMContentLoaded', () => {
    initAnalyzer();
});

function initAnalyzer() {
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');
    const filePreview = document.getElementById('file-preview');
    const jdTextarea = document.getElementById('jd-textarea');
    const analyzeBtn = document.getElementById('analyze-btn');
    const spinner = document.getElementById('spinner');
    const sampleJdBtn = document.getElementById('sample-jd-btn');
    const deleteFileBtn = document.getElementById('delete-file');

    if (!dropZone) return; // Guard clause

    // Drag & Drop
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    dropZone.addEventListener('dragenter', () => dropZone.classList.add('active'));
    dropZone.addEventListener('dragover', () => dropZone.classList.add('active'));
    dropZone.addEventListener('dragleave', () => dropZone.classList.remove('active'));
    dropZone.addEventListener('drop', handleDrop);

    function handleDrop(e) {
        dropZone.classList.remove('active');
        const files = e.dataTransfer.files;
        handleFiles(files);
    }

    dropZone.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', (e) => handleFiles(e.target.files));

    function handleFiles(files) {
        if (files.length === 0) return;
        const file = files[0];
        if (file.type !== 'application/pdf') {
            showNotification('Please upload a PDF file', 'error');
            return;
        }
        if (file.size > 5 * 1024 * 1024) {
            showNotification('File size must be less than 5MB', 'error');
            return;
        }
        uploadedFile = file;
        displayFilePreview(file);
    }

    function displayFilePreview(file) {
        filePreview.classList.remove('hidden');
        dropZone.classList.add('hidden');
        document.getElementById('file-name').textContent = file.name;
        const sizeInMB = (file.size / (1024 * 1024)).toFixed(2);
        document.getElementById('file-size').textContent = `${sizeInMB} MB`;
    }

    if (deleteFileBtn) {
        deleteFileBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            uploadedFile = null;
            filePreview.classList.add('hidden');
            dropZone.classList.remove('hidden');
            fileInput.value = '';
        });
    }

    // Sample JD
    if (sampleJdBtn) {
        sampleJdBtn.addEventListener('click', () => {
            const sampleJD = `Senior Python Developer required. Must have experience with Flask, React, and AWS. 
            Qualifications:
            - 5+ years of experience in software development.
            - Expert in Python and JavaScript.
            - Experience with Docker and Kubernetes is a plus.
            - Strong problem-solving skills.
            - Bachelor's degree in Computer Science.`;

            jdTextarea.value = sampleJD;
            showNotification('Sample JD loaded', 'success');
        });
    }

    // Analyze Button
    if (analyzeBtn) {
        analyzeBtn.addEventListener('click', async () => {
            if (!uploadedFile) {
                showNotification('Please upload a resume', 'error');
                return;
            }
            if (!jdTextarea.value.trim()) {
                showNotification('Please paste a job description', 'error');
                return;
            }

            // Show loading
            analyzeBtn.disabled = true;
            spinner.classList.remove('hidden');
            analyzeBtn.querySelector('span').textContent = 'Analyzing...';

            try {
                const base64Resume = await fileToBase64(uploadedFile);
                const jobDescription = jdTextarea.value.trim();

                const response = await fetch(API_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        resume: base64Resume,
                        job_description: jobDescription
                    })
                });

                if (!response.ok) throw new Error('Analysis failed');

                const results = await response.json();
                saveToLocalStorage(results);
                window.location.href = 'results.html';

            } catch (error) {
                console.error(error);
                showNotification('Analysis failed. Ensure server is running.', 'error');
            } finally {
                analyzeBtn.disabled = false;
                spinner.classList.add('hidden');
                analyzeBtn.querySelector('span').textContent = 'Analyze Match';
            }
        });
    }
}

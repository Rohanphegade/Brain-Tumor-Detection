document.addEventListener('DOMContentLoaded', () => {
    const dropZone = document.getElementById('dropZone');
    const fileInput = document.getElementById('fileInput');
    const preview = document.getElementById('preview');
    const uploadText = document.getElementById('uploadText');
    const analyzeBtn = document.getElementById('analyzeBtn');
    const resultSection = document.getElementById('result');
    const diagnosis = document.getElementById('diagnosis');
    const confidence = document.getElementById('confidence');

    // API endpoint
    const API_URL = 'http://localhost:8001';

    // Handle drag and drop events
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, highlight, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, unhighlight, false);
    });

    function highlight(e) {
        dropZone.classList.add('highlight');
    }

    function unhighlight(e) {
        dropZone.classList.remove('highlight');
    }

    // Handle dropped files
    dropZone.addEventListener('drop', handleDrop, false);

    function handleDrop(e) {
        const dt = e.dataTransfer;
        const files = dt.files;
        handleFiles(files);
    }

    // Handle file input change
    fileInput.addEventListener('change', function() {
        handleFiles(this.files);
    });

    // Handle click on drop zone
    dropZone.addEventListener('click', () => {
        fileInput.click();
    });

    function handleFiles(files) {
        if (files.length > 0) {
            const file = files[0];
            if (file.type.startsWith('image/')) {
                displayPreview(file);
                analyzeBtn.classList.remove('hidden');
            } else {
                alert('Please upload an image file');
            }
        }
    }

    function displayPreview(file) {
        preview.classList.remove('hidden');
        uploadText.classList.add('hidden');
        
        const reader = new FileReader();
        reader.onload = function(e) {
            preview.src = e.target.result;
        }
        reader.readAsDataURL(file);
    }

    // Handle analyze button click
    analyzeBtn.addEventListener('click', async () => {
        if (fileInput.files.length === 0) {
            alert('Please select an image first');
            return;
        }

        // Show loading state
        analyzeBtn.disabled = true;
        analyzeBtn.classList.add('loading');
        resultSection.classList.add('hidden');

        const formData = new FormData();
        formData.append('file', fileInput.files[0]);

        try {
            console.log('Sending request to:', `${API_URL}/predict`);
            const response = await fetch(`${API_URL}/predict`, {
                method: 'POST',
                body: formData,
                // Don't set credentials since we're using allow_origins=["*"]
                headers: {
                    // Don't set Content-Type, let the browser set it with the correct boundary for FormData
                    'Accept': 'application/json',
                },
            });

            if (!response.ok) {
                const errorText = await response.text();
                console.error('Server error:', errorText);
                throw new Error(`Server error: ${response.status} ${response.statusText}`);
            }

            const result = await response.json();
            console.log('Received result:', result);
            
            // Display results
            diagnosis.textContent = result.class || 'Unknown';
            confidence.textContent = result.confidence ? `${(result.confidence * 100).toFixed(2)}%` : 'N/A';
            resultSection.classList.remove('hidden');
        } catch (error) {
            console.error('Error:', error);
            alert('An error occurred while analyzing the image. Please try again.');
        } finally {
            // Remove loading state
            analyzeBtn.disabled = false;
            analyzeBtn.classList.remove('loading');
        }
    });
});
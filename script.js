// DOM Elements
const promptInput = document.getElementById('prompt');
const durationSelect = document.getElementById('duration');
const resolutionSelect = document.getElementById('resolution');
const styleSelect = document.getElementById('style');
const aspectRatioSelect = document.getElementById('aspect-ratio');
const generateBtn = document.getElementById('generateBtn');
const progressSection = document.getElementById('progressSection');
const progressText = document.getElementById('progressText');
const progressFill = document.getElementById('progressFill');
const progressPercentage = document.getElementById('progressPercentage');
const resultSection = document.getElementById('resultSection');
const generatedVideo = document.getElementById('generatedVideo');
const downloadBtn = document.getElementById('downloadBtn');
const shareBtn = document.getElementById('shareBtn');
const newVideoBtn = document.getElementById('newVideoBtn');
const exampleCards = document.querySelectorAll('.example-card');

// State
let currentVideoBlob = null;

// Progress messages
const progressMessages = [
    'Initializing AI models...',
    'Analyzing your prompt...',
    'Generating scene composition...',
    'Rendering visual elements...',
    'Adding motion dynamics...',
    'Applying style filters...',
    'Enhancing quality...',
    'Finalizing video...'
];

// Example prompts click handlers
exampleCards.forEach(card => {
    card.addEventListener('click', () => {
        const prompt = card.getAttribute('data-prompt');
        promptInput.value = prompt;
        promptInput.focus();

        // Add animation
        card.style.transform = 'scale(0.95)';
        setTimeout(() => {
            card.style.transform = '';
        }, 150);
    });
});

// Generate video function
async function generateVideo() {
    const prompt = promptInput.value.trim();

    if (!prompt) {
        showNotification('Please enter a video description', 'error');
        promptInput.focus();
        return;
    }

    // Get settings
    const duration = durationSelect.value;
    const resolution = resolutionSelect.value;
    const style = styleSelect.value;
    const aspectRatio = aspectRatioSelect.value;

    // Hide prompt section and show progress
    document.querySelector('.prompt-section').style.display = 'none';
    progressSection.style.display = 'block';
    resultSection.style.display = 'none';

    // Simulate video generation with progress
    await simulateGeneration();

    // Show result
    progressSection.style.display = 'none';
    resultSection.style.display = 'block';

    // Create a demo video (in a real app, this would be the generated video)
    createDemoVideo(prompt, duration, resolution, style, aspectRatio);
}

// Simulate generation progress
async function simulateGeneration() {
    let progress = 0;
    let messageIndex = 0;

    return new Promise((resolve) => {
        const interval = setInterval(() => {
            progress += Math.random() * 15;

            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                setTimeout(resolve, 500);
            }

            // Update progress bar
            progressFill.style.width = `${progress}%`;
            progressPercentage.textContent = `${Math.floor(progress)}%`;

            // Update message
            if (progress > (messageIndex + 1) * (100 / progressMessages.length)) {
                messageIndex++;
                if (messageIndex < progressMessages.length) {
                    progressText.textContent = progressMessages[messageIndex];
                }
            }
        }, 400);
    });
}

// Create demo video
function createDemoVideo(prompt, duration, resolution, style, aspectRatio) {
    // Create a canvas to generate a demo video
    const canvas = document.createElement('canvas');

    // Set resolution based on selection
    const resolutions = {
        '720p': { width: 1280, height: 720 },
        '1080p': { width: 1920, height: 1080 },
        '4k': { width: 3840, height: 2160 }
    };

    const { width, height } = resolutions[resolution];
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');

    // Style-based colors
    const styleColors = {
        'realistic': ['#2C3E50', '#34495E', '#7F8C8D'],
        'cinematic': ['#1A1A2E', '#16213E', '#0F3460'],
        'anime': ['#FF6B9D', '#C44569', '#FFA07A'],
        'abstract': ['#6C5CE7', '#A29BFE', '#FD79A8'],
        'vintage': ['#8B7355', '#A0826D', '#C9A882']
    };

    const colors = styleColors[style] || styleColors['realistic'];

    // Generate frames
    const fps = 30;
    const totalFrames = parseInt(duration) * fps;
    const frames = [];

    for (let i = 0; i < totalFrames; i++) {
        // Create gradient background
        const gradient = ctx.createLinearGradient(0, 0, width, height);
        const progress = i / totalFrames;

        // Animate colors
        const colorIndex = Math.floor(progress * colors.length);
        const nextColorIndex = (colorIndex + 1) % colors.length;
        const colorProgress = (progress * colors.length) % 1;

        gradient.addColorStop(0, colors[colorIndex]);
        gradient.addColorStop(1, colors[nextColorIndex]);

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);

        // Add animated text
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.font = `bold ${height / 20}px Inter, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        // Animated text position
        const textY = height / 2 + Math.sin(progress * Math.PI * 4) * (height / 20);
        ctx.fillText('Sora 2 Demo Video', width / 2, textY);

        // Add prompt preview
        ctx.font = `${height / 40}px Inter, sans-serif`;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        const promptPreview = prompt.length > 60 ? prompt.substring(0, 60) + '...' : prompt;
        ctx.fillText(promptPreview, width / 2, textY + height / 15);

        // Add animated shapes
        const shapeSize = height / 15;
        const shapeX = width / 2 + Math.cos(progress * Math.PI * 2) * (width / 4);
        const shapeY = height / 3 + Math.sin(progress * Math.PI * 3) * (height / 8);

        ctx.fillStyle = `rgba(255, 255, 255, ${0.3 + Math.sin(progress * Math.PI * 6) * 0.2})`;
        ctx.beginPath();
        ctx.arc(shapeX, shapeY, shapeSize, 0, Math.PI * 2);
        ctx.fill();

        // Capture frame
        frames.push(canvas.toDataURL('image/jpeg', 0.8));
    }

    // Create video from frames (simplified demo)
    // In a real application, you would use a proper video encoding library
    // For demo purposes, we'll show the last frame as a poster
    generatedVideo.poster = frames[frames.length - 1];

    // Create a simple blob URL (in reality, this would be a proper video)
    const videoSrc = createVideoFromCanvas(canvas, parseInt(duration));
    generatedVideo.src = videoSrc;

    showNotification('Video generated successfully!', 'success');
}

// Create video from canvas (demo implementation)
function createVideoFromCanvas(canvas, duration) {
    // In a real implementation, you would use libraries like:
    // - MediaRecorder API
    // - ffmpeg.wasm
    // - Backend video generation service

    // For this demo, we'll create a simple canvas animation
    const stream = canvas.captureStream(30);
    const mediaRecorder = new MediaRecorder(stream, {
        mimeType: 'video/webm;codecs=vp9'
    });

    const chunks = [];

    mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
            chunks.push(e.data);
        }
    };

    mediaRecorder.onstop = () => {
        currentVideoBlob = new Blob(chunks, { type: 'video/webm' });
        const videoUrl = URL.createObjectURL(currentVideoBlob);
        generatedVideo.src = videoUrl;
    };

    mediaRecorder.start();

    // Animate canvas for the duration
    const startTime = Date.now();
    const ctx = canvas.getContext('2d');

    function animate() {
        const elapsed = (Date.now() - startTime) / 1000;

        if (elapsed < duration) {
            // Update canvas
            const gradient = ctx.createRadialGradient(
                canvas.width / 2,
                canvas.height / 2,
                0,
                canvas.width / 2,
                canvas.height / 2,
                canvas.width / 2
            );

            const hue = (elapsed / duration) * 360;
            gradient.addColorStop(0, `hsl(${hue}, 70%, 50%)`);
            gradient.addColorStop(1, `hsl(${(hue + 60) % 360}, 70%, 30%)`);

            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Add text
            ctx.fillStyle = 'white';
            ctx.font = `bold ${canvas.height / 15}px Inter`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('Sora 2 Generated Video', canvas.width / 2, canvas.height / 2);

            requestAnimationFrame(animate);
        } else {
            mediaRecorder.stop();
        }
    }

    animate();

    // Return a placeholder URL
    return canvas.toDataURL();
}

// Download video
function downloadVideo() {
    if (currentVideoBlob) {
        const url = URL.createObjectURL(currentVideoBlob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `sora2-video-${Date.now()}.webm`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showNotification('Video downloaded!', 'success');
    } else {
        // Fallback for demo
        const link = document.createElement('a');
        link.href = generatedVideo.src;
        link.download = `sora2-video-${Date.now()}.webm`;
        link.click();
        showNotification('Video download started!', 'success');
    }
}

// Share video
function shareVideo() {
    if (navigator.share && currentVideoBlob) {
        const file = new File([currentVideoBlob], 'sora2-video.webm', { type: 'video/webm' });
        navigator.share({
            title: 'Sora 2 Generated Video',
            text: 'Check out this video I created with Sora 2!',
            files: [file]
        }).then(() => {
            showNotification('Video shared!', 'success');
        }).catch((error) => {
            if (error.name !== 'AbortError') {
                fallbackShare();
            }
        });
    } else {
        fallbackShare();
    }
}

// Fallback share
function fallbackShare() {
    const shareUrl = window.location.href;

    if (navigator.clipboard) {
        navigator.clipboard.writeText(shareUrl).then(() => {
            showNotification('Link copied to clipboard!', 'success');
        });
    } else {
        showNotification('Share feature not available', 'error');
    }
}

// Reset to new video
function resetToNewVideo() {
    resultSection.style.display = 'none';
    document.querySelector('.prompt-section').style.display = 'block';
    generatedVideo.src = '';
    currentVideoBlob = null;
    progressFill.style.width = '0%';
    progressPercentage.textContent = '0%';
    progressText.textContent = progressMessages[0];
    promptInput.focus();
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;

    notification.style.cssText = `
        position: fixed;
        top: 24px;
        right: 24px;
        background: ${type === 'success' ? '#10B981' : type === 'error' ? '#EF4444' : '#6366F1'};
        color: white;
        padding: 16px 24px;
        border-radius: 12px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        z-index: 1000;
        animation: slideIn 0.3s ease;
        font-weight: 600;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add notification animations to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Event listeners
generateBtn.addEventListener('click', generateVideo);
downloadBtn.addEventListener('click', downloadVideo);
shareBtn.addEventListener('click', shareVideo);
newVideoBtn.addEventListener('click', resetToNewVideo);

// Enter key to generate
promptInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
        generateVideo();
    }
});

// Add loading state to generate button
generateBtn.addEventListener('click', function() {
    this.disabled = true;
    setTimeout(() => {
        this.disabled = false;
    }, 8000);
});

// Initialize
console.log('%cSora 2 - AI Video Generator', 'color: #6366F1; font-size: 20px; font-weight: bold;');
console.log('%cPowered by advanced AI technology', 'color: #8B5CF6; font-size: 14px;');

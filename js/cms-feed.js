document.addEventListener('DOMContentLoaded', () => {
    const feedContainer = document.getElementById('cms-feed-container');

    if (!feedContainer) return;

    fetch('content/feed.json')
        .then(response => {
            if (!response.ok) throw new Error("Failed to load updates");
            return response.json();
        })
        .then(data => {
            if (!data.items || data.items.length === 0) {
                feedContainer.innerHTML = '<div class="feed-empty">No updates available.</div>';
                return;
            }

            // Sort items by date (newest first)
            const sortedItems = data.items.sort((a, b) => new Date(b.date) - new Date(a.date));

            feedContainer.innerHTML = ''; // Clear loading message

            sortedItems.forEach(item => {
                if (item.status !== 'ACTIVE') return;

                const date = new Date(item.date).toLocaleDateString('en-US', {
                    month: 'short', day: 'numeric', year: 'numeric'
                });

                const feedItem = document.createElement('div');
                feedItem.className = 'feed-item';
                feedItem.dataset.animate = 'fade-up';

                let mediaHtml = '';
                if (item.type === 'photo' && item.media) {
                    mediaHtml = `
                        <div class="feed-media">
                            <img src="${item.media}" alt="${item.title}" loading="lazy">
                            <span class="media-type-icon">PHOTO</span>
                        </div>
                    `;
                } else if (item.type === 'video' && item.video_url) {
                    // Simple check for YouTube
                    let videoEmbed = '';
                    if (item.video_url.includes('youtube.com') || item.video_url.includes('youtu.be')) {
                        const videoId = item.video_url.split('v=')[1] || item.video_url.split('/').pop();
                        videoEmbed = `<iframe src="https://www.youtube.com/embed/${videoId}" frameborder="0" allowfullscreen></iframe>`;
                    } else {
                         videoEmbed = `<a href="${item.video_url}" target="_blank" class="video-link">Watch Video</a>`;
                    }

                    mediaHtml = `
                        <div class="feed-media video-container">
                            ${videoEmbed}
                            <span class="media-type-icon">VIDEO</span>
                        </div>
                    `;
                }

                feedItem.innerHTML = `
                    <div class="feed-meta">
                        <span class="feed-date">${date}</span>
                        <span class="feed-type">${item.type}</span>
                    </div>
                    <div class="feed-content">
                        <h5 class="feed-title">${item.title}</h5>
                        <p>${item.description}</p>
                    </div>
                    ${mediaHtml}
                `;

                feedContainer.appendChild(feedItem);
            });
        })
        .catch(error => {
            console.error('Error loading feed:', error);
            feedContainer.innerHTML = '<div class="feed-error">Unable to load updates at this time.</div>';
        });
});

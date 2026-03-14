class InstagramTracker {
    constructor() {
        this.trackingHistory = JSON.parse(localStorage.getItem('igTrackingHistory')) || [];
        this.init();
    }

    init() {
        document.getElementById('trackBtn').addEventListener('click', () => this.trackProfile());
        document.getElementById('usernameInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.trackProfile();
        });
        this.loadHistory();
    }

    async trackProfile() {
        const username = document.getElementById('usernameInput').value.trim();
        if (!username) {
            this.showError('Please enter a username');
            return;
        }

        this.showLoading(true);
        this.hideError();

        try {
            // Simulate API call (replace with real Instagram API)
            const profileData = await this.fetchProfileData(username);
            this.displayProfile(profileData);
            this.addToHistory(username);
        } catch (error) {
            this.showError('Profile not found or private. Please check the username.');
        } finally {
            this.showLoading(false);
        }
    }

    async fetchProfileData(username) {
        // This is a mock API - In production, use Instagram Basic Display API or proxy
        // For demo purposes, using mock data
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    username: username,
                    displayName: `@${username}`,
                    fullName: `${username.charAt(0).toUpperCase() + username.slice(1)} User`,
                    bio: `This is a demo bio for ${username}. Lorem ipsum dolor sit amet.`,
                    profilePic: `https://ui-avatars.com/api/?name=${username}&size=512&background=833ab4&color=fff`,
                    followers: Math.floor(Math.random() * 10000) + 100,
                    following: Math.floor(Math.random() * 5000) + 50,
                    posts: Math.floor(Math.random() * 500) + 10,
                    recentActivity: [
                        { type: 'followed', user: 'john_doe', time: '2h ago' },
                        { type: 'liked', post: 'photo', time: '5h ago' },
                        { type: 'commented', post: 'story', time: '1d ago' }
                    ]
                });
            }, 2000);
        });
    }

    displayProfile(data) {
        document.getElementById('profilePic').src = data.profilePic;
        document.getElementById('displayName').textContent = data.fullName;
        document.getElementById('username').textContent = data.username;
        document.getElementById('bio').textContent = data.bio;
        document.getElementById('followers').textContent = this.formatNumber(data.followers);
        document.getElementById('following').textContent = this.formatNumber(data.following);
        document.getElementById('posts').textContent = this.formatNumber(data.posts);

        this.displayActivity(data.recentActivity);

        document.getElementById('profileCard').classList.remove('hidden');
        document.getElementById('usernameInput').value = '';
    }

    displayActivity(activity) {
        const container = document.getElementById('activityList');
        container.innerHTML = activity.map(item => `
            <div class="activity-item">
                <span>${item.type} ${item.user || item.post}</span>
                <span>${item.time}</span>
            </div>
        `).join('');
    }

    addToHistory(username) {
        const history = this.trackingHistory.filter(u => u !== username);
        history.unshift(username);
        if (history.length > 10) history.pop();
        this.trackingHistory = history;
        localStorage.setItem('igTrackingHistory', JSON.stringify(history));
        this.loadHistory();
    }

    loadHistory() {
        const list = document.getElementById('historyList');
        list.innerHTML = this.trackingHistory.map(username => 
            `<li onclick="tracker.trackUsername('${username}')">${username}</li>`
        ).join('');
    }

    trackUsername(username) {
        document.getElementById('usernameInput').value = username;
        this.trackProfile();
    }

    formatNumber(num) {
        if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toString();
    }

    showLoading(show) {
        document.getElementById('loading').classList.toggle('hidden', !show);
        document.getElementById('profileCard').classList.toggle('hidden', show);
    }

    showError(message) {
        const errorEl = document.getElementById('errorMsg');
        errorEl.textContent = message;
        errorEl.classList.remove('hidden');
    }

    hideError() {
        document.getElementById('errorMsg').classList.add('hidden');
    }
}

// Initialize tracker
const tracker = new InstagramTracker();
  // ===== STATE =====
  let currentPage = 'landing';
  let currentView = 'feed';
  let likedPosts = new Set();

  // ===== PAGE NAVIGATION =====
  function showPage(id) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const p = document.getElementById(id);
    if (p) p.classList.add('active');
    window.scrollTo(0, 0);
    currentPage = id.replace('page-', '');
  }

  function showLanding() { showPage('page-landing'); }
  function showAuth() { showPage('page-auth'); }
  function enterApp() {
    showPage('page-app');
    switchView('feed', null);
    showToast('🎉 Welcome to AthLink India, Priya!');
  }

  // ===== APP VIEWS =====
  function switchView(view, navEl) {
    // Hide all views
    document.querySelectorAll('#page-app > div:not(.app-nav)').forEach(v => {
      v.classList.remove('active');
      v.style.display = 'none';
    });

    // Show correct view
    const map = {
      'feed': 'view-feed',
      'search': 'view-search',
      'profile': 'view-profile',
      'messages': 'view-messages',
      'opportunities': 'view-opportunities'
    };

    const el = document.getElementById(map[view]);
    if (el) {
      if (view === 'feed') {
        el.style.display = '';
        el.classList.add('active');
      } else {
        el.classList.add('active');
        el.style.display = '';
      }
    }

    currentView = view;

    // Update nav
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    document.querySelectorAll('.snav-item').forEach(i => i.classList.remove('active'));

    if (navEl) navEl.classList.add('active');
  }

  // Init: show feed
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('#page-app > div:not(.app-nav)').forEach(v => {
      if (v.id !== 'view-feed') v.style.display = 'none';
    });
  });

  // ===== AUTH TABS =====
  function switchAuthTab(btn, id) {
    document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('auth-login').classList.add('hide');
    document.getElementById('auth-signup').classList.add('hide');
    const el = document.getElementById('auth-' + id);
    if (el) el.classList.remove('hide');
  }

  // ===== ROLE SELECTION =====
  function selectRole(btn) {
    document.querySelectorAll('.role-select-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
  }

  // ===== ROLE TABS (LANDING) =====
  function switchRoleTab(btn, id) {
    document.querySelectorAll('.role-tab').forEach(t => t.classList.remove('active-tab'));
    btn.classList.add('active-tab');
    document.querySelectorAll('.role-content').forEach(c => c.classList.remove('active-content'));
    const el = document.getElementById(id);
    if (el) el.classList.add('active-content');
  }

  // ===== FEED FILTER =====
  function setFilter(btn) {
    document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    const sport = btn.textContent.trim();
    if (sport !== 'All Sports') showToast('🔍 Filtering by ' + sport);
  }

  // ===== OPP TABS =====
  function setOppTab(btn) {
    document.querySelectorAll('.opp-tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
  }

  // ===== LIKE TOGGLE =====
  function toggleLike(btn) {
    btn.classList.toggle('liked');
    const text = btn.textContent.trim();
    const match = text.match(/(\d+)/);
    if (match) {
      const n = btn.classList.contains('liked') ? parseInt(match[1]) + 1 : parseInt(match[1]) - 1;
      btn.textContent = '👏 ' + n + ' Claps';
      if (btn.classList.contains('liked')) showToast('👏 You clapped for this post!');
    }
  }

  // ===== CREATE POST =====
  function createPost() {
    const input = document.getElementById('post-input');
    const text = input.value.trim();
    if (!text) { showToast('✏️ Write something to post!'); return; }

    const post = document.createElement('div');
    post.className = 'feed-post';
    post.innerHTML = `
      <div class="post-header">
        <div class="post-author-avatar" style="background:linear-gradient(135deg,#FF6B00,#FF4D00)">🏃</div>
        <div class="post-author-info">
          <div class="post-author-name">Priya Sharma</div>
          <div class="post-author-meta">
            <span class="post-role-tag badge-athlete">Athlete</span>
            <span class="post-time">Just now • Jaipur</span>
          </div>
        </div>
        <button class="post-more">⋯</button>
      </div>
      <div class="post-body"><p class="post-text">${text}</p></div>
      <div class="post-actions">
        <button class="post-action-btn" onclick="toggleLike(this)">👏 0 Claps</button>
        <button class="post-action-btn" onclick="showToast('💬 Comments!')">💬 0 Comments</button>
        <button class="post-action-btn" onclick="showToast('🔗 Link copied!')">🔗 Share</button>
      </div>
    `;

    const feed = document.getElementById('feed-posts');
    feed.insertBefore(post, feed.firstChild);
    input.value = '';
    showToast('✅ Post published to AthLink!');
  }

  // ===== MESSAGING =====
  function selectConv(item, name, avatar, status) {
    document.querySelectorAll('.conv-item').forEach(c => c.classList.remove('active'));
    item.classList.add('active');
    // Remove unread badge
    const badge = item.querySelector('.conv-unread');
    if (badge) badge.remove();

    document.getElementById('chat-name').textContent = name;
    document.getElementById('chat-avatar').textContent = avatar;
    document.getElementById('chat-status').textContent = '● Online — ' + status;
  }

  function sendMessage() {
    const input = document.getElementById('chat-input');
    const text = input.value.trim();
    if (!text) return;

    const msgs = document.getElementById('chat-messages');
    const bubble = document.createElement('div');
    bubble.className = 'msg-bubble msg-sent';
    bubble.style.animation = 'fadeUp 0.3s ease both';
    const now = new Date();
    bubble.innerHTML = text + '<span class="msg-time">' + now.getHours() + ':' + String(now.getMinutes()).padStart(2,'0') + '</span>';
    msgs.appendChild(bubble);
    msgs.scrollTop = msgs.scrollHeight;
    input.value = '';

    // Auto-reply
    setTimeout(() => {
      const reply = document.createElement('div');
      reply.className = 'msg-bubble msg-received';
      reply.style.animation = 'fadeUp 0.3s ease both';
      reply.innerHTML = "Thanks for your message! I'll get back to you soon. 🏆<span class='msg-time'>" + now.getHours() + ':' + String(now.getMinutes() + 1).padStart(2,'0') + "</span>";
      msgs.appendChild(reply);
      msgs.scrollTop = msgs.scrollHeight;
    }, 1200);
  }

  // ===== TOAST =====
  let toastTimer;
  function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3500);
  }

  // ===== MODAL =====
  function openModal(id) {
    document.getElementById(id).classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeModal(id) {
    document.getElementById(id).classList.remove('open');
    document.body.style.overflow = '';
  }
  // Close on overlay click
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', function(e) {
      if (e.target === this) closeModal(this.id);
    });
  });

  // ===== SEARCH INTERACTION =====
  document.addEventListener('DOMContentLoaded', () => {
    const navSearch = document.querySelector('.nav-search');
    if (navSearch) {
      navSearch.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          switchView('search', null);
          showToast('🔍 Searching for: ' + navSearch.value);
        }
      });
    }
  });

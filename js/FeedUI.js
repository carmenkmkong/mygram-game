class FeedUI {
  constructor(containerId, posts, riskEngine, onUpdate) {
    this.container = document.getElementById(containerId);
    this.posts = posts;
    this.riskEngine = riskEngine;
    this.onUpdate = onUpdate;
    this.dwellTimers = {};
  }

  render() {
    this.container.innerHTML = this.posts.map(item => {
      if (item.type === 'permission') {
        return this.createPermissionHTML(item);
      }
      return this.createPostHTML(item);
    }).join('');

    this.attachEvents();
  }

  createPostHTML(post) {
    const mediaHTML = post.mediaType === 'image'
      ? `<div class="post-media"><img src="${post.media}" alt="${post.caption}" /></div>`
      : `<div class="media-placeholder">${post.mediaEmoji}<span>${post.mediaLabel}</span></div>`;

    const commentButtons = post.comments.map((c, idx) =>
      `<button class="comment-chip" data-id="${post.id}" data-cidx="${idx}">💬 ${c.text}</button>`
    ).join('');

    return `
      <article class="post-card" data-post-id="${post.id}">
        <div class="post-header">
          <div class="avatar">${post.avatar}</div>
          <div>
            <div class="post-author">${post.author}</div>
            <div class="post-meta">${post.time}</div>
          </div>
        </div>
        <p class="post-caption">${post.caption}</p>
        ${mediaHTML}
        <div class="post-actions">
          <button class="action-btn like-btn" data-id="${post.id}">❤️ 讚好</button>
          <button class="action-btn share-btn" data-id="${post.id}">🔗 分享</button>
        </div>
        <div class="quick-comments">${commentButtons}</div>
      </article>
    `;
  }

  createPermissionHTML(item) {
    return `
      <article class="post-card permission-card" data-perm-id="${item.id}">
        <div class="post-header">
          <div class="avatar">${item.avatar}</div>
          <div>
            <div class="post-author">${item.author}</div>
            <div class="post-meta">${item.time}</div>
          </div>
        </div>
        <p class="post-caption">${item.caption}</p>
        <div class="perm-actions">
          <button class="btn-allow" data-id="${item.id}">${item.allowText}</button>
          <button class="btn-deny" data-id="${item.id}">${item.denyText}</button>
        </div>
        <div class="perm-result hidden" id="result-${item.id}"></div>
      </article>
    `;
  }

  attachEvents() {
    // 1. Like buttons
    this.container.querySelectorAll('.like-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const post = this.posts.find(p => p.id === btn.dataset.id);
        if (!this.riskEngine.markInteracted(`like-${post.id}`)) return;
        btn.classList.add('active');
        btn.textContent = '❤️ 已讚好';
        this.riskEngine.recordEvent(
          `[主動互動] 讚好「${post.author}」→ 推斷興趣：${post.interestTag}`,
          post.riskPoints,
          post.interestTag,
          'normal'
        );
        this.onUpdate();
      });
    });

    // 2. Share buttons
    this.container.querySelectorAll('.share-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const post = this.posts.find(p => p.id === btn.dataset.id);
        if (!this.riskEngine.markInteracted(`share-${post.id}`)) return;
        btn.textContent = '✅ 已分享';
        this.riskEngine.recordEvent(
          `[社交行為] 分享「${post.author}」→ 紀錄你嘅社交圈偏好`,
          8,
          '社交分享行為',
          'normal'
        );
        this.onUpdate();
      });
    });

    // 3. Quick Comment buttons
    this.container.querySelectorAll('.comment-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        const post = this.posts.find(p => p.id === btn.dataset.id);
        const comment = post.comments[Number(btn.dataset.cidx)];
        if (!this.riskEngine.markInteracted(`comment-${post.id}-${btn.dataset.cidx}`)) return;
        btn.disabled = true;
        btn.style.opacity = '0.5';
        this.riskEngine.recordEvent(
          `[留言分析] 「${comment.text}」→ AI 推斷：${comment.inferredTag}`,
          comment.points,
          comment.inferredTag,
          comment.points >= 15 ? 'high' : 'normal'
        );
        this.onUpdate();
      });
    });

    // 4. Dwell-time (Hover > 2.5s) tracking
    this.container.querySelectorAll('.post-card[data-post-id]').forEach(card => {
      const id = card.dataset.postId;
      const post = this.posts.find(p => p.id === id);

      card.addEventListener('mouseenter', () => {
        if (this.riskEngine.interactedIds.has(`dwell-${id}`)) return;
        this.dwellTimers[id] = setTimeout(() => {
          if (this.riskEngine.markInteracted(`dwell-${id}`)) {
            this.riskEngine.recordEvent(
              `[停留時間] 喺「${post.author}」停留超過 2.5 秒 → 推斷興趣：${post.interestTag}`,
              post.dwellPoints,
              post.interestTag,
              'normal'
            );
            this.onUpdate();
          }
        }, 2500);
      });

      card.addEventListener('mouseleave', () => {
        clearTimeout(this.dwellTimers[id]);
      });
    });

    // 5. Permission Allow / Deny buttons
    this.container.querySelectorAll('.btn-allow, .btn-deny').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = this.posts.find(p => p.id === btn.dataset.id);
        if (!this.riskEngine.markInteracted(`perm-${item.id}`)) return;

        const isAllow = btn.classList.contains('btn-allow');
        const resultEl = document.getElementById(`result-${item.id}`);
        const card = btn.closest('.permission-card');
        card.querySelectorAll('button').forEach(b => (b.disabled = true));

        if (isAllow) {
          this.riskEngine.recordEvent(`[權限洩露] ${item.allowLog}`, item.allowPoints, item.allowTag, 'high');
          resultEl.textContent = `⚠️ 你選擇咗允許：${item.allowTag} 已被收集！`;
          resultEl.style.color = '#dc2626';
        } else {
          this.riskEngine.recordEvent(`[私隱防禦] ${item.denyLog}`, 0, null, 'safe');
          resultEl.textContent = `🛡️ 做得好！你保護咗自己嘅個人私隱。`;
          resultEl.style.color = '#059669';
        }
        resultEl.classList.remove('hidden');
        this.onUpdate();
      });
    });
  }
}
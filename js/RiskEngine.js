class RiskEngine {
  constructor() {
    this.reset();
  }

  reset() {
    this.score = 0;
    this.logs = [];
    this.tags = new Set();
    this.interactedIds = new Set();
  }

  recordEvent(message, points = 0, tag = null, level = 'normal') {
    this.score = Math.min(100, Math.max(0, this.score + points));
    const now = new Date().toLocaleTimeString('zh-HK', { hour12: false });
    this.logs.unshift({ time: now, message, level });
    if (tag) {
      this.tags.add(tag);
    }
  }

  markInteracted(key) {
    if (this.interactedIds.has(key)) return false;
    this.interactedIds.add(key);
    return true;
  }

  getGradeInfo() {
    if (this.score <= 15) return { grade: 'S', label: '私隱守護大師', color: '#10b981' };
    if (this.score <= 35) return { grade: 'A', label: '安全意識良好', color: '#3b82f6' };
    if (this.score <= 60) return { grade: 'B', label: '輕度洩露風險', color: '#f59e0b' };
    if (this.score <= 80) return { grade: 'C', label: '私隱高度曝光', color: '#f97316' };
    return { grade: 'D', label: '極度危險！', color: '#ef4444' };
  }
}
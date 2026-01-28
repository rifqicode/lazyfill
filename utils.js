const UTILS = {
  showFillNotification(count) {
    const existing = document.getElementById('lazyfill-notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.id = 'lazyfill-notification';
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #5B9BD5;
      color: white;
      padding: 16px 24px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      z-index: 999999;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      font-size: 14px;
      font-weight: 500;
      animation: lazyfill-slideIn 0.3s ease-out;
    `;
    
    notification.textContent = `⚡ Filled ${count} field${count !== 1 ? 's' : ''}`;
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
      @keyframes lazyfill-slideIn {
        from {
          transform: translateX(400px);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
      @keyframes lazyfill-slideOut {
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
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
      notification.style.animation = 'lazyfill-slideOut 0.3s ease-out';
      setTimeout(() => {
        notification.remove();
        style.remove();
      }, 300);
    }, 3000);
  },

  generateRandomWord() {
    // Lorem ipsum words - mix of short and long
    const loremWords = [
      // Short words
      'ad', 'at', 'de', 'ea', 'et', 'ex', 'id', 'in', 'is', 'ne', 'si', 'ut',
      'quo', 'sed', 'qui', 'vel', 'nam', 'per', 'nec', 'non', 'sed', 'aut',
      // Medium words
      'amet', 'elit', 'enim', 'esse', 'hic', 'modo', 'unde', 'quis', 'sint',
      'dolor', 'ipsum', 'lorem', 'magna', 'minim', 'nisi', 'quid', 'sunt',
      'aliqua', 'commodo', 'labore', 'nostrud', 'tempor', 'veniam', 'culpa',
      'deserunt', 'eiusmod', 'fugiat', 'irure', 'mollit', 'nulla', 'occaecat',
      'officia', 'pariatur', 'proident', 'ullamco', 'velit', 'voluptate',
      // Long words
      'adipiscing', 'aliquip', 'cillum', 'consectetur', 'consequat', 'cupidatat',
      'dolore', 'excepteur', 'exercitation', 'incididunt', 'laboris', 'reprehenderit',
      'ullamco', 'duis', 'sunt', 'aute', 'aliquip', 'voluptate', 'consequat'
    ];
    
    const word = loremWords[Math.floor(Math.random() * loremWords.length)];
    return word.charAt(0).toUpperCase() + word.slice(1);
  },

  generateRandomDate() {
    const now = new Date();
    const start = new Date(now.getFullYear() - 1, 0, 1);
    const end = new Date(now.getFullYear() + 1, 11, 31);
    const randomDate = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
    return randomDate.toISOString().split('T')[0]; // Format: YYYY-MM-DD
  },

  generateRandomNumber(min = 1, max = 100) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  },

  generateRandomEmail() {
    const domains = ['gmail.com', 'yahoo.com', 'test.com', 'example.com'];
    const randomWord = this.generateRandomWord().toLowerCase();
    const randomDomain = domains[Math.floor(Math.random() * domains.length)];
    return `${randomWord}${this.generateRandomNumber(1, 999)}@${randomDomain}`;
  },

  generateRandomUrl() {
    const protocols = ['https://'];
    const domains = ['example.com', 'test.com', 'demo.org', 'sample.net'];
    const randomDomain = domains[Math.floor(Math.random() * domains.length)];
    return `${protocols[0]}www.${randomDomain}`;
  },

  addVisualFeedback(element) {
    element.style.transition = 'background-color 0.3s';
    element.style.backgroundColor = '#E3F2FD';
    setTimeout(() => {
      element.style.backgroundColor = '';
    }, 1000);
  }
}


if (typeof module !== 'undefined' && module.exports) {
  module.exports = UTILS;
}

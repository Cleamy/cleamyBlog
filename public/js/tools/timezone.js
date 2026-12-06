(function () {
  window.__toolInit = window.__toolInit || {};
  window.__toolInit['timezone'] = function (root) {
    root.textContent = '';
    const cities = [
      ['北京 / 上海', 'Asia/Shanghai'],
      ['东京', 'Asia/Tokyo'],
      ['首尔', 'Asia/Seoul'],
      ['新加坡', 'Asia/Singapore'],
      ['迪拜', 'Asia/Dubai'],
      ['莫斯科', 'Europe/Moscow'],
      ['伦敦', 'Europe/London'],
      ['巴黎 / 柏林', 'Europe/Paris'],
      ['纽约', 'America/New_York'],
      ['芝加哥', 'America/Chicago'],
      ['洛杉矶', 'America/Los_Angeles'],
      ['悉尼', 'Australia/Sydney'],
    ];
    const out = document.createElement('pre');
    out.className = 'tool-output';
    const render = () => {
      const now = new Date();
      out.textContent = cities.map(([name, tz]) => {
        const time = now.toLocaleTimeString('zh-CN', { timeZone: tz, hour: '2-digit', minute: '2-digit' });
        const date = now.toLocaleDateString('zh-CN', { timeZone: tz, month: '2-digit', day: '2-digit' });
        return `${name.padEnd(10, '　')} ${date} ${time}`;
      }).join('\n');
    };
    render();
    setInterval(render, 30000);
    root.append(out);
  };
})();

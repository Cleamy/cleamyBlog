/**
 * 单词学习状态存储（纯 localStorage，无依赖）。
 * 由文章页（VocabEnhance）、复习页、统计页共用。
 *
 * 键约定：
 *   vocab:<slug>          string[]                已掌握的单词
 *   vocab-review:<slug>   { [word]: {level,due} } 生词本，due 为到期时间戳
 *   vocab-log:<YYYY-MM-DD> number                 当天学习动作次数
 *   vocab-streak          { last, days }          连续打卡
 */
(function (global) {
  'use strict';

  var MASTERED_PREFIX = 'vocab:';
  var REVIEW_PREFIX = 'vocab-review:';
  var LOG_PREFIX = 'vocab-log:';
  var STREAK_KEY = 'vocab-streak';

  var MINUTE = 60 * 1000;
  var HOUR = 60 * MINUTE;
  var DAY = 24 * HOUR;
  // 间隔重复：认识一次就往后推一档
  var INTERVALS = [1, 2, 4, 7, 15];

  function read(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  function pad(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function dateKey(time) {
    var d = time ? new Date(time) : new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }

  function yesterdayKey() {
    return dateKey(Date.now() - DAY);
  }

  // ——— 已掌握 ———
  function getMastered(slug) {
    var list = read(MASTERED_PREFIX + slug, []);
    return Array.isArray(list) ? list : [];
  }

  function setMastered(slug, words) {
    write(MASTERED_PREFIX + slug, words);
  }

  function isMastered(slug, word) {
    return getMastered(slug).indexOf(word) !== -1;
  }

  /** 返回切换后的状态：true = 已掌握 */
  function toggleMastered(slug, word) {
    var words = getMastered(slug);
    var at = words.indexOf(word);
    var on;
    if (at === -1) {
      words.push(word);
      on = true;
    } else {
      words.splice(at, 1);
      on = false;
    }
    setMastered(slug, words);
    if (on) removeReview(slug, word); // 掌握了就不必再复习
    log();
    return on;
  }

  // ——— 生词本 / 间隔重复 ———
  function getReview(slug) {
    var map = read(REVIEW_PREFIX + slug, {});
    return map && typeof map === 'object' && !Array.isArray(map) ? map : {};
  }

  function setReview(slug, map) {
    write(REVIEW_PREFIX + slug, map);
  }

  function removeReview(slug, word) {
    var map = getReview(slug);
    if (map[word]) {
      delete map[word];
      setReview(slug, map);
    }
  }

  /** 加入生词本并立即到期；返回切换后的状态：true = 在生词本里 */
  function toggleReview(slug, word) {
    var map = getReview(slug);
    var on;
    if (map[word]) {
      delete map[word];
      on = false;
    } else {
      map[word] = { level: 0, due: Date.now() };
      on = true;
    }
    setReview(slug, map);
    if (on) {
      // 进了生词本就不能算已掌握
      var words = getMastered(slug).filter(function (w) { return w !== word; });
      setMastered(slug, words);
    }
    log();
    return on;
  }

  /** grade: 'again' | 'hard' | 'good' */
  function grade(slug, word, g) {
    var map = getReview(slug);
    var item = map[word] || { level: 0, due: Date.now() };
    var now = Date.now();
    if (g === 'good') {
      item.level = Math.min(item.level + 1, INTERVALS.length);
      item.due = now + INTERVALS[item.level - 1] * DAY;
    } else if (g === 'hard') {
      item.due = now + 12 * HOUR;
    } else {
      item.level = 0;
      item.due = now + 10 * MINUTE;
    }
    map[word] = item;
    setReview(slug, map);
    log();
    return item;
  }

  function allReview() {
    var out = [];
    for (var i = 0; i < localStorage.length; i++) {
      var key = localStorage.key(i);
      if (key && key.indexOf(REVIEW_PREFIX) === 0) {
        var slug = key.slice(REVIEW_PREFIX.length);
        var map = getReview(slug);
        if (Object.keys(map).length) out.push({ slug: slug, map: map });
      }
    }
    return out;
  }

  function allMastered() {
    var out = [];
    for (var i = 0; i < localStorage.length; i++) {
      var key = localStorage.key(i);
      if (key && key.indexOf(MASTERED_PREFIX) === 0) {
        var slug = key.slice(MASTERED_PREFIX.length);
        if (!slug || slug.indexOf('/') === 0) continue; // 跳过旧版按 pathname 存的键
        var words = getMastered(slug);
        if (words.length) out.push({ slug: slug, words: words });
      }
    }
    return out;
  }

  /** 到期的复习项：[{slug, word, level, due}]，按到期时间排序 */
  function dueList(now) {
    var t = now || Date.now();
    var out = [];
    allReview().forEach(function (entry) {
      Object.keys(entry.map).forEach(function (word) {
        var item = entry.map[word];
        if (item && item.due <= t) {
          out.push({ slug: entry.slug, word: word, level: item.level || 0, due: item.due });
        }
      });
    });
    return out.sort(function (a, b) { return a.due - b.due; });
  }

  // ——— 打卡 ———
  function log(count) {
    var n = count || 1;
    var today = dateKey();
    write(LOG_PREFIX + today, getLog(today) + n);

    var streak = read(STREAK_KEY, { last: '', days: 0 });
    if (streak.last !== today) {
      streak.days = streak.last === yesterdayKey() ? (streak.days || 0) + 1 : 1;
      streak.last = today;
      write(STREAK_KEY, streak);
    }
  }

  function getLog(date) {
    var v = read(LOG_PREFIX + date, 0);
    return typeof v === 'number' ? v : 0;
  }

  function getStreak() {
    var streak = read(STREAK_KEY, { last: '', days: 0 });
    if (!streak.last) return { last: '', days: 0, today: false };
    if (streak.last === dateKey()) return { last: streak.last, days: streak.days || 0, today: true };
    // 昨天没打卡就断了
    if (streak.last === yesterdayKey()) return { last: streak.last, days: streak.days || 0, today: false };
    return { last: streak.last, days: 0, today: false };
  }

  /** 最近 n 天的学习次数：[{date, count}]，从早到晚 */
  function recentLogs(n) {
    var out = [];
    for (var i = n - 1; i >= 0; i--) {
      var key = dateKey(Date.now() - i * DAY);
      out.push({ date: key, count: getLog(key) });
    }
    return out;
  }

  /** 旧版按 pathname 存的进度迁移到 slug 键（一次性，保留原键不动） */
  function migrate(pathname, slug) {
    if (!pathname || !slug || pathname === slug) return;
    var old = read(MASTERED_PREFIX + pathname, null);
    if (!Array.isArray(old) || !old.length) return;
    var current = getMastered(slug);
    var merged = current.slice();
    old.forEach(function (w) {
      if (merged.indexOf(w) === -1) merged.push(w);
    });
    if (merged.length !== current.length) setMastered(slug, merged);
  }

  function clearAll() {
    var keys = [];
    for (var i = 0; i < localStorage.length; i++) {
      var key = localStorage.key(i);
      if (key && (key.indexOf(MASTERED_PREFIX) === 0 || key.indexOf(REVIEW_PREFIX) === 0 ||
          key.indexOf(LOG_PREFIX) === 0 || key === STREAK_KEY)) {
        keys.push(key);
      }
    }
    keys.forEach(function (k) { localStorage.removeItem(k); });
  }

  global.VocabStore = {
    INTERVALS: INTERVALS,
    getMastered: getMastered,
    setMastered: setMastered,
    isMastered: isMastered,
    toggleMastered: toggleMastered,
    getReview: getReview,
    setReview: setReview,
    toggleReview: toggleReview,
    grade: grade,
    allReview: allReview,
    allMastered: allMastered,
    dueList: dueList,
    log: log,
    getLog: getLog,
    getStreak: getStreak,
    recentLogs: recentLogs,
    migrate: migrate,
    clearAll: clearAll,
  };
})(window);

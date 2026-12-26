import { extraCourses } from './tracks/index.js';

const enabled = document.querySelector('meta[name="web-foundations-managed"]') !== null;
const pages = document.querySelector('meta[name="wf-pages-api"]') !== null;
const transport = pages ? () => import('./admin/assets/pages-session.js') : null;

function accessUrl() {
  return '/learn/access?return=' + encodeURIComponent('/learn/' + location.hash);
}

async function request(url, options) {
  const client = transport ? await transport() : null;
  const response = await (client?.pagesFetch ?? fetch)(url, { signal: AbortSignal.timeout(8000), ...options });
  if (response.status === 401 || response.status === 409) {
    if (client) await client.pagesAccess();
    else location.replace(accessUrl());
    throw new DOMException('Phiên học đã thay đổi.', 'AbortError');
  }
  if (!response.ok) throw Object.assign(new Error('Không kết nối được hệ thống học tập.'), { status: response.status });
  return response.json();
}

export async function managedAccount() {
  if (!enabled) return null;
  let data;
  try {
    data = await request('/api/learner/progress');
  } catch (error) {
    if (error.name === 'AbortError') return new Promise(() => {});
    const main = document.querySelector('#main');
    const message = document.createElement('p');
    message.textContent = 'Không tải được tài khoản học viên. ';
    const retry = document.createElement('a');
    retry.href = location.href;
    retry.textContent = 'Tải lại trang';
    message.append(retry);
    main.replaceChildren(message);
    throw new Error('Không tải được tài khoản học viên.');
  }
  const known = new Map(Object.entries(data.scores));
  const queued = new Map();
  const addedTracks = new Set(extraCourses.map(course => course.id));
  const localTracks = new Set();
  const trackOf = key => key.split('/')[0];

  function keepLocal(track) {
    localTracks.add(track);
    for (const key of queued.keys()) {
      if (trackOf(key) === track) queued.delete(key);
    }
    if (pendingView && trackOf(pendingView) === track) pendingView = null;
  }
  let pendingView;
  let running;
  let retryTimer;
  let delay = 2_000;
  let logoutPending = false;
  const status = document.querySelector('#account-sync');

  function post(url, payload) {
    return request(url, {
      method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, profile: data.profile }),
    });
  }

  function flush() {
    clearTimeout(retryTimer);
    if (running) return running;
    if (!queued.size && !pendingView) return Promise.resolve(true);
    running = (async () => {
      try {
        status.textContent = 'Đang đồng bộ điểm và hoạt động…';
        while (queued.size || pendingView) {
          const batches = new Map();
          for (const [key, value] of queued) {
            const track = trackOf(key);
            const group = addedTracks.has(track) ? track : '';
            const items = batches.get(group) ?? [];
            items.push({ key, value });
            batches.set(group, items);
          }
          for (const [track, scores] of batches) {
            try {
              await post('/api/learner/progress', { scores });
            } catch (error) {
              if (!track || error.status !== 400) throw error;
              keepLocal(track);
              continue;
            }
            for (const { key, value } of scores) {
              known.set(key, value);
              if (queued.get(key) === value) queued.delete(key);
            }
          }
          if (pendingView) {
            const step = pendingView;
            try {
              await post('/api/learner/activity', { step });
            } catch (error) {
              const track = trackOf(step);
              if (!addedTracks.has(track) || error.status !== 400) throw error;
              keepLocal(track);
            }
            if (pendingView === step) pendingView = null;
          }
        }
        status.textContent = localTracks.size
          ? 'Tiến độ ở giáo trình mới được lưu trên thiết bị này trong khi danh mục máy chủ chờ cập nhật.'
          : 'Điểm và hoạt động đã được đồng bộ.';
        delay = 2_000;
        return true;
      } catch {
        status.textContent = 'Chưa đồng bộ được. Kết quả trên thiết bị này sẽ được gửi lại khi có kết nối.';
        if (!logoutPending) retryTimer = setTimeout(flush, delay);
        delay = Math.min(delay * 2, 60_000);
        return false;
      } finally {
        running = null;
      }
    })();
    return running;
  }

  window.addEventListener('online', flush);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') flush();
  });

  return {
    user: data.user,
    scores: data.scores,
    storageId: data.profile,
    flush,
    save(key, value) {
      if (localTracks.has(trackOf(key))) return;
      const best = queued.get(key) ?? known.get(key) ?? -1;
      if (value > best) queued.set(key, value);
    },
    visit(step) {
      if (localTracks.has(trackOf(step))) return;
      pendingView = step;
      flush();
    },
    async logout() {
      logoutPending = true;
      try {
        await flush();
        await post('/api/auth/learner/logout', {});
        if (transport) await (await transport()).pagesAccess();
        else location.replace('/learn/access');
      } finally {
        logoutPending = false;
      }
    },
  };
}

/* NextKDE 0.2.0 — behaviour
   • bilingual copy for the whole page
   • highlight carousel: video progress, keyboard, swipe, autoplay with pause
   • install command copy, staggered reveal
*/

/* ------------------------------------------------------------------ */
/* English dictionary, keyed by data-i18n                              */
/* ------------------------------------------------------------------ */
const en = {
  skip: 'Skip to main content',
  navLabel: 'Main navigation',
  dotsLabel: 'Choose a slide',
  navNew: 'What’s new', navDesign: 'Design', navApps: 'Apps', navMore: 'More', navCompat: 'Compatibility',
  getNext: 'Get NextKDE',
  navDesktop: 'Desktop', navDevelopers: 'Developers', navReleases: 'Releases',
  navMenu: 'Main menu',
  highlightsTitle: 'Explore what’s new for NextKDE.',
  clipDock: 'Dock. Icons rise to meet your pointer.',
  clipControl: 'Control Center. Adjust brightness and volume right from the top bar.',
  clipLauncher: 'Launcher. Find an app as you type.',
  clipFullscreen: 'Full Screen. Flip through pages of apps.',
  clipWidgets: 'Widgets. Add a music widget and drag a corner to resize it.',
  clipStage: 'Stage Manager. Switch windows from the sidebar.',
  clipPreview: 'Wallpaper Preview. Try a new background before you apply it.',
  clipSpatial: 'Spatial Wallpaper. Move your pointer to see the depth.',
  themesTitle: 'One desktop. <span>Two distinct looks.</span>',
  themesLead: 'Choose the clarity of Liquid Glass or the expressive colors of Material Design.',
  themeModes: 'Comparison view', themeSettings: 'Settings', themeGlass: 'Liquid Glass',
  themeSlider: 'Liquid Glass on the left, Material Design on the right',
  themeHint: 'Drag to compare', centerThemes: 'Center the divider',
  showGlass: 'Show only Liquid Glass', showMaterial: 'Show only Material Design',
  appsEyebrow: 'NextKDE apps',
  appsTitle: 'Everyday essentials, close at hand.',
  suitePrev: 'Previous slide', suiteNext: 'Next slide',
  suiteNotes: 'NextNotes', suiteNotesCopy: 'Turn note headings into slides and present right from your notebook.',
  suitePhotos: 'NkPhotos (in development)', suitePhotosCopy: 'Browse by date or gather favourite moments in albums.',
  suiteMusic: 'KMusic', suiteMusicCopy: 'Find your local library and online playlists side by side.',
  suiteCalendar: 'Calendar', suiteCalendarCopy: 'See the whole month at a glance.',
  suiteTodo: 'Reminders in Calendar', suiteTodoCopy: 'Set reminders and see what’s left to do today.',
  suiteCalculator: 'Calculator', suiteCalculatorCopy: 'Make a quick calculation.',
  suiteWeather: 'Weather', suiteWeatherCopy: 'Check the next few hours or plan a trip with the ten-day forecast.',
  suiteMail: 'NkMail', suiteMailCopy: 'Read mail from all your accounts in one inbox.',
  suiteShot: 'NkShot (prototype)', suiteShotCopy: 'Capture a region, mark it up or extract the text.',
  moreTitle: 'And so much more.',
  m1Title: 'Dock companions.', m1Copy: 'Let a little cat peek out of the Dock and remind you to stretch with a message you write.',
  m2Title: 'Clipboard history.', m2Copy: 'Press Meta+V to find copied text and images. Pinned items stay when you clear the history.',
  m3Title: 'Per-app volume.', m3Copy: 'Turn down your browser during a call without lowering the volume of the conversation.',
  m4Title: 'Desktop files.', m4Copy: 'Paste a screenshot on the desktop with Ctrl+V to save a PNG. Mark folders with colours and emoji.',
  m5Title: 'Workspace overview.', m5Copy: 'Press Meta+Tab to see your virtual desktops, then switch to a window or close it right there.',
  m6Title: 'Screen time.', m6Copy: 'See which apps you use most today and explore your habits over the past 60 days on a heat map.',
  m7Title: 'Quick Search.', m7Copy: 'Use Tab to switch your search between windows, apps and the clipboard.',
  m8Title: 'Multiple displays.', m8Copy: 'Each display remembers its widget layout. Group desktop icons by category and search within a group.',
  m9Title: 'Music and lyrics.', m9Copy: 'The desktop record takes its colours from the album art. Skip tracks in the Dock and sing along when lyrics are available.',
  compatPanelTitle: 'NextKDE 0.2.0<br>system requirements',
  compatLead: 'Native plugins require matching KWin development packages. Dependencies and installation steps vary by distribution. See the release notes for tested configurations.',
  recipeTag: 'Dependency list', testedTag: 'Upgrade tested in a VM', communityTag: 'Community guide', flakeTag: 'Flake',
  readGuide: 'Read the installation guide', browseReleases: 'View release notes',
  setupNav: 'Install and update', setupTitle: 'Install and update.',
  installTitle: 'Start in Terminal.', terminalTitle: 'Terminal · Install demo', copy: 'Copy', replay: 'Replay',
  installNote: 'Install the dependencies in the guide, then paste these commands into your terminal. Once the checks pass, NextKDE installs and starts. Log out and back in to load KWin effects.',
  updateTitle: 'Update in Settings.',
  updateCopy: 'Installed with kosctl? Open Settings → About, choose Stable or Canary, then click Check for updates. Once confirmed, the update continues even if you close Settings.',
  updateAlt: 'Settings → About, with the update channel and Check for updates on the right',
  zoomIn: 'Zoom in on updates', zoomOut: 'Show full screenshot',
  devTitle: 'Developer documentation.',
  devCopy: 'Start with a QML clock, build widgets for the desktop and Dock, or publish a Flatpak app in the NextKDE catalog.',
  devDocs: 'Documentation', devSource: 'Source',
  devArchitecture: 'Architecture',
  devProjectArchitecture: 'Project architecture',
  devPlatform: 'Platform services and IPC',
  devData: 'Data service',
  devAppearanceArchitecture: 'Appearance',
  devWindow: 'Window appearance',
  devDockArchitecture: 'Dock architecture',
  devDesktopIcons: 'Desktop icons',
  devDepthEngine: 'Depth engine',
  devWidgets: 'Widgets and themes',
  devGettingStarted: 'Build a clock widget',
  devWidgetExamples: 'Clock and music examples',
  devWidgetSDK: 'Widget SDK (Chinese)',
  devDockWidgetSDK: 'Dock Widget SDK (Chinese)',
  devWidgetSubmit: 'Submit a widget',
  devnextkdeAppDemo: 'QML interface demos',
  devThemePack: 'Wallpaper theme packs',
  devPublish: 'Apps and publishing',
  devREADME: 'Submit a Flatpak app',
  devRELEASECONTRACT: 'Release manifest',
  devQtRuntime: 'Qt packaging',
  devNative: 'Native bundle format',
  devSigned: 'Signed catalog and updates',
  devIndependent: 'Standalone apps and data',
  devappCatalog: 'App and plugin catalog',
  devContribute: 'Contribute',
  devPROJECTCONTEXT: 'Project context',
  devDevelopment: 'Development guide',
  devLocal: 'Local development mode',
  devPerformance: 'GPU diagnostics (Chinese)',
  devCONTRIBUTING: 'Contributing',
  devReleasing: 'Release process',
  devRollback: 'Backups and rollback',
  getTitle: 'Begin with your<br>next login.',
  getCopy: 'Updates are free, the source is open, GPLv3. Prepare the dependencies for your distribution, then follow the guide.',
  installNow: 'Read the installation guide', getSource: 'Get it on GitHub',
  footerCopy: 'Made for KDE Plasma. Built by the open-source community.',
  fExplore: 'Explore', fProject: 'Project', fApps: 'Apps', fSupport: 'Support',
  fReleases: 'Releases', fFeedback: 'Feedback', fLicense: 'License (GPLv3)',
  fCalendar: 'Calendar', fWeather: 'Weather', fAllApps: 'All apps', fInstallApps: 'Install standalone apps',
  fGuide: 'Installation guide', fOtherGuide: '中文指南',
  fMaintenance: 'Update and uninstall', fKwin: 'Rebuild KWin plugins',
  fWallpaper: 'Wallpaper only after install (Chinese)',
  footerNote: 'NextKDE is a community desktop project for KDE Plasma, not affiliated with KDE e.V. Spatial wallpaper, Stage and Live Stage thumbnails are features you enable by hand.',
  pageViews: 'Page views',
  footerLegal: 'GPLv3 · Upstream attribution retained'
};

/* Language follows the operating system, using the same policy as the
   desktop itself (shared/qml/i18n/SystemLanguage.mjs): only the primary UI
   language counts — zh / zh-* → Chinese, everything else → English. An
   explicit switch is remembered, so returning visitors keep their choice. */
const LANGUAGE_KEY = 'nextkde-site-language';

function systemLanguage() {
  const list = navigator.languages?.length ? navigator.languages : [navigator.language];
  const primary = String(list?.[0] || '').toLowerCase().replace(/_/g, '-');
  return primary === 'zh' || primary.startsWith('zh-') ? 'zh' : 'en';
}

function storedLanguage() {
  try {
    const saved = localStorage.getItem(LANGUAGE_KEY);
    return saved === 'zh' || saved === 'en' ? saved : null;
  } catch {
    return null;
  }
}

function rememberLanguage(next) {
  try { localStorage.setItem(LANGUAGE_KEY, next); } catch { /* private mode */ }
}

let language = storedLanguage() ?? systemLanguage();
document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';

/* Source strings are the Chinese markup; English comes from the dictionary */
const originals = new Map(
  [...document.querySelectorAll('[data-i18n]')].map(el => [el, el.innerHTML])
);
const originalAria = new Map(
  [...document.querySelectorAll('[data-i18n-aria]')].map(el => [el, el.getAttribute('aria-label')])
);
const originalAlt = new Map(
  [...document.querySelectorAll('[data-i18n-alt]')].map(el => [el, el.getAttribute('alt')])
);

/* ------------------------------------------------------------------ */
/* Elements                                                            */
/* ------------------------------------------------------------------ */
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

const zh = () => language === 'zh';

/* ------------------------------------------------------------------ */
/* Carousel                                                            */
/* ------------------------------------------------------------------ */
const reel = document.querySelector('.reel');
const clips = [...reel.querySelectorAll('.clip')];
const videos = clips.map(clip => clip.querySelector('video'));
const controls = document.querySelector('.reel-controls');
const toggle = controls.querySelector('.reel-toggle');
const dots = clips.map((_, i) => {
  const dot = document.createElement('button');
  dot.className = 'dot';
  dot.addEventListener('click', () => goTo(i));
  controls.querySelector('.dots').append(dot);
  return dot;
});
let current = 0;
let playing = !reducedMotion.matches;
let visible = false;
let moving = false;
let drag = null;
let settleTimer;
let frame;

function labelReel() {
  dots.forEach((dot, i) => {
    const caption = clips[i].querySelector('figcaption').textContent;
    dot.setAttribute('aria-label', `${i + 1} / ${clips.length} · ${caption}`);
  });
  toggle.classList.toggle('playing', playing);
  toggle.setAttribute('aria-label', playing ? (zh() ? '暂停视频' : 'Pause videos') : (zh() ? '播放视频' : 'Play videos'));
}

function progress() {
  const video = videos[current];
  const fraction = video.currentTime / video.duration || 0;
  dots[current].style.setProperty('--progress', `${fraction * 100}%`);
  if (!video.paused) frame = requestAnimationFrame(progress);
}

function syncPlayback() {
  cancelAnimationFrame(frame);
  const video = videos[current];
  if (!playing || moving || drag || !visible || document.hidden) {
    video.pause();
    return;
  }
  if (!video.hasAttribute('src')) video.src = video.dataset.src;
  video.play().then(() => {
    if (video === videos[current]) {
      cancelAnimationFrame(frame);
      progress();
    }
  }).catch(error => {
    if (video !== videos[current] || error.name === 'AbortError') return;
    playing = false;
    labelReel();
  });
}

function selectClip(index) {
  if (index !== current) {
    const previous = videos[current];
    previous.pause();
    // Restore its poster and release the decoder when leaving a clip.
    if (previous.hasAttribute('src')) {
      previous.removeAttribute('src');
      previous.load();
    }
    dots[current].removeAttribute('aria-current');
    dots[current].style.removeProperty('--progress');
    current = index;
  }
  dots[current].setAttribute('aria-current', 'true');
  syncPlayback();
}

// Read the actual distance, including the gap and the phone's extra peek.
function stride() {
  return clips[1].getBoundingClientRect().left - clips[0].getBoundingClientRect().left;
}
function nearest(position) {
  return Math.max(0, Math.min(clips.length - 1, Math.round(position / stride())));
}
function settle() {
  if (drag) return;
  clearTimeout(settleTimer);
  moving = false;
  selectClip(nearest(reel.scrollLeft));
}
function goTo(index) {
  const left = stride() * index;
  if (reducedMotion.matches || Math.abs(reel.scrollLeft - left) < 1) {
    reel.scrollTo({left, behavior: 'instant'});
    settle();
    return;
  }
  reel.scrollTo({left, behavior: 'smooth'});
}
reel.addEventListener('scroll', () => {
  if (!moving) {
    moving = true;
    syncPlayback();
  }
  clearTimeout(settleTimer);
  settleTimer = setTimeout(settle, 140);
}, { passive: true });
reel.addEventListener('scrollend', settle);

videos.forEach((video, index) => {
  video.addEventListener('ended', () => {
    if (index !== current || !playing) return;
    if (index + 1 < videos.length) goTo(index + 1);
    else {
      playing = false;
      labelReel();
    }
  });
});
toggle.addEventListener('click', () => {
  playing = !playing;
  labelReel();
  if (playing && videos[current].ended) goTo(0);
  else syncPlayback();
});
reducedMotion.addEventListener('change', () => {
  if (!reducedMotion.matches) return;
  playing = false;
  labelReel();
  syncPlayback();
});
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting && entry.intersectionRatio >= .25;
  syncPlayback();
}, {threshold: .25}).observe(reel);
document.addEventListener('visibilitychange', syncPlayback);

// Touch and trackpads use native inertia. Only synthesize drag for a mouse.
reel.addEventListener('pointerdown', event => {
  if (event.pointerType !== 'mouse' || event.button !== 0) return;
  drag = {id: event.pointerId, x: event.clientX, left: reel.scrollLeft,
    lastX: event.clientX, time: event.timeStamp, velocity: 0, target: event.target.closest('.clip')};
  reel.setPointerCapture(event.pointerId);
  reel.classList.add('dragging');
  reel.scrollTo({left: drag.left, behavior: 'instant'});
  syncPlayback();
});
reel.addEventListener('pointermove', event => {
  if (event.pointerId !== drag?.id) return;
  const elapsed = event.timeStamp - drag.time;
  if (elapsed > 0) drag.velocity = (drag.lastX - event.clientX) / elapsed;
  drag.time = event.timeStamp;
  drag.lastX = event.clientX;
  reel.scrollLeft = drag.left + drag.x - event.clientX;
});
reel.addEventListener('lostpointercapture', event => {
  if (event.pointerId !== drag?.id) return;
  const tap = Math.abs(drag.x - drag.lastX) < 6 && drag.target;
  const momentum = event.timeStamp - drag.time < 80 ? drag.velocity * 200 : 0;
  const index = tap ? clips.indexOf(drag.target) : nearest(reel.scrollLeft + momentum);
  drag = null;
  reel.classList.remove('dragging');
  goTo(index);
});
document.querySelector('.highlights').addEventListener('keydown', event => {
  const index = {ArrowLeft: Math.max(0, current - 1), ArrowRight: Math.min(current + 1, clips.length - 1),
    Home: 0, End: clips.length - 1}[event.key];
  if (!Number.isInteger(index)) return;
  event.preventDefault();
  goTo(index);
  if (event.target.matches('.dot')) dots[index].focus({preventScroll: true});
});
controls.hidden = false;
const requestedClip = new URLSearchParams(location.search).get('clip');
const initialClip = clips.findIndex(clip => clip.dataset.clip === requestedClip);
if (initialClip >= 0) {
  videos[initialClip].loop = true;
  reel.scrollTo({left: stride() * initialClip, behavior: 'instant'});
}
selectClip(Math.max(0, initialClip));

// App windows share a height, so each slide has its own snap offset.
{
  const track = document.querySelector('.suite-track');
  const buttons = document.querySelector('.suite-controls');
  const [prev, next] = buttons.children;
  let pointer;
  function updateButtons() {
    prev.disabled = track.scrollLeft <= 1;
    next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 1;
  }
  function move(direction, position = track.scrollLeft) {
    const end = track.scrollWidth - track.clientWidth;
    const first = track.firstElementChild.offsetLeft;
    const stops = Array.from(track.children, item => Math.min(end, item.offsetLeft - first));
    const left = direction > 0 ? stops.find(x => x > position + 1) ?? end
      : direction < 0 ? stops.findLast(x => x < position - 1) ?? 0
      : stops.reduce((a, b) => Math.abs(a - position) < Math.abs(b - position) ? a : b);
    track.scrollTo({left, behavior: reducedMotion.matches ? 'instant' : 'smooth'});
  }
  prev.onclick = () => move(-1);
  next.onclick = () => move(1);
  track.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'Home') move(0, 0);
    else if (event.key === 'End') move(0, track.scrollWidth);
    else move(event.key === 'ArrowLeft' ? -1 : 1);
  });
  track.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || e.target.closest('a')) return;
    track.setPointerCapture(e.pointerId);
    track.classList.add('dragging');
    track.scrollTo({left: track.scrollLeft, behavior: 'instant'});
    pointer = {id: e.pointerId, start: track.scrollLeft + e.clientX, x: e.clientX, time: e.timeStamp, speed: 0};
  });
  track.addEventListener('pointermove', e => {
    if (e.pointerId !== pointer?.id) return;
    track.scrollLeft = pointer.start - e.clientX;
    pointer.speed = (pointer.x - e.clientX) / Math.max(1, e.timeStamp - pointer.time);
    pointer.time = e.timeStamp;
    pointer.x = e.clientX;
  });
  track.addEventListener('lostpointercapture', e => {
    if (e.pointerId !== pointer?.id) return;
    const momentum = e.timeStamp - pointer.time < 80 ? pointer.speed * 180 : 0;
    const target = track.scrollLeft + momentum;
    pointer = null;
    track.classList.remove('dragging');
    move(0, target);
  });
  track.addEventListener('scroll', updateButtons);
  new ResizeObserver(updateButtons).observe(track);
  buttons.hidden = false;
  updateButtons();
}

/* Theme comparison */
function initThemeComparison() {
  const section = document.querySelector('.themes');
  const stage = section.querySelector('.theme-stage');
  const modes = section.querySelectorAll('.theme-modes button');
  let split = 50;
  let pointer = null;
  let touchStart = null;
  let frame;
  let entrance;
  let observer;
  let sweeping = false;

  function describeSplit() {
    const percent = Math.round(split);
    stage.setAttribute('aria-valuenow', percent);
    stage.setAttribute('aria-valuetext', `${percent}% ${zh() ? '液态玻璃' : 'Liquid Glass'}, ${100 - percent}% Material Design`);
  }
  function setSplit(value) {
    split = Math.max(0, Math.min(100, value));
    stage.style.setProperty('--split', `${split}%`);
    describeSplit();
  }
  function stop() {
    observer?.disconnect();
    cancelAnimationFrame(frame);
    entrance?.cancel();
    sweeping = false;
  }
  function slideTo(target, duration, done) {
    const start = performance.now();
    const from = split;
    function tick(now) {
      const t = Math.max(0, Math.min(1, (now - start) / duration));
      setSplit(from + (target - from) * t * t * (3 - 2 * t));
      if (t < 1) frame = requestAnimationFrame(tick);
      else done?.();
    }
    frame = requestAnimationFrame(tick);
  }

  // Wait for both full-resolution desktops before revealing either edge.
  if (!reducedMotion.matches) {
    const images = [...stage.querySelectorAll('img:not(.theme-settings)')];
    observer = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting && sweeping) {
        stop();
        setSplit(50);
        return;
      }
      if (sweeping || entry.intersectionRatio < .4) return;
      sweeping = true;
      try {
        await Promise.all(images.map(image => image.decode()));
      } catch {
        stop();
        return;
      }
      if (!sweeping) return;
      entrance = stage.animate([{transform: 'scale(.975)'}, {transform: 'scale(1)'}],
        {duration: 1050, easing: 'cubic-bezier(.22,1,.36,1)'});
      slideTo(0, 550, () => slideTo(100, 2400, () => slideTo(50, 1150, stop)));
    }, {threshold: [0, .4]});
    observer.observe(stage);
  }
  reducedMotion.addEventListener('change', () => {
    if (sweeping) setSplit(50);
    stop();
  });
  for (const button of modes) {
    button.addEventListener('click', () => {
      if (section.dataset.view === button.dataset.view) return;
      if (sweeping) setSplit(50);
      stop();
      section.dataset.view = button.dataset.view;
      for (const mode of modes) mode.setAttribute('aria-pressed', String(mode === button));
    });
  }
  for (const button of section.querySelectorAll('[data-split]')) {
    button.addEventListener('click', () => {
      stop();
      const target = Number(button.dataset.split);
      if (reducedMotion.matches) setSplit(target);
      else slideTo(target, 420);
    });
  }
  function move(event) {
    if (event.pointerId !== pointer) return;
    // Let vertical page swipes pass through without moving the divider.
    if (touchStart !== null && event.type === 'pointermove' && Math.abs(event.clientX - touchStart) < 6) return;
    touchStart = null;
    stop();
    const rect = stage.getBoundingClientRect();
    setSplit(100 * (event.clientX - rect.left) / rect.width);
  }
  stage.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    pointer = event.pointerId;
    stage.setPointerCapture(pointer);
    if (event.pointerType === 'touch') touchStart = event.clientX;
    else move(event);
  });
  stage.addEventListener('pointermove', move);
  stage.addEventListener('pointerup', move);
  stage.addEventListener('lostpointercapture', () => { pointer = touchStart = null; });
  stage.addEventListener('keydown', event => {
    const step = event.shiftKey ? 10 : 2;
    const target = {ArrowLeft: split - step, ArrowRight: split + step,
      ArrowDown: split - step, ArrowUp: split + step, Home: 0, End: 100,
      PageUp: split + 10, PageDown: split - 10, Escape: 50}[event.key];
    if (!Number.isFinite(target)) return;
    event.preventDefault();
    stop();
    setSplit(Math.round(target));
  });
  return describeSplit;
}
const labelThemes = initThemeComparison();

/* Navigation */
const nav = document.querySelector('.nav');
const menu = nav.querySelector('.nav-menu');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  if (open) nav.querySelector('.nav-links a').focus();
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (nav.classList.contains('open') && !menu.contains(event.target)) setMenu(false);
});
nav.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
nav.addEventListener('focusout', event => {
  if (event.relatedTarget && !nav.contains(event.relatedTarget)) setMenu(false);
});

/* ------------------------------------------------------------------ */
/* Install command                                                     */
/* ------------------------------------------------------------------ */
// Animate a separate layer so the entire command stays available for copying.
const installCode = document.getElementById('install-code');
const typing = document.querySelector('.typing');
const replay = document.getElementById('replay');
let typingFrame;
function playInstall() {
  cancelAnimationFrame(typingFrame);
  const source = installCode.textContent;
  const start = performance.now();
  typing.hidden = false;
  typing.textContent = '';
  let index = 0;
  let due = 0;
  function type(now) {
    while (index < source.length && now - start >= due) {
      due += source[index++] === '\n' ? 240 : 19;
    }
    typing.textContent = source.slice(0, index);
    if (now - start < due + 320) typingFrame = requestAnimationFrame(type);
    else typing.hidden = true;
  }
  typingFrame = requestAnimationFrame(type);
}
const settingsDemo = document.querySelector('.settings-demo');
const zoomButton = document.getElementById('zoom-update');
function setDetail(expanded) {
  settingsDemo.classList.toggle('collapsed', !expanded);
  zoomButton.setAttribute('aria-expanded', String(expanded));
  zoomButton.textContent = expanded ? (zh() ? '查看原图' : en.zoomOut) : (zh() ? '放大更新选项' : en.zoomIn);
}
const walkthrough = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting || entry.intersectionRatio < .4) continue;
    walkthrough.unobserve(entry.target);
    if (entry.target === settingsDemo) setDetail(true);
    else playInstall();
  }
}, {threshold: .4});
const terminal = document.querySelector('.terminal');
function configureWalkthrough() {
  walkthrough.disconnect();
  cancelAnimationFrame(typingFrame);
  typing.hidden = true;
  setDetail(true);
  if (!reducedMotion.matches) {
    setDetail(false);
    walkthrough.observe(settingsDemo);
    walkthrough.observe(terminal);
  }
}
configureWalkthrough();
reducedMotion.addEventListener('change', configureWalkthrough);
replay.onclick = () => {
  walkthrough.unobserve(terminal);
  playInstall();
};
zoomButton.onclick = () => {
  walkthrough.unobserve(settingsDemo);
  setDetail(settingsDemo.classList.contains('collapsed'));
};

const copyButton = document.getElementById('copy-install');
let copyTimer = null;

copyButton.addEventListener('click', async () => {
  const command = installCode.textContent;
  try {
    await navigator.clipboard.writeText(command);
  } catch {
    const range = document.createRange();
    range.selectNodeContents(document.getElementById('install-code'));
    const selection = getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    return;
  }
  copyButton.textContent = zh() ? '已复制' : 'Copied';
  clearTimeout(copyTimer);
  copyTimer = setTimeout(() => {
    copyButton.textContent = zh() ? '复制' : 'Copy';
  }, 1600);
});

/* ------------------------------------------------------------------ */
/* Language                                                            */
/* ------------------------------------------------------------------ */
const translatedLinks = [...document.querySelectorAll('[data-en-href]')].map(link => [link, link.href]);

function applyLanguage(next) {
  for (const [link, original] of translatedLinks) {
    link.href = next === 'zh' ? original : link.dataset.enHref;
  }
  language = next;
  document.documentElement.lang = next === 'zh' ? 'zh-CN' : 'en';
  document.documentElement.removeAttribute('data-lang-pending');

  originals.forEach((original, el) => {
    el.innerHTML = next === 'zh' ? original : (en[el.dataset.i18n] ?? original);
  });
  originalAria.forEach((original, el) => {
    el.setAttribute('aria-label', next === 'zh' ? original : (en[el.dataset.i18nAria] ?? original));
  });
  originalAlt.forEach((original, el) => {
    el.setAttribute('alt', next === 'zh' ? original : (en[el.dataset.i18nAlt] ?? original));
  });

  const toggleBtn = document.getElementById('language');
  toggleBtn.textContent = next === 'zh' ? 'EN' : '中文';
  toggleBtn.setAttribute('aria-label', next === 'zh' ? 'Switch to English' : '切换至中文');

  document.title = next === 'zh'
    ? 'NextKDE 0.2.0 · 液态玻璃。'
    : 'NextKDE 0.2.0 · Liquid Glass.';

  copyButton.textContent = next === 'zh' ? '复制' : 'Copy';

  settingsDemo.querySelectorAll('img').forEach(img => {
    img.src = `assets/update-${next}.webp`;
  });
  setDetail(!settingsDemo.classList.contains('collapsed'));
  labelReel();
  labelThemes();
}

document.getElementById('language').addEventListener('click', () => {
  const next = zh() ? 'en' : 'zh';
  rememberLanguage(next);
  applyLanguage(next);
});

// Apply the resolved start-up language (system default, or a stored choice)
applyLanguage(language);

// One request per production page load, independent of language and section changes.
async function showPageViews() {
  if (location.origin !== 'https://nextkde.github.io' ||
      !['/.github/', '/.github/index.html'].includes(location.pathname)) return;

  const counter = document.getElementById('page-views');
  if (!counter) return;
  try {
    const response = await fetch('https://countapi.mileshilliard.com/api/v1/hit/nextkde-github-io-website-pv', {
      credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store',
      redirect: 'error', signal: AbortSignal.timeout(5000)
    });
    if (!response.ok) return;
    const { value } = await response.json();
    const count = typeof value === 'string' && /^\d+$/.test(value) ? Number(value) : value;
    if (!Number.isSafeInteger(count) || count < 1) return;
    counter.querySelector('.count').textContent = count.toLocaleString('en-US');
    counter.hidden = false;
  } catch {
    // Keep the optional counter hidden when the service is unavailable.
  }
}

if (document.prerendering) {
  document.addEventListener('prerenderingchange', showPageViews, { once: true });
} else {
  showPageViews();
}

/* ------------------------------------------------------------------ */
/* Staggered reveal                                                    */
/* ------------------------------------------------------------------ */

if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('motion-ready');
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.06, rootMargin: '0px 0px -32px 0px' });

  // Cards revealed as a group stagger in reading order
  document.querySelectorAll('.more-grid, .footer-grid').forEach(group => {
    [...group.children].forEach((child, i) => {
      if (child.classList.contains('reveal')) {
        child.style.setProperty('--delay', `${Math.min(i, 6) * 70}ms`);
      }
    });
  });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

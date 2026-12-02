const translations = {
  'zh-Hans': {
    siteNav: '网站导航',
    languageNav: '语言',
    helpNav: '支持与隐私',
    features: '功能',
    support: '技术支持',
    platform: 'iPhone 上的吉他',
    intro: '一只手按弦，另一只手拨弦。在指板上跟随乐句，再放慢速度反复练习。',
    explore: '探索功能',
    purchase: '14 天免费试用 · 一次性解锁',
    featuresTitle: '演奏、练习和录制',
    playTitle: '双手演奏',
    playText: '按出和弦、滑动换品、单独推弦。可以手动拨弦和扫弦，也可以让自动模式处理扫弦和琶音。',
    practiceTitle: '跟着吉他谱练习',
    practiceText: '打开 Guitar Pro 曲谱，跟着指板上亮起的音符练习。把难段放慢并循环，或导入 MIDI 文件播放。',
    recordTitle: '录下乐句，叠加演奏',
    recordText: '用循环录音叠加演奏片段，切换原声和电吉他音色，也可以把演奏发送到连接的 MIDI 乐器。',
    privacy: '隐私政策',
    pause: '暂停背景动画',
    resume: '播放背景动画',
  },
  ja: {
    siteNav: 'サイト内ナビゲーション',
    languageNav: '言語',
    helpNav: 'サポートとプライバシー',
    features: '機能',
    support: 'サポート',
    platform: 'iPhoneで弾けるギター',
    intro: '片手で弦を押さえ、もう片方の手で弾く。指板を見ながらフレーズを追い、速度を落として繰り返し練習できます。',
    explore: '機能を見る',
    purchase: '14日間の無料体験 · 買い切り',
    featuresTitle: '演奏、練習、録音',
    playTitle: '両手でギターを弾く',
    playText: 'コードを押さえ、フレット間をスライドし、弦ごとにベンドできます。手動で弾くほか、ストロークやアルペジオを自動で演奏できます。',
    practiceTitle: 'タブ譜を見ながら練習',
    practiceText: 'Guitar Proのタブ譜を開くと、音に合わせて指板が光ります。難しい箇所をスロー再生やループで練習でき、MIDIファイルも再生できます。',
    recordTitle: 'リフを録音して重ねる',
    recordText: 'ルーパーで演奏を重ね、アコースティックやエレキの音色を選べます。接続したMIDI楽器に演奏を送ることもできます。',
    privacy: 'プライバシーポリシー',
    pause: '背景アニメーションを停止',
    resume: '背景アニメーションを再生',
  },
};

const requestedLanguage = new URLSearchParams(location.search).get('lang');
const browserLanguage = navigator.language;
const preferredLanguage = browserLanguage.startsWith('zh') ? 'zh-Hans' : browserLanguage.split('-')[0];
const language = [requestedLanguage, preferredLanguage].find(
  (choice) => choice === 'en' || Object.hasOwn(translations, choice)
) ?? 'en';
const copy = translations[language];

document.documentElement.lang = language;
if (copy) {
  for (const element of document.querySelectorAll('[data-copy]')) {
    element.textContent = copy[element.dataset.copy];
  }
  for (const element of document.querySelectorAll('[data-label]')) {
    element.setAttribute('aria-label', copy[element.dataset.label]);
  }
}
for (const link of document.querySelectorAll('[data-language]')) {
  if (link.dataset.language === language) link.setAttribute('aria-current', 'true');
  else link.removeAttribute('aria-current');
}
for (const link of document.querySelectorAll('[data-language-section]')) {
  link.hash = language;
}

const hero = document.querySelector('.hero');
const motionToggle = document.querySelector('.motion-toggle');
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');

function setMotion(playing) {
  hero.dataset.motion = playing ? 'on' : 'off';
  motionToggle.textContent = playing
    ? (copy?.pause ?? 'Pause background motion')
    : (copy?.resume ?? 'Play background motion');
}

setMotion(!motionPreference.matches);
motionToggle.hidden = false;
motionToggle.addEventListener('click', () => setMotion(hero.dataset.motion !== 'on'));
motionPreference.addEventListener('change', ({ matches }) => setMotion(!matches));

/* ====== BURAYI KENDİNE GÖRE DÜZENLE ====== */
const BUBBLE_TEXT = "Hey, sana küçük bir sürprizim var...";
const FINAL_TEXT =  // zarftan çıkan mektupta okunacak yazı

`Bazen olmadığın yerlerde de var olmak zorundayım.
Şu an uzak mesafenin tam ortasındayız ama biliyorum ki sadece birkaç ay sonra tenin tenime, gözlerin gözlerime değecek.
O günü düşündükçe heyecanlanıyorum.
Senin de aynı heyecanı paylaştığını hissetmek beni çok mutlu ediyor.
Ama kavuşacağımız günü beklemek dışında da mutlu olmam için sebeplerim var.
Senin iyi, sağlıklı ve mutlu olduğunu bilmek bunların en büyüğü.
Bugün yanında olup sana sarılamasam da kalbimin seninle olduğunu bilmeni istiyorum.
Yeni yaşın sana hak ettiğin bütün güzellikleri getirsin.
Ve umarım bundan sonraki nice doğum gününde yanında, sana sarılarak olurum.
İyi ki doğdun, iyi ki hayatımdasın biriciğim. Seni çok seviyorum.

Seni çok seviyorum. ❤`;
// Fotoğraf dosya adları (images klasöründe, uzantı yazma - jpg/jpeg/png/webp otomatik bulunur)
const PHOTO_NAMES = ['foto1', 'foto2', 'foto3', 'foto4'];
const PHOTO_SECONDS = 4;   // her fotoğraf kaç saniye kalsın
const TYPE_SPEED = 20;     // yazma hızı (ms) - büyüdükçe yavaşlar
/* ========================================= */

const $ = id => document.getElementById(id);
const wait = ms => new Promise(r => setTimeout(r, ms));

// Yıldızlar
(function(){
  const box = $('stars');
  for (let i = 0; i < 70; i++){
    const s = document.createElement('div');
    s.className = 'star';
    s.style.left = Math.random()*100 + '%';
    s.style.top = Math.random()*100 + '%';
    s.style.animationDelay = Math.random()*3 + 's';
    box.appendChild(s);
  }
})();

// Yükselen kalpler
let heartTimer;
function startHearts(){
  heartTimer = setInterval(() => {
    const h = document.createElement('div');
    h.className = 'heart';
    h.textContent = '❤';
    h.style.left = Math.random()*100 + '%';
    h.style.fontSize = (12 + Math.random()*22) + 'px';
    h.style.animationDuration = (6 + Math.random()*5) + 's';
    $('hearts').appendChild(h);
    setTimeout(() => h.remove(), 11500);
  }, 450);
}

function show(id){
  document.querySelectorAll('.scene').forEach(s => s.classList.remove('active'));
  $(id).classList.add('active');
}

async function type(el, text, speed = TYPE_SPEED){
  el.textContent = '';
  for (const ch of text){
    el.textContent += ch;
    await wait(ch === ',' || ch === '.' || ch === '\n' ? speed*4 : speed);
  }
}

// Fotoğrafları yükle: uzantıyı otomatik dener, bulamazsa yer tutucu görünür
const EXTS = ['jpg','jpeg','png','webp','JPG','JPEG','PNG','jfif','gif'];
document.querySelectorAll('.polaroid').forEach((card, i) => {
  const img = card.querySelector('img');
  const name = PHOTO_NAMES[i];
  if (!name) { img.remove(); return; }
  let k = 0;
  img.addEventListener('error', () => {
    k++;
    if (k < EXTS.length) img.src = 'images/' + name + '.' + EXTS[k];
    else img.remove();   // bulunamadı → yer tutucu kalır
  });
  img.src = 'images/' + name + '.' + EXTS[0];
});

async function play(){
  const env = $('envelope'), bus = $('bus');

  // 1) zarf uzaktan yakına gelir
  show('sceneEnvelope');
  env.classList.add('arrive');
  await wait(3400);

  // 2) zarf açılır
  env.classList.add('open');
  await wait(1200);

  // 3) otobüs zarfın içinden uzaktan yakına gelir
  bus.classList.add('go');
  engineSound();
  const trom = $('trom');
  const say = t => { trom.textContent = t; trom.classList.remove('say'); void trom.offsetWidth; trom.classList.add('say'); };
  await wait(500);  say('Tempo...');
  await wait(1000); say('Tempo...');
  await wait(900);  say('Tempooo! 💨');
  await wait(900);
  trom.style.opacity = 0; trom.classList.remove('say');

  // 4) balonda tempo tempo yazı
  env.classList.add('fadeOut');
  await wait(600);
  show('sceneBubble');
  await wait(900);
  await type($('bubbleText'), BUBBLE_TEXT);
  await wait(1800);

  // 5) 4 fotoğraf sırayla
  show('scenePhotos');
  const photos = [...document.querySelectorAll('.polaroid')];
  const tilts = [-3, 3, -2, 2];
  for (let i = 0; i < photos.length; i++){
    const p = photos[i];
    p.style.setProperty('--r', tilts[i] + 'deg');
    p.classList.add('in');
    await wait(PHOTO_SECONDS * 1000);
    p.classList.remove('in');
    p.classList.add('out');
    await wait(800);
  }

  // 6) zarf tekrar gelir, açılır, mektup çıkar ve yazı okunur gibi yazılır
  show('sceneFinal');
  const env2 = $('envelope2'), card = $('letterCard');
  env2.classList.add('arrive');
  await wait(3300);
  env2.classList.add('open');
  await wait(1100);
  card.classList.add('rise');
  await wait(700);
  env2.classList.add('fadeOut');
  await wait(1100);
  await type($('finalText'), FINAL_TEXT, 85);
  $('replay').classList.remove('hidden');
}

function reset(){
  location.reload();
}

// "Tempo tempo" motor sesi (dosya gerekmez, tarayıcıda üretilir)
let audioCtx, soundOn = true;
function engineSound(){
  if (!audioCtx || !soundOn) return;
  const t = audioCtx.currentTime, end = t + 3.3;
  const osc = audioCtx.createOscillator();  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(45, t);
  osc.frequency.linearRampToValueAtTime(85, t + 1.0);   // trom
  osc.frequency.linearRampToValueAtTime(60, t + 1.5);
  osc.frequency.linearRampToValueAtTime(130, t + 2.4);  // troom
  osc.frequency.linearRampToValueAtTime(55, end);
  const lp = audioCtx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 320;
  const g = audioCtx.createGain(); g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(0.35, t + 0.4);
  g.gain.setValueAtTime(0.35, end - 0.8);
  g.gain.linearRampToValueAtTime(0.0001, end);
  const lfo = audioCtx.createOscillator(); lfo.frequency.value = 15;   // titreme
  const lg = audioCtx.createGain(); lg.gain.value = 0.14;
  lfo.connect(lg); lg.connect(g.gain);
  osc.connect(lp); lp.connect(g); g.connect(audioCtx.destination);
  osc.start(t); lfo.start(t); osc.stop(end); lfo.stop(end);
}

const music = $('music'), muteBtn = $('muteBtn');
music.volume = 0.55;
muteBtn.addEventListener('click', () => {
  if (music.paused){ music.play(); soundOn = true; muteBtn.textContent = '🔊'; }
  else { music.pause(); soundOn = false; muteBtn.textContent = '🔇'; }
});

$('startBtn').addEventListener('click', () => {
  try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); audioCtx.resume(); } catch(e){}
  music.play().catch(() => { muteBtn.textContent = '🔇'; });
  startHearts();
  play();
});
$('replay').addEventListener('click', reset);

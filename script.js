// Bank soal dari materi kelompok. Setiap level berisi sepuluh istilah.
const bank = [
  {"word": "MOUSE", "hint": "Perangkat untuk menggerakkan kursor pada layar komputer.", "difficulty": "Easy"},
  {"word": "KEYBOARD", "hint": "Perangkat yang digunakan untuk mengetik huruf dan angka.", "difficulty": "Easy"},
  {"word": "MONITOR", "hint": "Perangkat yang menampilkan hasil visual komputer.", "difficulty": "Easy"},
  {"word": "PRINTER", "hint": "Perangkat untuk mencetak dokumen ke atas kertas.", "difficulty": "Easy"},
  {"word": "INTERNET", "hint": "Jaringan komputer global yang menghubungkan berbagai perangkat di dunia.", "difficulty": "Easy"},
  {"word": "PASSWORD", "hint": "Kata rahasia yang digunakan untuk mengakses akun.", "difficulty": "Easy"},
  {"word": "BROWSER", "hint": "Aplikasi yang digunakan untuk menjelajahi halaman web.", "difficulty": "Easy"},
  {"word": "WEBSITE", "hint": "Kumpulan halaman web yang berada dalam satu domain.", "difficulty": "Easy"},
  {"word": "SERVER", "hint": "Komputer yang menyediakan layanan kepada komputer klien.", "difficulty": "Easy"},
  {"word": "ROUTER", "hint": "Perangkat yang menghubungkan dan mengarahkan data antarjaringan.", "difficulty": "Easy"},
  {"word": "DATABASE", "hint": "Kumpulan data terorganisasi yang dapat disimpan dan dikelola.", "difficulty": "Medium"},
  {"word": "FIREWALL", "hint": "Sistem keamanan yang menyaring lalu lintas jaringan.", "difficulty": "Medium"},
  {"word": "MALWARE", "hint": "Perangkat lunak berbahaya yang dapat merugikan pengguna atau sistem.", "difficulty": "Medium"},
  {"word": "SOFTWARE", "hint": "Sekumpulan program dan instruksi yang dijalankan komputer.", "difficulty": "Medium"},
  {"word": "HARDWARE", "hint": "Komponen fisik komputer yang dapat disentuh.", "difficulty": "Medium"},
  {"word": "ALGORITMA", "hint": "Urutan langkah logis dan sistematis untuk menyelesaikan masalah.", "difficulty": "Medium"},
  {"word": "FRONTEND", "hint": "Bagian aplikasi yang berinteraksi langsung dengan pengguna.", "difficulty": "Medium"},
  {"word": "BACKEND", "hint": "Bagian aplikasi yang mengolah data dan logika di balik layar.", "difficulty": "Medium"},
  {"word": "PHISHING", "hint": "Teknik penipuan digital untuk memperoleh informasi pribadi korban.", "difficulty": "Medium"},
  {"word": "PROTOKOL", "hint": "Sekumpulan aturan dalam komunikasi dan pertukaran data.", "difficulty": "Medium"},
  {"word": "DEBUGGING", "hint": "Proses menemukan dan memperbaiki kesalahan dalam program.", "difficulty": "Hard"},
  {"word": "ENKRIPSI", "hint": "Proses mengubah data menjadi bentuk yang sulit dibaca tanpa kunci.", "difficulty": "Hard"},
  {"word": "BANDWIDTH", "hint": "Kapasitas maksimum transfer data dalam suatu jaringan.", "difficulty": "Hard"},
  {"word": "FRAMEWORK", "hint": "Kerangka kerja yang mempermudah pengembangan aplikasi.", "difficulty": "Hard"},
  {"word": "REPOSITORY", "hint": "Tempat menyimpan dan mengelola kode sumber suatu proyek.", "difficulty": "Hard"},
  {"word": "COMPILER", "hint": "Program yang menerjemahkan kode sumber menjadi bentuk kode lain.", "difficulty": "Hard"},
  {"word": "VIRTUALISASI", "hint": "Teknologi untuk menciptakan versi virtual dari sumber daya komputer.", "difficulty": "Hard"},
  {"word": "AUTENTIKASI", "hint": "Proses untuk memverifikasi identitas pengguna.", "difficulty": "Hard"},
  {"word": "RANSOMWARE", "hint": "Perangkat lunak berbahaya yang mengunci data dan meminta tebusan.", "difficulty": "Hard"},
  {"word": "BLOCKCHAIN", "hint": "Teknologi pencatatan data dalam rangkaian blok yang saling terhubung.", "difficulty": "Hard"},
];

const $ = id => document.getElementById(id);
const popup = $('popup');
const levels = {Easy: [100,0], Medium: [200,90], Hard: [300,60]};
const paths = {
  cup:'M7 3H17V10A5 5 0 0 1 7 10Z M7 5H3Q3 12 7 12 M17 5H21Q21 12 17 12 M12 15V21 M7 21H17',
  user:'M16 7A4 4 0 1 1 8 7A4 4 0 1 1 16 7 M4 21V19Q4 14 12 14T20 19V21',
  play:'M5 3V21L21 12Z', pause:'M8 4V20M16 4V20',
  reset:'M4 4V10H10 M4 10A8 8 0 1 1 6 18',
  home:'M2 11 12 2 22 11 M5 9V21H19V9',
  help:'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12 M9 9C9 5 16 5 15 9Q15 11 12 12V14M12 17V17.2',
  on:'M3 9H7L12 4V20L7 15H3Z M16 8Q20 12 16 16 M19 5Q25 12 19 19',
  off:'M3 9H7L12 4V20L7 15H3Z M16 9L22 15M16 15L22 9'
};
function icon(key){
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[key]+'"/></svg>';
}
document.querySelectorAll('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon));

// LocalStorage dapat diblokir browser. Jika demikian, data tetap ada selama halaman terbuka.
function read(key, fallback){
  try { return JSON.parse(localStorage.getItem('xylen.'+key)) ?? fallback; }
  catch { return fallback; }
}
function write(key,value){
  try { localStorage.setItem('xylen.'+key, JSON.stringify(value)); }
  catch { document.querySelector('footer span').textContent='PENYIMPANAN NONAKTIF'; }
}
let best=read('best',0), board=read('board',[]), sound=read('sound',true);
let audio, session, round, interval;
$('best').textContent=best;

// Efek suara disintesis setelah interaksi pengguna.
function beep(...notes){
  if(!sound || !window.AudioContext) return;
  audio ??= new AudioContext();
  if(audio.state==='suspended') audio.resume();
  notes.forEach((hz,index)=>{
    const osc=audio.createOscillator(), gain=audio.createGain();
    const t=audio.currentTime+index*.11;
    osc.frequency.value=hz;
    osc.type=hz<250?'sawtooth':'sine';
    gain.gain.setValueAtTime(.055,t);
    gain.gain.exponentialRampToValueAtTime(.001,t+.17);
    osc.connect(gain).connect(audio.destination);
    osc.start(t);
    osc.stop(t+.18);
  });
}
function showSound(){
  $('sound').innerHTML='<i>'+icon(sound?'on':'off')+'</i> SOUND '+(sound?'ON':'OFF');
}
function toggleSound(){
  sound=!sound;
  write('sound',sound);
  showSound();
  beep(720);
}
showSound();
document.addEventListener('click',e=>{
  if(e.target.closest('button:not(#sound):not(.key)')) beep(520);
},true);

// Dialog modal memblokir interaksi dengan tombol di belakangnya.
function modal(title, html, color=''){
  popup.innerHTML='<h2 id="title" class="'+color+'">'+title+'</h2>'+html;
  if(!popup.open) popup.showModal();
  popup.scrollTop=0;
}
popup.oncancel=e=>{
  e.preventDefault();
  if(!session) popup.close();
  else if(round.state==='paused') resume();
};
function help(){
  modal('HOW TO PLAY',`
    <ol>
      <li>Masukkan nama, lalu pilih level. Satu sesi terdiri dari 10 kata IT acak.</li>
      <li>Baca petunjuk dan pilih huruf A–Z lewat layar atau keyboard. Semua huruf yang sama akan terbuka sekaligus.</li>
      <li>Setiap tebakan salah menambah satu bagian robot. Setelah 6 kesalahan atau waktu habis, ronde bernilai 0.</li>
      <li>Skor dasar Easy, Medium, dan Hard masing-masing 100, 200, dan 300. Kurangi 10 per kesalahan. Tambahkan 50 bila sempurna dan 1 per detik tersisa.</li>
      <li>NEXT WORD melanjutkan sesi. MAIN LAGI memulai sesi baru. Hasil tersimpan lokal setelah 10 soal atau saat sesi diakhiri melalui tombol permainan.</li>
    </ol><button class="primary" onclick="popup.close()">MENGERTI</button>`);
}
function ranking(){
  modal('LEADERBOARD',`
    <p>10 skor tertinggi di browser ini</p>
    <table><thead><tr><th>#</th><th>Agen</th><th>Level</th><th>Skor</th><th>Benar</th><th>Tanggal</th></tr></thead><tbody></tbody></table>
    ${board.length?'':'<p>Belum ada sesi yang tercatat.</p>'}
    <button onclick="popup.close()">KEMBALI</button>`);
  board.forEach((s,i)=>{
    const tr=popup.querySelector('tbody').insertRow();
    // Nama berasal dari input pengguna, tampilkan sebagai teks biasa.
    [i+1,s.name,s.level,s.score,s.wins+'/10',s.date].forEach(v=>tr.insertCell().textContent=v);
  });
}
$('login').onsubmit=e=>{
  e.preventDefault();
  modal('PILIH LEVEL',`
    <p>10 kata per sesi · 6 nyawa per kata</p>
    <label><input type="checkbox" id="timed" checked> Aktifkan timer Medium dan Hard</label>
    ${Object.entries(levels).map(([key,[base,sec]])=>
      `<button class="choice" onclick="start('${key}', $('timed').checked)">${key.toUpperCase()}<span>${base} poin · ${sec?sec+' detik':'Tanpa batas'}</span></button>`
    ).join('')}
    <button onclick="popup.close()">KEMBALI</button>`);
  $('timed').onchange=()=>{
    popup.querySelectorAll('.choice span').forEach((span,i)=>{
      const [base,sec]=Object.values(levels)[i];
      span.textContent=base+' poin · '+(sec && $('timed').checked?sec+' detik':'Tanpa batas');
    });
  };
};

// Fisher–Yates mengacak salinan daftar. Setiap indeks hanya digunakan sekali.
function shuffle(level){
  const list=bank.filter(item=>item.difficulty===level);
  for(let i=list.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [list[i],list[j]]=[list[j],list[i]];
  }
  return list;
}
// Reset sesi termasuk skor dan urutan, tanpa mengubah rekor.
function start(level,timed){
  stopClock();
  session={level,timed,name:$('agent').value.trim(),list:shuffle(level),score:0,index:0,wins:0,done:0,saved:false};
  $('home').hidden=true;
  $('game').hidden=false;
  $('player').textContent=session.name;
  $('level').textContent='IT / '+level.toUpperCase();
  nextRound();
}
// Reset satu ronde. Total skor tetap milik sesi.
function nextRound(){
  stopClock();
  popup.close();
  const item=session.list[session.index];
  round={...item,used:new Set(),errors:0,state:'playing',ms:(session.timed?levels[session.level][1]:0)*1000};
  $('hint').textContent=item.hint;
  $('number').textContent='Soal '+String(session.index+1).padStart(2,'0')+'/10';
  $('slots').replaceChildren();
  for(const letter of item.word) $('slots').append(document.createElement('b'));
  $('keys').replaceChildren();
  for(const line of ['QWERTYUIOP','ASDFGHJKL','ZXCVBNM']){
    const row=document.createElement('div');
    for(const letter of line){
      const key=document.createElement('button');
      key.id='key'+letter;
      key.className='key';
      key.textContent=letter;
      key.onclick=()=>guess(letter);
      row.append(key);
    }
    $('keys').append(row);
  }
  $('console').animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],300);
  render();
  startClock();
  window.scrollTo(0,0);
}
// Gambar mengikuti urutan elemen SVG dari kepala hingga kaki kanan.
function render(){
  $('score').textContent=session.score;
  $('progress').value=session.done;
  $('errors').textContent='Kesalahan '+round.errors+'/6';
  $('lives').textContent='♥ '.repeat(6-round.errors);
  $('lives').classList.toggle('alarm',round.errors===5);
  [...$('robot').children].forEach((part,i)=>part.classList.toggle('visible',i<round.errors));
  [...$('slots').children].forEach((slot,i)=>{
    const letter=round.word[i];
    if(round.used.has(letter) && !slot.textContent){
      slot.textContent=letter;
      slot.animate([{transform:'scale(.6)'},{transform:'scale(1)'}],220);
    }
  });
}
// Satu interval saja. Hitung dari tenggat agar keterlambatan browser tidak menambah waktu.
function stopClock(){
  clearInterval(interval);
  interval=null;
}
function startClock(){
  stopClock();
  $('time').classList.remove('alarm');
  if(!round.ms){
    $('time').textContent='∞ Tanpa batas';
    return;
  }
  round.deadline=performance.now()+round.ms;
  interval=setInterval(tick,100);
  tick();
}
function tick(){
  if(round.state!=='playing' || interval===null) return;
  round.ms=Math.max(0,round.deadline-performance.now());
  const sec=Math.ceil(round.ms/1000);
  $('time').textContent=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');
  $('time').classList.toggle('alarm',sec<=10);
  if(!sec) finish(false,true);
}
function suspend(){
  tick();
  if(round.state!=='playing') return false;
  round.state='paused';
  stopClock();
  return true;
}
function pauseGame(){
  if(suspend()) modal('PAUSED','<p>Permainan dijeda.</p><button class="primary" onclick="resume()">LANJUTKAN</button>');
}
function resume(){
  popup.close();
  round.state='playing';
  startClock();
}
function confirmEnd(restart){
  if(!suspend()) return;
  modal(restart?'MULAI ULANG?':'KEMBALI KE MENU?',`
    <p>Sesi berakhir dan skor dari ronde yang selesai masuk ke papan peringkat lokal.</p>
    <button class="primary" onclick="endSession(${restart})">${restart?'MULAI ULANG':'AKHIRI SESI'}</button>
    <button onclick="resume()">BATAL</button>`);
}

// Keyboard fisik dan virtual memanggil fungsi yang sama.
document.addEventListener('keydown',e=>{
  if(!session || popup.open || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
  if(/^[a-z]$/i.test(e.key)) guess(e.key.toUpperCase());
  if(e.key==='Escape'){ e.preventDefault(); pauseGame(); }
});
function guess(letter){
  if(round.state!=='playing' || round.used.has(letter)) return;
  tick();
  if(round.state!=='playing') return;
  round.used.add(letter);
  const key=$('key'+letter);
  key.disabled=true;
  const correct=round.word.includes(letter);
  key.classList.add(correct?'yes':'no');
  if(correct) beep(660,880);
  else {
    // Satu huruf salah yang baru menghabiskan tepat satu nyawa.
    round.errors++;
    beep(165,115);
    $('figure').classList.remove('shake');
    void $('figure').offsetWidth;
    $('figure').classList.add('shake');
  }
  render();
  if(round.errors===6) finish(false);
  else if([...round.word].every(ch=>round.used.has(ch))) finish(true);
}
// Simpan satu kali, termasuk saat tombol menu ditekan kembali setelah hasil akhir.
function saveSession(){
  if(session.saved) return;
  session.saved=true;
  const {name,level,score,wins}=session;
  board.push({name,level,score,wins,date:new Date().toLocaleDateString('id-ID')});
  board.sort((a,b)=>b.score-a.score || b.wins-a.wins);
  board=board.slice(0,10);
  write('board',board);
}
function finish(won,timeout=false){
  if(round.state!=='playing') return;
  stopClock();
  round.state='ended';
  document.querySelectorAll('.key').forEach(k=>k.disabled=true);
  // Bonus waktu memakai angka yang tampak pada timer.
  const bonus=Math.ceil(round.ms/1000);
  const points=won?Math.max(0,levels[session.level][0]-10*round.errors+(round.errors===0?50:0)+bonus):0;
  session.score+=points;
  session.done++;
  if(won) session.wins++;
  if(session.score>best){
    best=session.score;
    $('best').textContent=best;
    write('best',best);
  }
  render();
  if(session.done===10) saveSession();
  const message=won?'Selamat, kamu berhasil menebak kata!':timeout?'Waktu telah habis!':'Kesempatan kamu telah habis!';
  modal(won?'ACCESS GRANTED':'ACCESS DENIED',`
    <p>${message}</p><strong>${round.word}</strong><p>${round.hint}</p>
    <p>Kesalahan ${round.errors}/6 · Ronde +${points}</p>
    <p>Total skor <strong>${session.score}</strong></p>
    <button class="primary" onclick="advance()">${session.done===10?'HASIL AKHIR':'NEXT WORD'}</button>
    <div class="pair"><button onclick="endSession(true)">MAIN LAGI</button><button onclick="leaveResult()">MAIN MENU</button></div>`,won?'win':'lost');
  if(won){
    beep(523,659,784,1046);
    for(let i=0;i<34;i++){
      const particle=document.createElement('span');
      particle.className='spark';
      particle.style.left=Math.random()*98+'%';
      particle.style.animationDelay=Math.random()*.7+'s';
      popup.append(particle);
    }
  }else beep(290,210,150,85);
}
function advance(){
  if(session.done<10){
    session.index++;
    nextRound();
    return;
  }
  modal('HASIL AKHIR',`
    <p>${session.level} · 10 soal selesai</p>
    <strong>${session.score} POIN</strong>
    <p>${session.wins} benar · ${10-session.wins} gagal</p>
    <p>Rekor lokal ${best}</p>
    <button class="primary" onclick="endSession(true)">MAIN LAGI</button>
    <button onclick="endSession(false)">MAIN MENU</button>`);
}
function leaveResult(){
  if(session.done===10 || confirm('Akhiri sesi dan simpan skor saat ini?')) endSession(false);
}
function endSession(restart){
  stopClock();
  saveSession();
  popup.close();
  if(restart) return start(session.level,session.timed);
  session=round=null;
  $('game').hidden=true;
  $('home').hidden=false;
}

// Hujan karakter dekoratif dibatasi agar ringan di ponsel.
const canvas=$('rain'), ctx=canvas.getContext('2d');
let drops=[];
function resize(){
  canvas.width=innerWidth;
  canvas.height=innerHeight;
  drops=Array.from({length:Math.ceil(innerWidth/34)},()=>Math.random()*innerHeight);
}
resize();
window.addEventListener('resize',resize);
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  setInterval(()=>{
    if(document.hidden) return;
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.font='12px monospace';
    drops.forEach((y,i)=>{
      for(let j=0;j<13;j++){
        ctx.fillStyle='rgba(0,255,155,'+(.8-j*.06)+')';
        ctx.fillText(String.fromCharCode(0x30A1+Math.floor(Math.random()*80)),i*34,y-j*17);
      }
      drops[i]=y>canvas.height+230?-Math.random()*400:y+5;
    });
  },110);
}

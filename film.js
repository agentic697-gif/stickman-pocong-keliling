// film.js — horror original "Pocong Keliling", murni kit stickman-shorts.
// Cerita, teks, dan angka bikinan sendiri; mesin/gaya dari kit, tanpa VO.
// Counter = ketukan pocong di pintu rumah penerima surat malam itu.
// Pak Darto 10 ketukan (malam 1, besoknya pergi), Bu Sari 10 ketukan
// (malam 2, besoknya pergi), pocong sendiri cuma 5 ketukan pelan di
// malam terakhir — surat terakhir ternyata buat dirinya sendiri.
window.FILM = {
  fps: 30,
  duration: 41.5,
  accent: '#e9213b',
  font: "'Oswald', Impact, Haettenschweiler, 'Arial Narrow Bold', 'Arial Narrow', sans-serif",
  lanes: [
    { name: 'PAK DARTO' },
    { name: 'BU SARI' },
    { name: 'POCONG', accent: true, pocong: true },
  ],
  chapters: [
    {
      t: 0, title: 'MALAM 1',
      lanes: [
        { base: 0, acts: [{ t: 0.9, do: 'pull', reps: 10, pace: 0.55 }, { t: 6.6, do: 'stand' }] },
        { base: 0, start: 'stand' },
        { base: 0, start: 'stand' },
      ],
      says: [
        { t: 2.2, lane: 2, text: 'AKU MENGANTAR SURAT', hot: 'SURAT', dur: 2.6 },
        { t: 7.2, lane: 0, text: 'BESOK AKU PERGI?', hot: 'BESOK', dur: 2.2 },
        { t: 9.8, lane: 1, text: 'GILIRANKU KAPAN?', hot: 'KAPAN?', dur: 2.4 },
      ],
    },
    {
      t: 14.9, title: 'MALAM 2', card: 'MALAM BERIKUTNYA', weather: 'rain',
      lanes: [
        { base: 10, start: 'gone' },
        { base: 0, start: 'stand', acts: [{ t: 15.2, do: 'pull', reps: 10, pace: 0.55 }, { t: 20.9, do: 'stand' }] },
        { base: 0, start: 'stand' },
      ],
      says: [
        { t: 16.4, lane: 2, text: 'SURAT ITU DATANG LAGI', hot: 'SURAT', dur: 2.6 },
        { t: 21.2, lane: 1, text: 'BESOK GILIRANKU', hot: 'BESOK', dur: 1.3, type: 0.25 },
      ],
    },
    {
      t: 24.5, title: 'MALAM TERAKHIR', card: 'SATU MALAM LAGI', weather: 'rain',
      lanes: [
        { base: 10, start: 'gone' },
        { base: 10, start: 'gone' },
        { base: 0, start: 'stand', strain: [0, 1], acts: [{ t: 25.2, do: 'pull', reps: 5, pace: 0.95 }, { t: 30.2, do: 'stand' }, { t: 36.8, do: 'gone' }] },
      ],
      says: [
        { t: 26.0, lane: 2, text: 'SURAT TERAKHIR', hot: 'TERAKHIR', dur: 2.4 },
        { t: 30.6, lane: 2, text: 'TANPA NAMA PENGIRIM', hot: 'TANPA', dur: 2.4 },
        { t: 33.2, lane: 2, text: 'ISINYA NAMAKU SENDIRI', hot: 'NAMAKU', dur: 3.2 },
      ],
    },
  ],
  outro: { t: 38.0, text: 'BESOK SURAT BUAT SIAPA?', hot: 'SIAPA?', size: 58 },
};

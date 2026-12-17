/* Uspomene / 2026: 4 korice iz Figme (fajl ohwGPhJI97oaFRmqJkd7r3).
   Ilustracije su iste kao kod ranijih korica, pa se koriste postojeće slike (korice/ i masters/ u punoj rezoluciji). */
(function () {
  const TT = window.TT;
  if (!TT) return;
  const fig = (n) => ({ art: `korice/1173-${n}.webp`, master: `masters/1173-${n}.webp` });
  // zm: kad kupac upiše drugu godinu, veličina ostaje kao u dizajnu
  const Y = (c, x) => ({ r: 't', s: '2026', x, y: 0, w: 1746, h: 1103, wt: 400, z: 800, zm: 800, ls: -48, lh: 0, c, a: 'L', up: 0, f: 'Spicy Rice' });
  const base = { title: '2026', sub: '', year: '', name: 'Uspomene', other: true, cat: ['usp'], top: 1, aka: 'uspomene godina 2026 memories' };
  const LIST = [
    // znamenitosti
    { id: 'god1', bg: '#edcaff', ink: '#ffffff', accent: '#ffffff', figma: '751:1627',
      fig: Object.assign(fig('122341'), { bb: [63, 1306, 2416, 2591], T: [Y('#ffffff', 356)] }) },
    // globus
    { id: 'god2', bg: '#e1fff2', ink: '#0a88c8', accent: '#0a88c8', figma: '1041:434',
      fig: Object.assign(fig('117895'), { bb: [547, 1329, 1964, 2717], T: [Y('#0a88c8', 367)] }) },
    // plavi cvet
    { id: 'god3', bg: '#ffffff', ink: '#4f7bba', accent: '#4f7bba', figma: '516:108115',
      fig: Object.assign(fig('117892'), { bb: [417, 1092, 2159, 2809], T: [Y('#4f7bba', 367)] }) },
    // samo tekst
    { id: 'god4', title: 'LITTLE MOMENTS BIG MEMORIES', year: '2026', bg: '#ffd5d6', ink: '#a91619', accent: '#a91619', figma: '2252:1581',
      aka: 'uspomene godina 2026 little moments big memories',
      fig: Object.assign(fig('118427'), { bb: [0, 0, 2480, 3508], T: [
        { r: 't', s: 'LITTLE \nMOMENTS\nBIG\nMEMORIES', x: 267, y: 754, w: 1946, h: 2000, wt: 400, z: 400, ls: -20, lh: 500, c: '#a91619', a: 'C', up: 0, f: 'Playfair Display' },
        { r: 'y', s: '2026', x: 908, y: 2936, w: 664, h: 467, wt: 400, z: 350, ls: -21, lh: 0, c: '#a91619', a: 'C', up: 0, f: 'Playfair Display' }] }) },
  ].map((c) => Object.assign({}, base, c));
  // odmah posle dizajna sa fotografijom, ispred ranijih korica u "Drugo"
  const at = TT.COVERS.findIndex((c) => c.other && !c.photo);
  TT.COVERS.splice(at < 0 ? TT.COVERS.length : at, 0, ...LIST);
})();

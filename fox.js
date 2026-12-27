// The paws sit one pixel above y. The sloping tail reaches left of the haunch.
function drawFox(ctx, x, y, seconds) {
  const fur = {
    k: '#191832', v: '#352045', b: '#592548', r: '#962f3e',
    t: '#c84232', o: '#ef5b2d', a: '#ff8838', p: '#ffb860',
    s: '#dd977b', d: '#b57078', m: '#ffd59a', w: '#fff4d1',
    h: '#995575', q: '#66507b'
  };

  const ear = seconds % 7.4;
  const listen = (ear > 1.7 && ear < 1.95) || (ear > 2.07 && ear < 2.2);
  const blink = (seconds + 1.1) % 4.72 < 0.15;
  const rows = [
    '..................................v',
    listen ? '.................................vka'
           : '......................qk.........vka',
    listen ? '....................qkk.........vvba'
           : '......................qvvk......vvba',
    listen ? '....................qvvvk......rbvba'
           : '......................hbrvk....rbvba',
    listen ? '.....................hbrbvv..aorbboa'
           : '......................hrbbrv.aorbboa',
    listen ? '.....................hrdsbbbooaaooap'
           : '......................hrdsbbooaaooap',
    '......................rtdsvtaaaaappp....vk',
    '......................rttrtooaapappappppkk',
    blink ? '......................rtttttooaaaapaammmm'
          : '......................rtttttooaaavkwammmm',
    blink ? '.....................rttttoooaooavvbmww'
          : '.....................rttttoooaooakkkmww',
    blink ? '.....................rtttooooaoaapmmwm'
          : '.....................rtttooooaoaabmmwm',
    '....................rtrtooooaaapmmwm',
    '......................rtttoaaampmwwm',
    '......................rttttoaassmwm',
    '......................rtttooaadssmp',
    '......................rttooooaasmmw',
    '.....................btttooooaasmm',
    '.....................rttrtooaaasmmm',
    's...................htttooooaaasmm',
    'smw................httttooooaasmmm',
    'dmmwwm.............rttooooooaadsm',
    '.smmmmmwmmp.......rtttooooooosdsm',
    '.dssmmmmmpaaaap...brttoooaaotrdss',
    '..dssmmmmapaaaaoobrtoooaaaootrbdss',
    '..bdsssmmoaaooottrttooooooootrbrbb',
    '...vbdssstooooootrttooooooottbrbvb',
    '....vbdssrooooottbrttooooootrbbrkv',
    '.....vbdrtrtttootbrrttttoottrvbvkv',
    '......vbrrrttttttvbrrttttttrrvvvkv',
    '........vbbrrrrtttvbbrrrtttrrbvvvkv',
    '..........vvbbbrrrrvvbbbrrrttbvvbvkvv',
    '.............kkvvvvvkkvvvvvbbkvvkkvkk'
  ];

  // Flick the tail in an arc, with the tip following a little later.
  const sweep = seconds % 8.3;
  const lift = [];
  for (let col = 0; col < 13 && sweep < 2; col++) {
    const reach = (13 - col) / 13;
    const phase = (sweep - 0.25 * reach) / 1.65;
    if (phase > 0 && phase < 1) {
      lift[col] = Math.round(3 * reach * Math.sin(Math.PI * phase) ** 2);
    }
  }

  ctx.save();
  for (let row = 0; row < rows.length; row++) {
    const line = rows[row];
    for (let col = 0; col < line.length; col++) {
      const ink = line[col];
      if (ink === '.') continue;
      ctx.fillStyle = fur[ink];
      ctx.fillRect(x + col - 28, y + row - 32 - (lift[col] || 0), 1, 1);
    }
  }
  ctx.restore();
}

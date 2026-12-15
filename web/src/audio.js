const voices = [
  ['yah', 'jump_wah', 'jump_hoo'],
  ['hoohoo'],
  ['yahoo'],
  ['uh'],
  ['hrmm'],
  ['wah2'],
  ['whoa'],
  ['eeuh'],
  ['attacked'],
  ['ooof'],
  ['ooof'],
  ['here_we_go'],
  ['yawning'],
  ['snoring1'],
  ['snoring2'],
  ['waaaooow'],
  ['haha'],
  ['haha'],
  ['uh2'],
  ['on_fire'],
  ['dying'],
  ['panting'],
  ['coughing'],
  ['coughing'],
  ['punch_yah'],
  ['punch_hoo'],
  ['mama_mia'],
  ['waha'],
  ['drowning'],
  ['jump_wah'],
  ['yahoo', 'waha', 'yippee'],
  ['doh'],
  ['game_over'],
  ['hello'],
  ['press_start_to_play'],
  ['twirl_bounce'],
  ['snoring3'],
  ['so_longa_bowser'],
  ['ima_tired'],
  ['lets_a_go'],
  ['okey_dokey'],
];

export function sound() {
  let ctx,
    master,
    active = false;
  let enabled = true;
  try {
    enabled = localStorage.getItem('campus64:sound') !== 'off';
  } catch {}
  const cache = new Map();
  function sample(name) {
    if (!cache.has(name))
      cache.set(
        name,
        (async () => {
          const res = await fetch('/generated/mario/sound/' + name + '.wav');
          if (!res.ok) throw new Error('Audio sample unavailable');
          return ctx.decodeAudioData(await res.arrayBuffer());
        })().catch(() => null),
      );
    return cache.get(name);
  }
  async function play(name, vol, rate = 1, delay = 0) {
    if (!enabled || !active || !ctx || ctx.state !== 'running') return;
    const data = await sample(name);
    if (!data || !enabled || !active) return;
    const voice = ctx.createBufferSource(),
      amp = ctx.createGain();
    voice.buffer = data;
    voice.playbackRate.value = rate;
    amp.gain.value = vol;
    voice.connect(amp).connect(master);
    voice.start(ctx.currentTime + delay);
    voice.onended = () => {
      voice.disconnect();
      amp.disconnect();
    };
  }
  return {
    get enabled() {
      return enabled;
    },
    unlock() {
      if (!ctx) {
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (!Audio) return;
        ctx = new Audio();
        master = ctx.createGain();
        master.gain.value = enabled ? 0.7 : 0;
        master.connect(ctx.destination);
        sample('mario_here_we_go');
      }
      ctx.resume().catch(() => {});
    },
    setActive(value) {
      active = value;
    },
    toggle() {
      enabled = !enabled;
      if (master) master.gain.value = enabled ? 0.7 : 0;
      try {
        localStorage.setItem('campus64:sound', enabled ? 'on' : 'off');
      } catch {}
    },
    start() {
      play('mario_lets_a_go', 0.75);
    },
    event(voice, id, variant, volume = 1) {
      if (voice) {
        const options = voices[id];
        if (options) play('mario_' + options[Math.abs(variant) % options.length], 0.8);
        return;
      }
      const bank = id >>> 28;
      const sound = (bank << 8) | ((id >>> 16) & 255);
      // The US lunge layers two barks and a metallic snap. Ordinary hops rattle the chain.
      if (sound === 0x33a) {
        play('chain_chomp_bark', volume * 0.8, 2 ** (-5 / 12));
        play('chain_chomp_bark', volume * 0.8, 2 ** (-5 / 12), 0.26);
        return play('step_metal', volume * 0.25, 4.75, 0.015);
      }
      if (sound === 0x339) {
        play('step_grass', volume * 0.38, 2 ** (-10 / 12));
        return play('step_metal', volume * 0.38, 4.5, 0.125);
      }
      if (sound === 0x503) return play('bowser_walk', volume * 0.75);
      if (sound === 0x56a) {
        play('mips_hop', volume * 0.38, 2 ** (7 / 12));
        return play('mips_hop', volume * 0.43, 2 ** (-3 / 12), 0.09);
      }
      if (sound === 0x341) return play('break_box', 0.7);
      if (sound === 0x50d || sound === 0x347) return play('cannon_up', 0.6);
      if (sound === 0x50e) return play('cannon_turn', 0.6);
      if (sound === 0x50f) return play('cannon_tilt', 0.6);
      if (sound === 0x51a) return play('cannon_shot', 0.85);
      if (sound === 0x059) return play('cannon_shot', 0.4, 1.22);
      if (bank !== 0) return;
      const effect = (id >>> 16) & 255,
        terrain = effect & 7;
      if ((effect >= 8 && effect < 40) || (effect >= 96 && effect < 104)) {
        const impact = (effect >= 24 && effect < 32) || effect >= 96;
        play(
          impact ? 'heavy_landing' : terrain === 1 ? 'step_grass' : 'step_stone',
          impact ? 0.6 : effect < 16 ? 0.3 : 0.17,
          0.92 + Math.random() * 0.12,
        );
      }
    },
  };
}

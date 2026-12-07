import { Spec, CastSpec } from './engine';
const T = (s: string): number => { const [m, r] = s.split(':'); return Number(m) * 60 + Number(r); };
const O = (age: number, x: number, pose = 'idle', expr = 'smile', ex: any = {}): CastSpec => ['off', x, pose, expr, { age, ...ex }];
const C = (who: string, x: number, pose = 'idle', expr = 'smile', ex: any = {}): CastSpec => [who, x, pose, expr, ex];
const st = (text: string, x: number, y: number, a: number, col?: string) => ({ k: 'stamp', x, y, text, a, col, e: 'slam' });
const ob = (k: string, x: number, y: number, a: number, s = 1.8, e: any = 'slide', extra: any = {}) => ({ k, x, y, a, s, e, ...extra });
const PF = { n: 'piattaforma' };
const UF = (sign: string, extra: any = {}) => ({ n: 'ufficio', sign, ...extra });
const sp = (t: string, s: Omit<Spec, 'a'>): Spec => ({ a: T(t), ...s });
const DOTS = '#c9c1a8'; const PAN = '#7aa3a0'; const SEA = '#2a6fa8';
const NUM = (n: string, k: string, extra: any = {}) => ({ ins: ['dots', DOTS] as [string, string], objs: [ob('num', 960, 380, 0.1, 1.9, 'slam', { text: n }), ob(k, 960, 780, 0.6, 2.4, 'drop', extra)], mv: 'push', grade: 'warm' });
export const SPECS_OFF: Spec[] = [
  sp('0:00.0', { set: PF, cast: [O(28, 960, 'point', 'concerned')], objs: [ob('heli', 790, 200, 0.4, 0.9, 'slide'), ob('bubble', 1140, 250, 0.9, 1.2, 'drop', { text: '?' })], mv: 'push' }),
  sp('0:03.3', { set: PF, cast: [O(28, 960, 'shrug', 'deadpan')], objs: [ob('wave', 790, 240, 0.4, 1.0, 'slide'), ob('cross', 1140, 240, 0.9, 1.1, 'slam')], mv: 'push' }),
  sp('0:06.5', { ...NUM('1', 'ecg') }),
  sp('0:08.5', { set: UF('VISITA'), cast: [O(28, 800, 'idle', 'concerned'), C('sara', 1130, 'hold', 'smile', { flip: true })], objs: [ob('ecg', 960, 360, 0.6, 1.0, 'drop')], mv: 'push' }),
  sp('0:12.5', { ins: ['dots', DOTS], objs: [ob('doc', 960, 440, 0.2, 2.4, 'drop'), ob('bubble', 960, 860, 0.9, 2.0, 'drop', { text: 'OGUK' })], mv: 'push', grade: 'warm' }),
  sp('0:15.6', { ins: ['panels', PAN], objs: [ob('doc', 790, 460, 0.2, 1.5, 'drop'), ob('tick', 1130, 460, 0.8, 1.4, 'slam'), ob('bubble', 960, 860, 1.4, 1.8, 'drop', { text: 'EQUIVALENTE' })], mv: 'pull' }),
  sp('0:17.9', { ins: ['dots', DOTS], objs: [ob('doc', 960, 440, 0.2, 2.4, 'drop'), ob('cross', 960, 860, 0.9, 2.2, 'slam')], mv: 'push', grade: 'warm' }),
  sp('0:20.3', { ins: ['panels', PAN], objs: [ob('lifebuoy', 960, 460, 0.2, 2.4, 'drop'), ob('bubble', 960, 860, 0.9, 1.7, 'drop', { text: 'CORSO' })], mv: 'pull' }),
  sp('0:22.6', { ...NUM('2', 'lifebuoy') }),
  sp('0:24.3', { ins: ['dots', DOTS], objs: [ob('bubble', 960, 460, 0.2, 2.6, 'slam', { text: 'BOSIET' }), ob('lifebuoy', 960, 860, 0.9, 1.8, 'drop')], mv: 'push', grade: 'warm' }),
  sp('0:27.0', { set: PF, cast: [O(28, 960, 'cheer', 'panic')], objs: [ob('warn', 790, 240, 0.3, 1.2, 'slam'), ob('lifebuoy', 1140, 240, 0.8, 1.0, 'drop')], mv: 'punch' }),
  sp('0:29.1', { ins: ['panels', PAN], objs: [ob('cal', 960, 440, 0.2, 2.2, 'on', { text: '4 ANNI' }), ob('tick', 960, 860, 0.9, 1.8, 'slam')], mv: 'pull' }),
  sp('0:31.5', { ins: ['dots', DOTS], objs: [ob('up', 960, 460, 0.2, 2.4, 'drop'), ob('bubble', 960, 860, 0.9, 1.7, 'drop', { text: 'AGGIORNAMENTO' })], mv: 'push', grade: 'warm' }),
  sp('0:33.4', { ...NUM('3', 'clock', { v: 3 }) }),
  sp('0:35.1', { set: PF, cast: [O(28, 960, 'idle', 'smile')], objs: [ob('platform', 790, 230, 0.4, 1.0, 'grow'), ob('bubble', 1140, 250, 0.9, 1.3, 'drop', { text: 'A BORDO' })], mv: 'push' }),
  sp('0:37.3', { set: { n: 'casa' }, cast: [O(28, 960, 'idle', 'happy')], objs: [ob('house', 790, 240, 0.4, 1.2, 'grow'), ob('bubble', 1140, 250, 0.9, 1.3, 'drop', { text: 'A CASA' })], mv: 'push', grade: 'warm' }),
  sp('0:39.2', { ins: ['panels', PAN], objs: [ob('flag', 790, 460, 0.2, 1.4, 'slide', { text: 'it' }), ob('cal', 1130, 460, 0.8, 1.4, 'on', { text: 'DURATA' }), ob('bubble', 960, 860, 1.4, 1.8, 'drop', { text: 'VARIA' })], mv: 'pull' }),
  sp('0:41.8', { ins: ['dots', DOTS], objs: [ob('warn', 960, 460, 0.2, 2.4, 'slam'), ob('bubble', 960, 860, 0.9, 1.7, 'drop', { text: 'NO FONTE' })], mv: 'push', grade: 'warm' }),
  sp('0:46.1', { ...NUM('4', 'dollar') }),
  sp('0:48.3', { ins: ['dots', DOTS], objs: [ob('dollar', 960, 440, 0.2, 2.6, 'slam'), ob('bubble', 960, 860, 0.9, 1.9, 'drop', { text: '47.000 $' })], mv: 'push', grade: 'warm' }),
  sp('0:52.4', { ins: ['panels', PAN], objs: [ob('platform', 960, 440, 0.2, 2.4, 'grow'), ob('bubble', 960, 860, 0.9, 1.9, 'drop', { text: '68.000 $' })], mv: 'pull' }),
  sp('0:56.2', { ins: ['dots', DOTS], objs: [st('LORDI', 960, 600, 0.3, '#c33631')], mv: 'punch', grade: 'warm' }),
  sp('0:58.5', { ins: ['panels', PAN], objs: [ob('doc', 960, 440, 0.2, 2.4, 'drop'), st('BLS 2025', 960, 860, 0.9, '#2a5cd0')], mv: 'pull' }),
  sp('1:02.4', { ins: ['dots', DOTS], objs: [ob('bubble', 960, 460, 0.2, 2.0, 'slam', { text: 'DATI USA' }), ob('flag', 960, 860, 0.9, 1.8, 'slide', { text: 'it' })], mv: 'push', grade: 'warm' }),
  sp('1:05.8', { ...NUM('5', 'wrench') }),
  sp('1:07.9', { set: PF, cast: [O(28, 960, 'hold', 'concerned')], objs: [ob('wrench', 790, 230, 0.4, 1.2, 'drop'), ob('platform', 1140, 260, 0.9, 1.0, 'grow')], mv: 'push' }),
  sp('1:11.0', { set: PF, cast: [O(28, 800, 'point', 'smile'), O(45, 1130, 'point', 'smile', { flip: true })], objs: [ob('crane', 960, 250, 0.4, 0.8, 'grow')], mv: 'push' }),
  sp('1:14.7', { ins: ['panels', PAN], objs: [ob('bubble', 960, 440, 0.2, 2.0, 'slam', { text: 'NESSUNO TI DICE' }), ob('warn', 960, 860, 0.9, 1.7, 'slam')], mv: 'pull' }),
  sp('1:18.2', { ins: ['dots', DOTS], objs: [ob('ecg', 760, 520, 0.2, 1.4, 'drop'), ob('lifebuoy', 960, 520, 0.8, 1.4, 'drop'), ob('doc', 1160, 520, 1.4, 1.4, 'drop')], mv: 'push', grade: 'warm' }),
  sp('1:21.2', { set: PF, cast: [O(28, 960, 'idle', 'deadpan')], objs: [ob('clock', 790, 230, 0.4, 1.3, 'on', { v: 6 }), ob('house', 1140, 250, 0.9, 1.1, 'grow')], mv: 'push', grade: 'dusk' }),
  sp('1:24.8', { ins: ['panels', PAN], objs: [ob('scales', 960, 460, 0.2, 2.4, 'drop'), ob('bubble', 960, 860, 0.9, 1.7, 'drop', { text: 'MEDIANA' })], mv: 'pull' }),
  sp('1:28.0', { set: PF, cast: [O(28, 960, 'idle', 'smile')], objs: [ob('heli', 790, 220, 0.4, 0.9, 'slide')], mv: 'push', grade: 'warm' }),
  sp('1:29.4', { phone: 'sub' }),
];

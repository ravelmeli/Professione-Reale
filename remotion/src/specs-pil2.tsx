import { Spec, CastSpec } from './engine';
const T = (s: string): number => { const [m, r] = s.split(':'); return Number(m) * 60 + Number(r); };
const P = (age: number, x: number, pose = 'idle', expr = 'smile', ex: any = {}): CastSpec => ['pil', x, pose, expr, { age, ...ex }];
const st = (text: string, x: number, y: number, a: number, col?: string) => ({ k: 'stamp', x, y, text, a, col, e: 'slam' });
const ob = (k: string, x: number, y: number, a: number, s = 1.8, e: any = 'slide', extra: any = {}) => ({ k, x, y, a, s, e, ...extra });
const PI = { n: 'pista' }; const CK = { n: 'cockpit' };
const sp = (t: string, s: Omit<Spec, 'a'>): Spec => ({ a: T(t), ...s });
const DOTS = '#c9c1a8'; const PAN = '#7aa3a0';
const NUM = (n: string, k: string, extra: any = {}) => ({ ins: ['dots', DOTS] as [string, string], objs: [ob('num', 960, 380, 0.1, 1.9, 'slam', { text: n }), ob(k, 960, 780, 0.6, 2.4, 'drop', extra)], mv: 'push', grade: 'warm' });
export const SPECS_PIL2: Spec[] = [
  sp('0:00.0', { set: PI, cast: [P(26, 960, 'point', 'happy')], objs: [ob('headset', 790, 200, 0.4, 1.1, 'drop'), ob('dollar', 1140, 240, 0.9, 1.2, 'slam')], mv: 'push' }),
  sp('0:03.1', { set: CK, cast: [P(26, 960, 'shrug', 'concerned')], objs: [ob('bubble', 960, 150, 0.3, 1.4, 'drop', { text: '?' })], mv: 'push', grade: 'dusk' }),
  sp('0:05.2', { ...NUM('1', 'coin') }),
  sp('0:06.2', { set: PI, cast: [P(21, 960, 'idle', 'concerned')], objs: [ob('coin', 790, 220, 0.4, 1.3, 'drop'), ob('cross', 1140, 240, 0.9, 1.1, 'slam')], mv: 'push', grade: 'dusk' }),
  sp('0:07.9', { ins: ['panels', PAN], objs: [ob('book', 960, 440, 0.2, 2.4, 'drop'), ob('bubble', 960, 860, 0.9, 1.9, 'drop', { text: 'A CARICO TUO' })], mv: 'pull' }),
  sp('0:10.3', { ins: ['dots', DOTS], objs: [ob('coin', 960, 440, 0.2, 2.6, 'slam'), ob('bubble', 960, 860, 0.9, 1.9, 'drop', { text: '90-160 MILA €' })], mv: 'push', grade: 'warm' }),
  sp('0:13.4', { ins: ['panels', PAN], objs: [st('STIME', 960, 460, 0.2, '#c33631'), ob('warn', 960, 860, 0.9, 1.6, 'slam')], mv: 'pull' }),
  sp('0:15.6', { ...NUM('2', 'flag', { text: 'it' }) }),
  sp('0:16.9', { set: PI, cast: [P(28, 960, 'point', 'smile')], objs: [ob('flag', 790, 230, 0.4, 1.1, 'slide', { text: 'it' }), ob('plane', 1140, 240, 0.9, 0.9, 'slide')], mv: 'push' }),
  sp('0:18.1', { ins: ['dots', DOTS], objs: [ob('bubble', 960, 440, 0.2, 1.7, 'slam', { text: '~3.600 €/MESE' }), ob('bubble', 960, 860, 1.0, 1.7, 'drop', { text: 'LORDI' })], mv: 'push', grade: 'warm' }),
  sp('0:22.1', { ins: ['panels', PAN], objs: [ob('clock', 790, 460, 0.2, 1.6, 'on', { v: 3 }), ob('bubble', 1120, 460, 0.8, 1.3, 'drop', { text: '60 ORE' }), ob('plane', 960, 860, 1.4, 1.4, 'slide')], mv: 'pull' }),
  sp('0:26.4', { ins: ['dots', DOTS], objs: [ob('bubble', 960, 440, 0.2, 2.0, 'slam', { text: '28-35 MILA €' }), ob('cal', 960, 860, 0.9, 1.7, 'on', { text: 'ANNO' })], mv: 'push', grade: 'warm' }),
  sp('0:30.8', { ins: ['panels', PAN], objs: [ob('scales', 960, 440, 0.2, 2.4, 'drop'), ob('bubble', 960, 860, 0.9, 1.9, 'drop', { text: 'NON COINCIDONO' })], mv: 'pull' }),
  sp('0:32.8', { ...NUM('3', 'dollar') }),
  sp('0:33.8', { set: CK, cast: [P(28, 960, 'idle', 'smile')], objs: [ob('plane', 790, 210, 0.4, 0.9, 'slide'), ob('bubble', 1140, 250, 0.9, 1.2, 'drop', { text: 'USA' })], mv: 'push' }),
  sp('0:35.2', { ins: ['dots', DOTS], objs: [ob('dollar', 960, 440, 0.2, 2.6, 'slam'), ob('bubble', 960, 860, 0.9, 2.0, 'drop', { text: '92-102 $/ORA' })], mv: 'push', grade: 'warm' }),
  sp('0:39.8', { ins: ['panels', PAN], objs: [ob('doc', 960, 440, 0.2, 2.4, 'drop'), ob('bubble', 960, 860, 0.9, 1.7, 'drop', { text: 'FONTI DIVULG.' })], mv: 'pull' }),
  sp('0:43.9', { ...NUM('4', 'clock', { v: 3 }) }),
  sp('0:46.2', { ins: ['dots', DOTS], objs: [ob('clock', 960, 440, 0.2, 2.6, 'on', { v: 3 }), ob('bubble', 960, 860, 0.9, 1.7, 'drop', { text: 'A ORE DI VOLO' })], mv: 'push', grade: 'warm' }),
  sp('0:48.9', { ins: ['panels', PAN], objs: [ob('tick', 960, 440, 0.2, 2.4, 'slam'), ob('bubble', 960, 860, 0.9, 1.7, 'drop', { text: 'ORE GARANTITE' })], mv: 'pull' }),
  sp('0:51.4', { ins: ['dots', DOTS], objs: [ob('bubble', 960, 440, 0.2, 2.0, 'slam', { text: '85-115 MILA $' }), ob('cal', 960, 860, 0.9, 1.7, 'on', { text: '1° ANNO' })], mv: 'push', grade: 'warm' }),
  sp('0:56.3', { ...NUM('5', 'doc') }),
  sp('0:57.2', { set: PI, cast: [P(26, 960, 'point', 'deadpan')], objs: [ob('bubble', 960, 150, 0.3, 1.4, 'drop', { text: 'CHIEDI' })], mv: 'push' }),
  sp('0:58.7', { ins: ['panels', PAN], objs: [ob('doc', 790, 460, 0.2, 1.4, 'drop'), ob('clock', 1130, 460, 0.8, 1.4, 'on', { v: 3 }), ob('bubble', 960, 860, 1.4, 1.9, 'drop', { text: 'LORDO O NETTO?' })], mv: 'pull' }),
  sp('1:04.0', { set: CK, cast: [P(26, 960, 'idle', 'smile')], objs: [ob('star', 790, 220, 0.4, 1.2, 'grow')], mv: 'push', grade: 'warm' }),
  sp('1:06.8', { set: CK, cast: [P(46, 960, 'idle', 'smile')], objs: [ob('plane', 790, 210, 0.4, 0.9, 'slide')], mv: 'push', grade: 'warm' }),
  sp('1:08.9', { ins: ['panels', PAN], objs: [ob('scales', 960, 440, 0.2, 2.4, 'drop'), ob('bubble', 960, 860, 0.9, 1.7, 'drop', { text: 'NON GARANZIA' })], mv: 'pull' }),
  sp('1:11.9', { phone: 'sub' }),
];

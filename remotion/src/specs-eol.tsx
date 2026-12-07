import { Spec, CastSpec } from './engine';
const T = (s: string): number => { const [m, r] = s.split(':'); return Number(m) * 60 + Number(r); };
const E = (age: number, x: number, pose = 'idle', expr = 'smile', ex: any = {}): CastSpec => ['eol', x, pose, expr, { age, ...ex }];
const st = (text: string, x: number, y: number, a: number, col?: string) => ({ k: 'stamp', x, y, text, a, col, e: 'slam' });
const ob = (k: string, x: number, y: number, a: number, s = 1.8, e: any = 'slide', extra: any = {}) => ({ k, x, y, a, s, e, ...extra });
const PA = { n: 'parco' };
const sp = (t: string, s: Omit<Spec, 'a'>): Spec => ({ a: T(t), ...s });
const DOTS = '#c9c1a8'; const PAN = '#7aa3a0'; const SKY = '#9fd0e8';
const NUM = (n: string, k: string, extra: any = {}) => ({ ins: ['dots', DOTS] as [string, string], objs: [ob('num', 960, 380, 0.1, 1.9, 'slam', { text: n }), ob(k, 960, 780, 0.6, 2.4, 'drop', extra)], mv: 'push', grade: 'warm' });
export const SPECS_EOL: Spec[] = [
  sp('0:00.0', { set: PA, cast: [E(28, 960, 'point', 'happy')], objs: [ob('bubble', 960, 150, 0.4, 1.4, 'drop', { text: '60 M +' })], mv: 'push' }),
  sp('0:03.5', { ins: ['dots', SKY], objs: [ob('turbine', 960, 480, 0.2, 2.8, 'grow'), ob('up', 960, 880, 0.9, 1.8, 'drop')], mv: 'push', grade: 'warm' }),
  sp('0:07.3', { ...NUM('1', 'wrench') }),
  sp('0:09.3', { set: PA, cast: [E(28, 960, 'hold', 'concerned')], objs: [ob('wrench', 790, 220, 0.4, 1.2, 'drop'), ob('turbine', 1140, 300, 0.9, 1.0, 'grow')], mv: 'push' }),
  sp('0:13.0', { ins: ['panels', PAN], objs: [ob('snow', 790, 460, 0.2, 1.6, 'grow'), ob('wind', 1130, 460, 0.8, 1.6, 'slide'), ob('bubble', 960, 860, 1.4, 1.9, 'drop', { text: 'ALL\'APERTO' })], mv: 'pull' }),
  sp('0:16.6', { ins: ['dots', SKY], objs: [ob('turbine', 790, 480, 0.2, 1.6, 'grow'), ob('wave', 1130, 520, 0.8, 1.6, 'slide'), ob('bubble', 960, 880, 1.4, 1.9, 'drop', { text: 'A TERRA / IN MARE' })], mv: 'push', grade: 'warm' }),
  sp('0:20.5', { ...NUM('2', 'ladder') }),
  sp('0:22.8', { ins: ['dots', SKY], objs: [ob('turbine', 960, 480, 0.2, 2.8, 'grow'), ob('bubble', 960, 880, 0.9, 1.9, 'drop', { text: '200 PIEDI' })], mv: 'push', grade: 'warm' }),
  sp('0:25.6', { ins: ['panels', PAN], objs: [ob('ladder', 960, 460, 0.2, 2.6, 'slide'), ob('bubble', 960, 860, 0.9, 1.9, 'drop', { text: '> 60 METRI' })], mv: 'pull' }),
  sp('0:27.6', { set: PA, cast: [E(28, 960, 'cheer', 'concerned')], objs: [ob('turbine', 790, 300, 0.4, 1.0, 'grow')], mv: 'push' }),
  sp('0:29.9', { ...NUM('3', 'cross') }),
  sp('0:32.0', { ins: ['dots', DOTS], objs: [ob('gradcap', 960, 460, 0.2, 2.6, 'drop'), ob('cross', 960, 860, 0.9, 2.2, 'slam')], mv: 'push', grade: 'warm' }),
  sp('0:33.6', { ins: ['panels', PAN], objs: [ob('doc', 960, 440, 0.2, 2.6, 'drop'), ob('tick', 960, 860, 0.9, 2, 'slam')], mv: 'pull' }),
  sp('0:36.4', { ins: ['dots', DOTS], objs: [ob('book', 960, 460, 0.2, 2.4, 'drop'), ob('bubble', 960, 860, 0.9, 1.9, 'drop', { text: 'SCUOLA TECNICA' })], mv: 'push', grade: 'warm' }),
  sp('0:39.5', { set: PA, cast: [E(24, 960, 'idle', 'smile')], objs: [ob('cal', 790, 220, 0.4, 1.3, 'on', { text: 'FORMAZIONE' })], mv: 'push', grade: 'warm' }),
  sp('0:42.0', { ...NUM('4', 'dollar') }),
  sp('0:44.4', { ins: ['dots', DOTS], objs: [ob('dollar', 960, 440, 0.2, 2.6, 'slam'), ob('bubble', 960, 860, 0.9, 1.9, 'drop', { text: '64.000 $' })], mv: 'push', grade: 'warm' }),
  sp('0:48.8', { ins: ['dots', DOTS], objs: [st('LORDI', 960, 600, 0.3, '#c33631')], mv: 'punch', grade: 'warm' }),
  sp('0:51.3', { set: PA, cast: [E(24, 960, 'idle', 'sad')], objs: [ob('bubble', 960, 150, 0.4, 1.4, 'drop', { text: '< 49.000 $' })], mv: 'push' }),
  sp('0:54.6', { set: PA, cast: [E(45, 960, 'cheer', 'happy')], objs: [ob('bubble', 960, 150, 0.4, 1.4, 'drop', { text: '> 92.000 $' }), ob('star', 790, 480, 0.9, 1.3, 'grow')], mv: 'push', grade: 'warm' }),
  sp('0:58.1', { ...NUM('5', 'up') }),
  sp('1:00.9', { ins: ['dots', DOTS], objs: [ob('bubble', 960, 480, 0.2, 2.4, 'slam', { text: '+30%' }), ob('cal', 960, 860, 0.9, 1.7, 'on', { text: '2035' })], mv: 'punch', grade: 'warm' }),
  sp('1:03.5', { ins: ['panels', PAN], objs: [ob('up', 960, 460, 0.2, 2.6, 'drop'), ob('bubble', 960, 860, 0.9, 1.6, 'drop', { text: 'OLTRE LA MEDIA' })], mv: 'pull' }),
  sp('1:06.5', { ins: ['panels', PAN], objs: [ob('doc', 960, 440, 0.2, 2.4, 'drop'), st('BLS 2025', 960, 860, 0.9, '#2a5cd0')], mv: 'pull' }),
  sp('1:10.5', { ins: ['dots', DOTS], objs: [ob('bubble', 960, 460, 0.2, 2.0, 'slam', { text: 'DATI USA' }), ob('flag', 960, 860, 0.9, 1.8, 'slide', { text: 'it' })], mv: 'push', grade: 'warm' }),
  sp('1:13.9', { ins: ['panels', PAN], objs: [ob('scales', 960, 460, 0.2, 2.4, 'drop'), ob('bubble', 960, 860, 0.9, 1.7, 'drop', { text: 'MEDIANA' })], mv: 'pull' }),
  sp('1:17.3', { set: PA, cast: [E(30, 960, 'idle', 'smile')], objs: [ob('wind', 790, 230, 0.4, 1.3, 'slide')], mv: 'push', grade: 'warm' }),
  sp('1:20.6', { phone: 'sub' }),
];

import { Spec, CastSpec } from './engine';
const T = (s: string): number => { const [m, r] = s.split(':'); return Number(m) * 60 + Number(r); };
const G = (age: number, x: number, pose = 'idle', expr = 'smile', ex: any = {}): CastSpec => ['ig', x, pose, expr, { age, ...ex }];
const st = (text: string, x: number, y: number, a: number, col?: string) => ({ k: 'stamp', x, y, text, a, col, e: 'slam' });
const ob = (k: string, x: number, y: number, a: number, s = 1.8, e: any = 'slide', extra: any = {}) => ({ k, x, y, a, s, e, ...extra });
const ST = { n: 'studio' };
const sp = (t: string, s: Omit<Spec, 'a'>): Spec => ({ a: T(t), ...s });
const DOTS = '#c9c1a8'; const PAN = '#7aa3a0';
const NUM = (n: string, k: string, extra: any = {}) => ({ ins: ['dots', DOTS] as [string, string], objs: [ob('num', 960, 380, 0.1, 1.9, 'slam', { text: n }), ob(k, 960, 780, 0.6, 2.4, 'drop', extra)], mv: 'push', grade: 'warm' });
export const SPECS_IG: Spec[] = [
  sp('0:00.0', { set: ST, cast: [G(28, 960, 'point', 'happy')], objs: [ob('tooth', 790, 230, 0.4, 1.0, 'drop'), ob('cross', 1140, 240, 0.9, 1.0, 'slam')], mv: 'push' }),
  sp('0:03.5', { set: ST, cast: [G(28, 960, 'cheer', 'happy')], objs: [ob('dollar', 790, 230, 0.4, 1.2, 'slam'), ob('bubble', 1140, 250, 0.9, 1.3, 'drop', { text: '~100.000 $' })], mv: 'push', grade: 'warm' }),
  sp('0:07.4', { ...NUM('1', 'tooth') }),
  sp('0:08.8', { set: ST, cast: [G(28, 960, 'idle', 'smile')], objs: [ob('dmirror', 790, 230, 0.4, 1.1, 'drop')], mv: 'push' }),
  sp('0:10.1', { ins: ['panels', PAN], objs: [ob('tooth', 790, 460, 0.2, 1.6, 'drop'), ob('brush', 1130, 460, 0.8, 1.6, 'slide'), ob('bubble', 960, 860, 1.4, 1.9, 'drop', { text: 'PREVENZIONE' })], mv: 'pull' }),
  sp('0:13.3', { ...NUM('2', 'doc') }),
  sp('0:15.0', { ins: ['dots', DOTS], objs: [ob('doc', 960, 440, 0.2, 2.4, 'drop'), ob('bubble', 960, 860, 0.9, 1.9, 'drop', { text: 'ASSOCIATE' })], mv: 'push', grade: 'warm' }),
  sp('0:17.6', { ins: ['panels', PAN], objs: [ob('clock', 960, 440, 0.2, 2.4, 'on', { v: 3 }), ob('cross', 960, 860, 0.9, 2.0, 'slam')], mv: 'pull' }),
  sp('0:20.7', { ...NUM('3', 'dollar') }),
  sp('0:22.3', { ins: ['dots', DOTS], objs: [ob('dollar', 960, 440, 0.2, 2.6, 'slam'), ob('bubble', 960, 860, 0.9, 1.9, 'drop', { text: '98.000 $' })], mv: 'push', grade: 'warm' }),
  sp('0:25.0', { ins: ['dots', DOTS], objs: [st('LORDI', 960, 600, 0.3, '#c33631')], mv: 'punch', grade: 'warm' }),
  sp('0:27.8', { set: ST, cast: [G(24, 960, 'idle', 'sad')], objs: [ob('bubble', 960, 150, 0.4, 1.4, 'drop', { text: '< 75.000 $' })], mv: 'push' }),
  sp('0:31.0', { set: ST, cast: [G(50, 960, 'cheer', 'happy')], objs: [ob('bubble', 960, 150, 0.4, 1.4, 'drop', { text: '> 126.000 $' }), ob('star', 790, 480, 0.9, 1.3, 'grow')], mv: 'push', grade: 'warm' }),
  sp('0:34.3', { ins: ['panels', PAN], objs: [ob('doc', 960, 440, 0.2, 2.4, 'drop'), st('BLS 2025', 960, 860, 0.9, '#2a5cd0')], mv: 'pull' }),
  sp('0:38.7', { ...NUM('4', 'up') }),
  sp('0:40.7', { ins: ['dots', DOTS], objs: [ob('bubble', 960, 480, 0.2, 2.2, 'slam', { text: '+8%' }), ob('cal', 960, 860, 0.9, 1.7, 'on', { text: '2035' })], mv: 'punch', grade: 'warm' }),
  sp('0:44.5', { ins: ['panels', PAN], objs: [ob('up', 960, 440, 0.2, 2.6, 'drop'), ob('bubble', 960, 860, 0.9, 1.6, 'drop', { text: 'OLTRE LA MEDIA' })], mv: 'pull' }),
  sp('0:47.2', { ins: ['dots', DOTS], objs: [ob('bubble', 960, 480, 0.2, 2.0, 'slam', { text: '17.900' }), ob('family', 960, 860, 0.9, 1.6, 'drop')], mv: 'push', grade: 'warm' }),
  sp('0:50.3', { ...NUM('5', 'flag', { text: 'it' }) }),
  sp('0:51.6', { ins: ['dots', DOTS], objs: [ob('bubble', 960, 460, 0.2, 2.0, 'slam', { text: 'DATI USA' }), ob('flag', 960, 860, 0.9, 1.8, 'slide', { text: 'it' })], mv: 'push', grade: 'warm' }),
  sp('0:54.2', { ins: ['panels', PAN], objs: [ob('warn', 960, 460, 0.2, 2.4, 'slam'), ob('bubble', 960, 860, 0.9, 1.7, 'drop', { text: 'NO CIFRE' })], mv: 'pull' }),
  sp('0:56.6', { ins: ['dots', DOTS], objs: [ob('doc', 960, 460, 0.2, 2.4, 'drop'), ob('bubble', 960, 860, 0.9, 1.9, 'drop', { text: 'REQUISITI' })], mv: 'push', grade: 'warm' }),
  sp('0:59.9', { ins: ['panels', PAN], objs: [ob('scales', 960, 460, 0.2, 2.4, 'drop'), ob('bubble', 960, 860, 0.9, 1.7, 'drop', { text: 'MEDIANA' })], mv: 'pull' }),
  sp('1:03.0', { set: ST, cast: [G(28, 960, 'idle', 'smile')], objs: [ob('dmirror', 790, 230, 0.4, 1.1, 'drop'), ob('tooth', 1140, 240, 0.9, 1.0, 'drop')], mv: 'push', grade: 'warm' }),
  sp('1:06.0', { phone: 'sub' }),
];

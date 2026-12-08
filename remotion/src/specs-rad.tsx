import { Spec, CastSpec } from './engine';
const T = (s: string): number => { const [m, r] = s.split(':'); return Number(m) * 60 + Number(r); };
const R = (age: number, x: number, pose = 'idle', expr = 'smile', ex: any = {}): CastSpec => ['rad', x, pose, expr, { age, ...ex }];
const st = (text: string, x: number, y: number, a: number, col?: string) => ({ k: 'stamp', x, y, text, a, col, e: 'slam' });
const ob = (k: string, x: number, y: number, a: number, s = 1.8, e: any = 'slide', extra: any = {}) => ({ k, x, y, a, s, e, ...extra });
const RA = { n: 'radiologia' };
const sp = (t: string, s: Omit<Spec, 'a'>): Spec => ({ a: T(t), ...s });
const DOTS = '#c9c1a8'; const PAN = '#7aa3a0';
const NUM = (n: string, k: string, extra: any = {}) => ({ ins: ['dots', DOTS] as [string, string], objs: [ob('num', 960, 380, 0.1, 1.9, 'slam', { text: n }), ob(k, 960, 780, 0.6, 2.4, 'drop', extra)], mv: 'push', grade: 'warm' });
export const SPECS_RAD: Spec[] = [
  sp('0:00.0', { set: RA, cast: [R(30, 960, 'point', 'happy')], objs: [ob('xray', 790, 230, 0.4, 1.0, 'drop')], mv: 'push' }),
  sp('0:03.0', { set: RA, cast: [R(30, 960, 'shrug', 'concerned')], objs: [ob('coin', 790, 220, 0.4, 1.2, 'drop'), ob('bubble', 1140, 250, 0.9, 1.3, 'drop', { text: '?' })], mv: 'push', grade: 'dusk' }),
  sp('0:06.8', { ...NUM('1', 'xray') }),
  sp('0:08.3', { set: RA, cast: [R(30, 960, 'hold', 'smile')], objs: [ob('mri', 790, 230, 0.4, 1.0, 'grow')], mv: 'push' }),
  sp('0:10.9', { ins: ['panels', PAN], objs: [ob('xray', 790, 460, 0.2, 1.6, 'drop'), ob('mri', 1130, 460, 0.8, 1.6, 'grow'), ob('bubble', 960, 860, 1.4, 1.9, 'drop', { text: 'RX + RM' })], mv: 'pull' }),
  sp('0:13.7', { ...NUM('2', 'doc') }),
  sp('0:15.0', { ins: ['dots', DOTS], objs: [ob('doc', 960, 440, 0.2, 2.4, 'drop'), ob('bubble', 960, 860, 0.9, 1.9, 'drop', { text: 'ASSOCIATE' })], mv: 'push', grade: 'warm' }),
  sp('0:18.0', { ins: ['panels', PAN], objs: [ob('gradcap', 960, 440, 0.2, 2.4, 'drop'), ob('cross', 960, 860, 0.9, 2.0, 'slam')], mv: 'pull' }),
  sp('0:21.0', { ...NUM('3', 'dollar') }),
  sp('0:22.2', { ins: ['dots', DOTS], objs: [ob('dollar', 960, 440, 0.2, 2.6, 'slam'), ob('bubble', 960, 860, 0.9, 1.9, 'drop', { text: '81.000 $' })], mv: 'push', grade: 'warm' }),
  sp('0:25.4', { ins: ['dots', DOTS], objs: [st('LORDI', 960, 600, 0.3, '#c33631')], mv: 'punch', grade: 'warm' }),
  sp('0:27.4', { ins: ['panels', PAN], objs: [ob('mri', 960, 440, 0.2, 2.4, 'grow'), ob('bubble', 960, 860, 0.9, 1.9, 'drop', { text: '95.000 $' })], mv: 'pull' }),
  sp('0:30.0', { ins: ['dots', DOTS], objs: [ob('xray', 960, 440, 0.2, 2.2, 'drop'), ob('bubble', 960, 860, 0.9, 1.9, 'drop', { text: '80.000 $' })], mv: 'push', grade: 'warm' }),
  sp('0:32.8', { ins: ['panels', PAN], objs: [ob('doc', 960, 440, 0.2, 2.4, 'drop'), st('BLS 2025', 960, 860, 0.9, '#2a5cd0')], mv: 'pull' }),
  sp('0:36.4', { ...NUM('4', 'up') }),
  sp('0:38.7', { ins: ['dots', DOTS], objs: [ob('bubble', 960, 480, 0.2, 2.2, 'slam', { text: '+5%' }), ob('cal', 960, 860, 0.9, 1.7, 'on', { text: '2035' })], mv: 'punch', grade: 'warm' }),
  sp('0:42.0', { ins: ['panels', PAN], objs: [ob('up', 960, 440, 0.2, 2.6, 'drop'), ob('bubble', 960, 860, 0.9, 1.6, 'drop', { text: 'OLTRE LA MEDIA' })], mv: 'pull' }),
  sp('0:45.3', { ...NUM('5', 'flag', { text: 'it' }) }),
  sp('0:46.6', { ins: ['dots', DOTS], objs: [ob('bubble', 960, 460, 0.2, 2.0, 'slam', { text: 'DATI USA' }), ob('flag', 960, 860, 0.9, 1.8, 'slide', { text: 'it' })], mv: 'push', grade: 'warm' }),
  sp('0:50.0', { ins: ['panels', PAN], objs: [ob('warn', 960, 460, 0.2, 2.4, 'slam'), ob('bubble', 960, 860, 0.9, 1.7, 'drop', { text: 'NO CIFRE' })], mv: 'pull' }),
  sp('0:54.8', { ins: ['dots', DOTS], objs: [ob('scales', 960, 460, 0.2, 2.4, 'drop'), ob('bubble', 960, 860, 0.9, 1.7, 'drop', { text: 'MEDIANA' })], mv: 'push', grade: 'warm' }),
  sp('0:57.8', { set: RA, cast: [R(30, 960, 'idle', 'smile')], objs: [ob('mri', 790, 230, 0.4, 1.0, 'grow')], mv: 'push', grade: 'warm' }),
  sp('1:01.2', { phone: 'sub' }),
];

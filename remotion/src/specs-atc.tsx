import { Spec, CastSpec } from './engine';
const T = (s: string): number => { const [m, r] = s.split(':'); return Number(m) * 60 + Number(r); };
const A = (age: number, x: number, pose = 'idle', expr = 'smile', ex: any = {}): CastSpec => ['atc', x, pose, expr, { age, ...ex }];
const C = (who: string, x: number, pose = 'idle', expr = 'smile', ex: any = {}): CastSpec => [who, x, pose, expr, ex];
const st = (text: string, x: number, y: number, a: number, col?: string) => ({ k: 'stamp', x, y, text, a, col, e: 'slam' });
const ob = (k: string, x: number, y: number, a: number, s = 1.8, e: any = 'slide', extra: any = {}) => ({ k, x, y, a, s, e, ...extra });
const TO = { n: 'torre' };
const UF = (sign: string, extra: any = {}) => ({ n: 'ufficio', sign, ...extra });
const sp = (t: string, s: Omit<Spec, 'a'>): Spec => ({ a: T(t), ...s });
const DOTS = '#c9c1a8'; const PAN = '#7aa3a0';
const NUM = (n: string, k: string, extra: any = {}) => ({ ins: ['dots', DOTS] as [string, string], objs: [ob('num', 960, 380, 0.1, 1.9, 'slam', { text: n }), ob(k, 960, 780, 0.6, 2.4, 'drop', extra)], mv: 'push', grade: 'warm' });
export const SPECS_ATC: Spec[] = [
  sp('0:00.0', { set: TO, cast: [A(30, 960, 'point', 'concerned')], objs: [ob('headset', 790, 200, 0.4, 1.1, 'drop'), ob('radar', 1140, 220, 0.9, 0.9, 'grow')], mv: 'push' }),
  sp('0:05.1', { set: TO, cast: [A(30, 960, 'point', 'deadpan')], objs: [ob('plane', 800, 200, 0.4, 0.9, 'slide'), ob('bubble', 1140, 250, 0.9, 1.3, 'drop', { text: 'QUI' })], mv: 'push' }),
  sp('0:07.6', { ins: ['dots', DOTS], objs: [ob('plane', 760, 480, 0.2, 1.8, 'slide'), ob('cross', 1170, 480, 0.9, 1.8, 'slam'), ob('bubble', 960, 860, 1.4, 1.6, 'drop', { text: 'NO' })], mv: 'push', grade: 'warm' }),
  sp('0:10.7', { ...NUM('1', 'radar') }),
  sp('0:12.6', { ins: ['panels', PAN], objs: [ob('plane', 760, 460, 0.2, 1.4, 'slide'), ob('plane', 1160, 460, 0.8, 1.4, 'slide'), ob('bubble', 960, 860, 1.4, 1.8, 'drop', { text: 'DISTANZA' })], mv: 'pull' }),
  sp('0:15.6', { ins: ['dots', DOTS], objs: [ob('radar', 960, 480, 0.2, 2.2, 'grow'), ob('tick', 960, 860, 0.9, 1.8, 'slam')], mv: 'push', grade: 'warm' }),
  sp('0:17.5', { ...NUM('2', 'flag', { text: 'it' }) }),
  sp('0:21.2', { set: UF('LICENZA'), cast: [A(22, 800, 'idle', 'concerned'), C('marta', 1130, 'talk', 'deadpan', { flip: true })], objs: [ob('doc', 960, 360, 0.6, 1.1, 'drop')], mv: 'push' }),
  sp('0:24.0', { ins: ['panels', PAN], objs: [ob('doc', 960, 440, 0.2, 2.4, 'drop'), ob('bubble', 960, 860, 0.9, 1.8, 'drop', { text: 'UE 2015/340' })], mv: 'pull' }),
  sp('0:26.9', { set: TO, cast: [A(22, 800, 'hold', 'concerned'), A(45, 1130, 'point', 'smile', { flip: true })], objs: [ob('headset', 960, 200, 0.4, 1.1, 'drop')], mv: 'push' }),
  sp('0:30.5', { ins: ['dots', DOTS], objs: [ob('tower', 960, 460, 0.2, 2.4, 'grow'), ob('bubble', 960, 860, 0.9, 1.5, 'drop', { text: 'SPECIALIZZ.' })], mv: 'push', grade: 'warm' }),
  sp('0:34.8', { ins: ['panels', PAN], objs: [ob('bubble', 960, 440, 0.2, 2.2, 'slam', { text: '18+' }), ob('cal', 960, 860, 0.9, 1.7, 'on', { text: 'ANNI' })], mv: 'pull' }),
  sp('0:37.2', { ins: ['dots', DOTS], objs: [ob('flag', 760, 480, 0.2, 1.7, 'slide', { text: 'it' }), ob('bubble', 1150, 480, 0.8, 1.6, 'drop', { text: 'ENGLISH' })], mv: 'push', grade: 'warm' }),
  sp('0:40.7', { ins: ['panels', PAN], objs: [ob('tower', 960, 440, 0.2, 2.2, 'grow'), ob('bubble', 960, 860, 0.9, 2.2, 'drop', { text: 'ENAV' })], mv: 'pull' }),
  sp('0:45.4', { ins: ['dots', DOTS], objs: [ob('milhelm', 960, 480, 0.2, 2.4, 'drop'), ob('bubble', 960, 860, 0.9, 1.7, 'drop', { text: 'AERONAUTICA' })], mv: 'push', grade: 'warm' }),
  sp('0:48.3', { ...NUM('3', 'dollar') }),
  sp('0:50.1', { ins: ['dots', DOTS], objs: [ob('dollar', 960, 440, 0.2, 2.6, 'slam'), ob('bubble', 960, 860, 0.9, 1.9, 'drop', { text: '148.000 $' })], mv: 'push', grade: 'warm' }),
  sp('0:53.6', { ins: ['dots', DOTS], objs: [st('LORDI', 960, 600, 0.3, '#c33631')], mv: 'punch', grade: 'warm' }),
  sp('0:57.0', { set: TO, cast: [A(26, 960, 'idle', 'sad')], objs: [ob('bubble', 960, 150, 0.4, 1.4, 'drop', { text: '< 78.000 $' })], mv: 'push' }),
  sp('1:00.7', { set: TO, cast: [A(50, 960, 'cheer', 'happy')], objs: [ob('bubble', 960, 150, 0.4, 1.4, 'drop', { text: '> 215.000 $' }), ob('star', 790, 480, 0.9, 1.3, 'grow')], mv: 'push', grade: 'warm' }),
  sp('1:04.3', { ins: ['panels', PAN], objs: [ob('doc', 960, 440, 0.2, 2.4, 'drop'), ob('bubble', 960, 860, 0.9, 1.8, 'drop', { text: 'ASSOCIATE' })], mv: 'pull' }),
  sp('1:08.0', { ins: ['panels', PAN], objs: [ob('doc', 960, 440, 0.2, 2.4, 'drop'), st('BLS 2025', 960, 860, 0.9, '#2a5cd0')], mv: 'pull' }),
  sp('1:12.1', { ...NUM('4', 'flag', { text: 'it' }) }),
  sp('1:14.3', { ins: ['dots', DOTS], objs: [ob('dollar', 960, 460, 0.2, 2.4, 'drop'), ob('cross', 960, 860, 0.9, 2.0, 'slam')], mv: 'push', grade: 'warm' }),
  sp('1:17.1', { ins: ['panels', PAN], objs: [ob('warn', 960, 460, 0.2, 2.4, 'slam'), ob('bubble', 960, 860, 0.9, 1.7, 'drop', { text: 'NO FONTE' })], mv: 'pull' }),
  sp('1:19.6', { ...NUM('5', 'up') }),
  sp('1:21.3', { ins: ['dots', DOTS], objs: [ob('bubble', 960, 480, 0.2, 2.2, 'slam', { text: '+2%' }), ob('cal', 960, 860, 0.9, 1.7, 'on', { text: '2035' })], mv: 'punch', grade: 'warm' }),
  sp('1:24.7', { set: TO, cast: [A(30, 960, 'shrug', 'deadpan')], objs: [ob('bubble', 960, 150, 0.3, 1.4, 'drop', { text: 'LENTA' })], mv: 'push' }),
  sp('1:27.8', { set: TO, cast: [A(30, 960, 'idle', 'smile')], objs: [ob('radar', 790, 220, 0.4, 0.9, 'grow'), ob('plane', 1140, 220, 0.9, 0.8, 'slide')], mv: 'push', grade: 'warm' }),
  sp('1:31.2', { phone: 'sub' }),
];

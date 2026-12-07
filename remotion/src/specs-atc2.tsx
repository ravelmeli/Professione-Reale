import { Spec, CastSpec } from './engine';
const T = (s: string): number => { const [m, r] = s.split(':'); return Number(m) * 60 + Number(r); };
const A = (age: number, x: number, pose = 'idle', expr = 'smile', ex: any = {}): CastSpec => ['atc', x, pose, expr, { age, ...ex }];
const st = (text: string, x: number, y: number, a: number, col?: string) => ({ k: 'stamp', x, y, text, a, col, e: 'slam' });
const ob = (k: string, x: number, y: number, a: number, s = 1.8, e: any = 'slide', extra: any = {}) => ({ k, x, y, a, s, e, ...extra });
const TO = { n: 'torre' };
const sp = (t: string, s: Omit<Spec, 'a'>): Spec => ({ a: T(t), ...s });
const DOTS = '#c9c1a8'; const PAN = '#7aa3a0';
const NUM = (n: string, k: string, extra: any = {}) => ({ ins: ['dots', DOTS] as [string, string], objs: [ob('num', 960, 380, 0.1, 1.9, 'slam', { text: n }), ob(k, 960, 780, 0.6, 2.4, 'drop', extra)], mv: 'push', grade: 'warm' });
export const SPECS_ATC2: Spec[] = [
  sp('0:00.0', { set: TO, cast: [A(30, 960, 'point', 'concerned')], objs: [ob('dollar', 790, 200, 0.3, 1.2, 'slam'), ob('bubble', 1140, 250, 0.9, 1.4, 'drop', { text: '150.000 $' })], mv: 'push' }),
  sp('0:04.4', { ins: ['panels', PAN], objs: [ob('chart', 960, 440, 0.2, 2.6, 'drop'), ob('bubble', 960, 860, 0.9, 1.7, 'drop', { text: 'I DATI' })], mv: 'pull' }),
  sp('0:06.5', { ...NUM('1', 'radar') }),
  sp('0:08.1', { set: TO, cast: [A(30, 960, 'idle', 'smile')], objs: [ob('radar', 790, 220, 0.4, 0.9, 'grow'), ob('plane', 1140, 220, 0.9, 0.8, 'slide')], mv: 'push', grade: 'warm' }),
  sp('0:10.6', { ins: ['dots', DOTS], objs: [ob('dollar', 960, 440, 0.2, 2.6, 'slam'), ob('bubble', 960, 860, 0.9, 1.9, 'drop', { text: '148.000 $' })], mv: 'push', grade: 'warm' }),
  sp('0:14.0', { ins: ['dots', DOTS], objs: [st('LORDI', 960, 600, 0.3, '#c33631')], mv: 'punch', grade: 'warm' }),
  sp('0:17.9', { set: TO, cast: [A(26, 960, 'idle', 'sad')], objs: [ob('bubble', 960, 150, 0.4, 1.4, 'drop', { text: '< 78.000 $' })], mv: 'push' }),
  sp('0:21.0', { set: TO, cast: [A(50, 960, 'cheer', 'happy')], objs: [ob('bubble', 960, 150, 0.4, 1.4, 'drop', { text: '> 215.000 $' }), ob('star', 790, 480, 0.9, 1.3, 'grow')], mv: 'push', grade: 'warm' }),
  sp('0:24.5', { ins: ['panels', PAN], objs: [ob('doc', 960, 440, 0.2, 2.4, 'drop'), st('BLS 2025', 960, 860, 0.9, '#2a5cd0')], mv: 'pull' }),
  sp('0:28.0', { ...NUM('2', 'warn') }),
  sp('0:30.0', { ins: ['dots', DOTS], objs: [ob('cross', 960, 460, 0.2, 2.4, 'slam'), ob('bubble', 960, 860, 0.9, 1.7, 'drop', { text: 'MANCANO' })], mv: 'push', grade: 'warm' }),
  sp('0:33.0', { ins: ['panels', PAN], objs: [ob('bubble', 960, 440, 0.2, 2.0, 'slam', { text: '2.000 → 4.000' }), ob('warn', 960, 860, 0.9, 1.7, 'slam')], mv: 'pull' }),
  sp('0:36.4', { ins: ['dots', DOTS], objs: [ob('scales', 960, 460, 0.2, 2.4, 'drop'), ob('bubble', 960, 860, 0.9, 1.7, 'drop', { text: 'OBIETTIVO?' })], mv: 'push', grade: 'warm' }),
  sp('0:39.1', { ...NUM('3', 'tick') }),
  sp('0:40.5', { set: TO, cast: [A(30, 960, 'idle', 'smile')], objs: [ob('bubble', 960, 150, 0.3, 1.5, 'drop', { text: 'VERO?' })], mv: 'push' }),
  sp('0:42.7', { ins: ['dots', DOTS], objs: [ob('bubble', 960, 440, 0.2, 2.2, 'slam', { text: '2.028' }), ob('cal', 960, 860, 0.9, 1.7, 'on', { text: 'ALLIEVI 2025' })], mv: 'punch', grade: 'warm' }),
  sp('0:46.0', { ins: ['panels', PAN], objs: [ob('star', 960, 460, 0.2, 2.4, 'grow'), ob('bubble', 960, 860, 0.9, 1.7, 'drop', { text: 'RECORD 2008' })], mv: 'pull' }),
  sp('0:49.0', { ins: ['dots', DOTS], objs: [ob('cal', 960, 440, 0.2, 2.0, 'on', { text: '2013-2023' }), ob('bubble', 960, 860, 0.9, 2.0, 'drop', { text: '2/3 ASSUNTI' })], mv: 'push', grade: 'warm' }),
  sp('0:53.9', { ...NUM('4', 'book') }),
  sp('0:56.1', { ins: ['panels', PAN], objs: [ob('clock', 960, 460, 0.2, 2.4, 'on', { v: 3 }), ob('bubble', 960, 860, 0.9, 1.7, 'drop', { text: 'FORMAZIONE' })], mv: 'pull' }),
  sp('0:58.5', { ins: ['dots', DOTS], objs: [ob('doc', 960, 440, 0.2, 2.4, 'drop'), ob('bubble', 960, 860, 0.9, 1.7, 'drop', { text: 'ASSOCIATE' })], mv: 'push', grade: 'warm' }),
  sp('1:00.6', { set: TO, cast: [A(26, 960, 'hold', 'concerned')], objs: [ob('headset', 790, 200, 0.4, 1.1, 'drop'), ob('cal', 1140, 230, 0.9, 1.3, 'on', { text: 'ANNI' })], mv: 'push' }),
  sp('1:02.8', { ...NUM('5', 'up') }),
  sp('1:05.0', { ins: ['dots', DOTS], objs: [ob('bubble', 960, 440, 0.2, 2.2, 'slam', { text: '8.900+' }), ob('cal', 960, 860, 0.9, 1.7, 'on', { text: 'ENTRO 2028' })], mv: 'punch', grade: 'warm' }),
  sp('1:10.2', { ins: ['panels', PAN], objs: [ob('bubble', 960, 460, 0.2, 2.0, 'slam', { text: 'DATI USA' }), ob('flag', 960, 860, 0.9, 1.8, 'slide', { text: 'it' })], mv: 'pull' }),
  sp('1:13.3', { ins: ['dots', DOTS], objs: [ob('scales', 960, 460, 0.2, 2.4, 'drop'), ob('bubble', 960, 860, 0.9, 1.7, 'drop', { text: 'MEDIANA' })], mv: 'push', grade: 'warm' }),
  sp('1:16.8', { set: TO, cast: [A(30, 960, 'shrug', 'deadpan')], objs: [ob('bubble', 960, 150, 0.4, 1.6, 'drop', { text: 'NESSUNO?' })], mv: 'push' }),
  sp('1:20.0', { set: TO, cast: [A(30, 960, 'idle', 'smile')], objs: [ob('clock', 790, 220, 0.4, 1.3, 'on', { v: 9 }), ob('headset', 1140, 220, 0.9, 1.0, 'drop')], mv: 'push', grade: 'warm' }),
  sp('1:22.2', { phone: 'sub' }),
];

import { Spec, CastSpec } from './engine';
const T = (s: string): number => { const [m, r] = s.split(':'); return Number(m) * 60 + Number(r); };
const I = (age: number, x: number, pose = 'idle', expr = 'smile', ex: any = {}): CastSpec => ['inf', x, pose, expr, { age, ...ex }];
const C = (who: string, x: number, pose = 'idle', expr = 'smile', ex: any = {}): CastSpec => [who, x, pose, expr, ex];
const st = (text: string, x: number, y: number, a: number, col?: string) => ({ k: 'stamp', x, y, text, a, col, e: 'slam' });
const ob = (k: string, x: number, y: number, a: number, s = 1.8, e: any = 'slide', extra: any = {}) => ({ k, x, y, a, s, e, ...extra });
const CO = { n: 'corsia' };
const UF = (sign: string, extra: any = {}) => ({ n: 'ufficio', sign, ...extra });
const sp = (t: string, s: Omit<Spec, 'a'>): Spec => ({ a: T(t), ...s });
const DOTS = '#c9c1a8'; const PAN = '#7aa3a0'; const NIGHT = '#33406b';
const NUM = (n: string, k: string, extra: any = {}) => ({ ins: ['dots', DOTS] as [string, string], objs: [ob('num', 960, 380, 0.1, 1.9, 'slam', { text: n }), ob(k, 960, 780, 0.6, 2.4, 'drop', extra)], mv: 'push', grade: 'warm' });
export const SPECS_INF: Spec[] = [
  sp('0:00.0', { set: CO, cast: [I(28, 960, 'point', 'concerned')], objs: [ob('moon', 790, 200, 0.3, 1.2, 'grow'), ob('coin', 1140, 220, 0.9, 1.2, 'drop')], mv: 'push', grade: 'night' }),
  sp('0:03.5', { set: CO, cast: [I(28, 960, 'shrug', 'deadpan')], objs: [ob('bubble', 960, 150, 0.3, 1.3, 'drop', { text: '?' })], mv: 'push', grade: 'night' }),
  sp('0:05.2', { ...NUM('1', 'doc') }),
  sp('0:07.4', { set: UF('SANITA'), cast: [I(28, 800, 'idle', 'smile'), C('marta', 1130, 'talk', 'deadpan', { flip: true })], objs: [ob('doc', 960, 360, 0.6, 1.1, 'drop')], mv: 'push' }),
  sp('0:09.3', { ins: ['panels', PAN], objs: [ob('doc', 960, 440, 0.2, 2.4, 'drop'), ob('bubble', 960, 860, 0.9, 1.8, 'drop', { text: 'CCNL 22-24' })], mv: 'pull' }),
  sp('0:13.1', { ins: ['dots', DOTS], objs: [ob('cal', 960, 460, 0.2, 2.2, 'on', { text: '27 OTT 2025' }), ob('tick', 960, 860, 0.9, 1.8, 'slam')], mv: 'push', grade: 'warm' }),
  sp('0:16.4', { ins: ['dots', DOTS], objs: [ob('flag', 960, 480, 0.2, 2.2, 'slide', { text: 'it' }), st('LORDI', 960, 860, 0.9, '#c33631')], mv: 'push', grade: 'warm' }),
  sp('0:19.0', { ...NUM('2', 'moon') }),
  sp('0:21.1', { ins: ['panels', NIGHT], objs: [ob('moon', 790, 460, 0.2, 1.6, 'grow'), ob('clock', 1130, 460, 0.8, 1.5, 'on', { v: 10 }), ob('bubble', 960, 860, 1.4, 1.9, 'drop', { text: '22:00 → 6:00' })], mv: 'pull', grade: 'night' }),
  sp('0:24.7', { ins: ['dots', DOTS], objs: [ob('coin', 960, 440, 0.2, 2.6, 'slam'), ob('bubble', 960, 860, 0.9, 1.9, 'drop', { text: '4 € / ORA' })], mv: 'push', grade: 'warm' }),
  sp('0:27.1', { ins: ['panels', PAN], objs: [ob('bubble', 960, 440, 0.2, 1.9, 'slam', { text: 'PRIMA 2,74 €' }), ob('up', 960, 860, 0.9, 1.8, 'drop')], mv: 'pull' }),
  sp('0:29.5', { ...NUM('3', 'clock', { v: 3 }) }),
  sp('0:31.8', { ins: ['dots', DOTS], objs: [ob('bubble', 960, 440, 0.2, 1.9, 'slam', { text: '8 × 4 €' }), ob('bubble', 960, 860, 1.0, 2.0, 'drop', { text: '32 € LORDI' })], mv: 'punch', grade: 'warm' }),
  sp('0:36.8', { ins: ['panels', PAN], objs: [ob('bubble', 960, 440, 0.2, 1.9, 'slam', { text: 'CALCOLO MIO' }), ob('warn', 960, 860, 0.9, 1.8, 'slam')], mv: 'pull' }),
  sp('0:40.1', { ...NUM('4', 'coin') }),
  sp('0:42.5', { ins: ['dots', DOTS], objs: [ob('cal', 960, 440, 0.2, 2.2, 'on', { text: 'FESTIVO' }), ob('bubble', 960, 860, 0.9, 1.9, 'drop', { text: '2,55 € / ORA' })], mv: 'push', grade: 'warm' }),
  sp('0:45.4', { ins: ['panels', PAN], objs: [ob('clock', 960, 440, 0.2, 2.2, 'on', { v: 8 }), ob('bubble', 960, 860, 0.9, 1.9, 'drop', { text: '2,07 € / GIORNO' })], mv: 'pull' }),
  sp('0:48.3', { ...NUM('5', 'warn') }),
  sp('0:50.7', { set: UF('AZIENDA'), cast: [I(38, 800, 'point', 'smile'), C('dino', 1130, 'talk', 'deadpan', { flip: true })], objs: [ob('doc', 960, 360, 0.6, 1.1, 'drop')], mv: 'push' }),
  sp('0:54.4', { ins: ['dots', DOTS], objs: [st('LORDO', 960, 380, 0.2, '#c33631'), st('NETTO', 960, 760, 0.9, '#2a5cd0')], mv: 'punch', grade: 'warm' }),
  sp('0:59.0', { ins: ['panels', PAN], objs: [ob('doc', 960, 440, 0.2, 2.4, 'drop'), ob('cross', 960, 860, 0.9, 2, 'slam')], mv: 'pull' }),
  sp('1:01.7', { ins: ['dots', DOTS], objs: [ob('warn', 960, 460, 0.2, 2.4, 'slam'), ob('bubble', 960, 860, 0.9, 1.7, 'drop', { text: 'NO TABELLARE' })], mv: 'push', grade: 'warm' }),
  sp('1:05.2', { set: CO, cast: [I(30, 960, 'idle', 'deadpan')], objs: [ob('moon', 790, 200, 0.3, 1.2, 'grow'), ob('coin', 1140, 220, 0.9, 1.2, 'drop')], mv: 'push', grade: 'night' }),
  sp('1:07.8', { set: CO, cast: [I(30, 960, 'idle', 'smile')], objs: [ob('drip', 790, 330, 0.3, 1.2, 'grow'), ob('heart', 1140, 250, 0.9, 1.3, 'grow')], mv: 'push', grade: 'night' }),
  sp('1:11.1', { phone: 'sub' }),
];

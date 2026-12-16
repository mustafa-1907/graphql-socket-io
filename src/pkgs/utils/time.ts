export type TimeUnit = 'seconds' | 'minutes' | 'hours' | 'days' | 'ms';
export type SecondsSourceUnit = 'milliseconds' | 'seconds' | 'minutes' | 'hours' | 'days';

export function toMs(time: number, unit: TimeUnit): number {
  switch (unit) {
    case 'seconds':
      return time * 1000;
    case 'minutes':
      return time * 60 * 1000;
    case 'hours':
      return time * 60 * 60 * 1000;
    case 'days':
      return time * 24 * 60 * 60 * 1000;
    case 'ms':
    default:
      return time;
  }
}


export function toSeconds(time: number, unit: SecondsSourceUnit): number {
  switch (unit) {
    case 'milliseconds':
      return time / 1000;
    case 'minutes':
      return time * 60;
    case 'hours':
      return time * 60 * 60;
    case 'days':
      return time * 24 * 60 * 60;
    case 'seconds':
    default:
      return time;
  }
}
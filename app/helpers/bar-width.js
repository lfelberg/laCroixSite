import { helper } from '@ember/component/helper';
import { htmlSafe } from '@ember/string';

export default helper(function barWidth([percent]) {
  const clamped = Math.min(Math.max(percent || 0, 4), 100);
  return htmlSafe(`width: ${clamped}%`);
});

import t1 from './themes1.js';
import t2 from './themes2.js';
import t3 from './themes3.js';
import t4 from './themes4.js';
import grammar from './grammar.js';
import grammar2 from './grammar2.js';
import verbs from './verbs.js';
import survival from './survival.js';
import { falseFriends, guide } from './extra.js';

export default {
  themes: [...t1, ...t2, ...t3, ...t4],
  grammar: [...grammar, ...grammar2],
  verbs,
  survival,
  falseFriends,
  guide,
};

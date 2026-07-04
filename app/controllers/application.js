import Controller from '@ember/controller';
import { computed } from '@ember/object';

const FLAVORS = [
  { id: 'pamplemousse', name: 'Pamplemousse', emoji: '🍊', tagline: 'The icon. The legend.', year: 1992, notes: 'Bright ruby grapefruit with a bitter-sweet snap.', pairs: 'Beach towels and boomboxes.' },
  { id: 'lime', name: 'Lime', emoji: '🍋‍🟩', tagline: 'Zest in its purest form.', year: 1981, notes: 'Sharp, clean lime peel over crackling bubbles.', pairs: 'Taco night and neon sunglasses.' },
  { id: 'lemon', name: 'Lemon', emoji: '🍋', tagline: 'Sunshine, carbonated.', year: 1981, notes: 'Sun-warmed lemon with a powdery citrus finish.', pairs: 'Roller rinks at golden hour.' },
  { id: 'tangerine', name: 'Tangerine', emoji: '🧡', tagline: 'A dream in day-glo orange.', year: 2015, notes: 'Juicy mandarin brightness, zero pith.', pairs: 'Synthwave and convertible rides.' },
  { id: 'pure', name: 'Pure', emoji: '💎', tagline: 'Nothing but the sparkle.', year: 1981, notes: 'Just crisp, cold bubbles. A blank cassette for your palate.', pairs: 'Minimalists and maximal thirst.' },
  { id: 'berry', name: 'Berry', emoji: '🫐', tagline: 'Mixtape of the bramble.', year: 1998, notes: 'Dark blackberry-blueberry haze, softly sweet.', pairs: 'Late-night arcade runs.' },
  { id: 'cran-raspberry', name: 'Cran-Raspberry', emoji: '🍒', tagline: 'Tart attitude, big hair.', year: 1998, notes: 'Puckery cranberry cut with candied raspberry.', pairs: 'Aerobics class and leg warmers.' },
  { id: 'passionfruit', name: 'Passionfruit', emoji: '💜', tagline: 'Tropical power ballad.', year: 2014, notes: 'Floral, musky passionfruit with a tangy hook.', pairs: 'Slow dances under a disco ball.' },
  { id: 'peach-pear', name: 'Peach-Pear', emoji: '🍑', tagline: 'The soft-rock duet.', year: 2013, notes: 'Mellow peach fuzz harmonizing with crisp pear.', pairs: 'Sunday drives in a DeLorean.' },
  { id: 'coconut', name: 'Coconut', emoji: '🥥', tagline: 'Piña colada’s cool cousin.', year: 2013, notes: 'Creamy coconut aroma over bone-dry fizz.', pairs: 'Wave pools and zinc sunscreen.' },
  { id: 'apricot', name: 'Apricot', emoji: '🌅', tagline: 'Golden hour in a can.', year: 2015, notes: 'Honeyed apricot skin, gentle and warm.', pairs: 'Polaroids and jean jackets.' },
  { id: 'mango', name: 'Mango', emoji: '🥭', tagline: 'Turbo tropical.', year: 2016, notes: 'Ripe mango nectar with a sparkling edge.', pairs: 'Slushie machines and boardwalks.' },
  { id: 'key-lime', name: 'Key Lime', emoji: '🥧', tagline: 'Dessert without the fork.', year: 2018, notes: 'Zippy key lime with a graham-cracker whisper.', pairs: 'Miami Vice reruns.' },
  { id: 'limoncello', name: 'LimonCello', emoji: '🍸', tagline: 'La dolce vita, zero proof.', year: 2020, notes: 'Sweet Italian lemon-cream sparkle.', pairs: 'Vespas and vaporwave.' },
  { id: 'hi-biscus', name: 'Hi-Biscus', emoji: '🌺', tagline: 'Flower power, reborn.', year: 2019, notes: 'Tangy hibiscus petals, softly floral.', pairs: 'Hawaiian shirts, obviously.' },
  { id: 'beach-plum', name: 'Beach Plum', emoji: '🍇', tagline: 'Coastal cool.', year: 2021, notes: 'Dusky plum with a salt-air brightness.', pairs: 'Windbreakers and cassette decks.' },
  { id: 'black-razzberry', name: 'Black Razzberry', emoji: '🖤', tagline: 'The rebel flavor.', year: 2022, notes: 'Moody black raspberry with extra razz.', pairs: 'Leather jackets and synth solos.' },
  { id: 'watermelon', name: 'Watermelon', emoji: '🍉', tagline: 'Summer’s greatest hit.', year: 2023, notes: 'Fresh-cut watermelon, juicy and clean.', pairs: 'Slip-n-slides and jam shorts.' },
  { id: 'cherry-lime', name: 'Cherry Lime', emoji: '🍒', tagline: 'The soda-fountain classic.', year: 2020, notes: 'Maraschino cherry twisted with lime rickey.', pairs: 'Drive-in movies.' },
  { id: 'mojito', name: 'Mojito', emoji: '🌿', tagline: 'Minty, but make it fizzy.', year: 2019, notes: 'Cool mint and lime, no muddling required.', pairs: 'Rooftop sunsets and keytar riffs.' }
];

const SEED_VOTES = {
  'pamplemousse': 42, 'lime': 37, 'passionfruit': 29, 'cran-raspberry': 24,
  'coconut': 19, 'tangerine': 15, 'black-razzberry': 12, 'peach-pear': 9
};

const VOTES_KEY = 'lacroix-votes';
const MY_VOTE_KEY = 'lacroix-my-vote';

export default Controller.extend({
  flavors: FLAVORS,
  selectedFlavor: null,
  votes: null,
  myVote: null,
  votesVersion: 0,

  init() {
    this._super(...arguments);
    let votes = null;
    let myVote = null;
    try {
      votes = JSON.parse(window.localStorage.getItem(VOTES_KEY));
      myVote = window.localStorage.getItem(MY_VOTE_KEY);
    } catch (e) {
      votes = null;
    }
    this.setProperties({
      votes: votes || Object.assign({}, SEED_VOTES),
      myVote
    });
  },

  totalVotes: computed('votesVersion', function() {
    return Object.values(this.votes).reduce((sum, n) => sum + n, 0);
  }),

  topFlavors: computed('votesVersion', function() {
    const votes = this.votes;
    const total = Object.values(votes).reduce((sum, n) => sum + n, 0);
    return this.flavors
      .map((flavor) => ({ flavor, count: votes[flavor.id] || 0 }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5)
      .map((entry, index) => Object.assign({}, entry, {
        rank: index + 1,
        percent: total ? Math.round((100 * entry.count) / total) : 0
      }));
  }),

  persist() {
    try {
      window.localStorage.setItem(VOTES_KEY, JSON.stringify(this.votes));
      if (this.myVote) {
        window.localStorage.setItem(MY_VOTE_KEY, this.myVote);
      }
    } catch (e) {
      // private browsing — poll still works for the session
    }
  },

  actions: {
    openFlavor(flavor) {
      this.set('selectedFlavor', flavor);
    },

    closeModal() {
      this.set('selectedFlavor', null);
    },

    stopBubbling() {},

    vote(flavor) {
      if (this.myVote === flavor.id) {
        return;
      }
      const votes = Object.assign({}, this.votes);
      if (this.myVote) {
        votes[this.myVote] = Math.max((votes[this.myVote] || 1) - 1, 0);
      }
      votes[flavor.id] = (votes[flavor.id] || 0) + 1;
      this.setProperties({ votes, myVote: flavor.id });
      this.incrementProperty('votesVersion');
      this.persist();
    }
  }
});

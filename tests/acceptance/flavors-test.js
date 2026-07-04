import { module, test } from 'qunit';
import { visit, click } from '@ember/test-helpers';
import { setupApplicationTest } from 'ember-qunit';

module('Acceptance | flavors', function(hooks) {
  setupApplicationTest(hooks);

  hooks.beforeEach(function() {
    window.localStorage.removeItem('lacroix-votes');
    window.localStorage.removeItem('lacroix-my-vote');
  });

  test('flavor tiles render and open a detail modal', async function(assert) {
    await visit('/');

    assert.dom('.tile').exists({ count: 20 });
    assert.dom('.modal').doesNotExist();

    await click('.tile-pamplemousse');
    assert.dom('.modal').exists();
    assert.dom('.modal-title').hasText('Pamplemousse');
    assert.dom('.modal-card').includesText('Debuted:');

    await click('.modal-close');
    assert.dom('.modal').doesNotExist();
  });

  test('poll shows top five and records a vote', async function(assert) {
    await visit('/');

    assert.dom('.poll-row').exists({ count: 5 });

    await click('.tile-mojito');
    assert.dom('.vote-button').includesText('Mojito');

    await click('.vote-button');
    assert.dom('.vote-done').exists();
    assert.dom('.tile-mojito .tile-badge').exists();
  });

  test('voting again moves the vote instead of double counting', async function(assert) {
    await visit('/');

    await click('.tile-mojito');
    await click('.vote-button');
    await click('.modal-close');

    const totalBefore = this.element.querySelector('.poll-total').textContent;

    await click('.tile-lime');
    await click('.vote-button');
    await click('.modal-close');

    const totalAfter = this.element.querySelector('.poll-total').textContent;
    assert.equal(totalAfter, totalBefore, 'total votes unchanged when switching favorite');
    assert.dom('.tile-lime .tile-badge').exists();
    assert.dom('.tile-mojito .tile-badge').doesNotExist();
  });
});

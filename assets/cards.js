// Flashcards: tap to turn over. "Got it" is remembered in this browser.
(() => {
  const deck = document.querySelector('.deck');
  const key = 'pp419.cards.' + deck.dataset.topic;
  const all = [...deck.querySelectorAll('.flash')];
  const id = c => c.querySelector('.front').textContent.trim();
  let got = [];
  try { got = JSON.parse(localStorage.getItem(key)) || []; } catch (e) {}
  const save = () => { try { localStorage.setItem(key, JSON.stringify(got)); } catch (e) {} };
  let queue = all.filter(c => !got.includes(id(c)));

  const make = (label, fn) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.addEventListener('click', fn); return b; };
  const count = document.createElement('p'); count.className = 'count'; count.setAttribute('aria-live', 'polite');
  const done = document.createElement('p'); done.className = 'empty'; done.textContent = 'You have got every card in this topic.';
  const turn = (card, back) => { card.querySelector('.front').hidden = back; card.querySelector('.back').hidden = !back; card.classList.toggle('turned', back); };
  const show = () => {
    all.forEach(c => { c.hidden = c !== queue[0]; turn(c, false); });
    const known = all.filter(c => got.includes(id(c))).length;
    count.textContent = `${known} of ${all.length} got · ${queue.length} left`;
    done.hidden = queue.length > 0;
    again.disabled = good.disabled = !queue.length;
  };
  const again = make('Again', () => { queue.push(queue.shift()); show(); });
  const good = make('Got it', () => { got.push(id(queue.shift())); save(); show(); });
  const shuffle = make('Shuffle', () => {
    for (let i = queue.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [queue[i], queue[j]] = [queue[j], queue[i]]; }
    show();
  });
  const reset = make('Start over', () => { got = []; save(); queue = [...all]; show(); });
  all.forEach(c => c.addEventListener('click', () => turn(c, c.querySelector('.back').hidden)));

  const answer = document.createElement('div'); answer.className = 'answer'; answer.append(again, good);
  const more = document.createElement('div'); more.className = 'more'; more.append(shuffle, reset);
  deck.prepend(count);
  deck.append(done, answer, more);
  show();
})();

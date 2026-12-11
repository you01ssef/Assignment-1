import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {answerQuestion} from '../css/js/chatbot.js';

test('Nova routes numbered labs, written numbers, and specific requests before generic intents', () => {
  for (const [q,id] of [['Help me with lab 5','lab5'],['Take me to Lab5','lab5'],['lab five','lab5'],['Lab 05 results','lab5'],['Show lab reports','reports'],['Show projects','projects'],['Open the lab','notes'],['John the Ripper','lab5'],['password hashes','hashing'],['phishing notebook','research-notebook'],['DDoS study','ddos'],['What does Nova know about Lab 4?','lab4']]) {
    const answer = answerQuestion(q);
    assert.equal(answer.id,id,q);
    assert.ok(existsSync(new URL('../'+answer.page,import.meta.url)),answer.page);
  }
  for(let n=1;n<=6;n++) assert.equal(answerQuestion(`Where is lab ${n}?`).id,`lab${n}`);
});
test('Nova keeps simulations explicit and provides new information for follow-ups', () => {
  assert.match(answerQuestion('Lab 5').text,/simulation|simulated/);
  assert.match(answerQuestion('Are these real?','lab5').text,/invented/);
  assert.match(answerQuestion('Lab 5 results').text,/not benchmarks/);
  const first = answerQuestion('Lab 5');
  assert.notEqual(answerQuestion('Tell me more',first.id).text,first.text);
  assert.match(answerQuestion('Tell me more').text,/Which topic/);
  assert.match(answerQuestion('Lab 99').text,/can’t verify/);
  assert.equal(answerQuestion('Compare Lab 4 and Lab 5').id,'reports');
});
test('Nova preserves concept matching, safe math, limits, and unknown-answer honesty', () => {
  assert.equal(answerQuestion('How are notes encrypted?').id,'encryption');
  assert.equal(answerQuestion('authentication vs authorisation').id,'authorization');
  assert.equal(answerQuestion('15% of 240').text,'15% of 240 = 36');
  assert.match(answerQuestion('who are you?').text,/not a generative AI/);
  assert.match(answerQuestion('Which is his favorite restaurant?').text,/don’t have a reliable answer/);
  assert.match(answerQuestion(null).text,/Ask about/);
  assert.match(answerQuestion('<script>alert(1)</script>').text,/don’t have a reliable answer/);
});


test('Nova handles Lab 6 variants, subtopics, and honest follow-ups', () => {
  for (const q of ['Lab6','lab six','Lab 06','steganography','camouflage']) {
    assert.equal(answerQuestion(q).id, 'lab6', q);
  }
  assert.equal(answerQuestion('Compare Lab 5 and Lab 6').id,'reports');
  assert.equal(answerQuestion('Lab 6 antivirus').id,'stego-detection');
  assert.equal(answerQuestion('Lab 6 password').id,'stego-password');
  assert.equal(answerQuestion('=rand(10,10)').id,'easter-eggs');
  assert.equal(answerQuestion('=lorem(3)').id,'easter-eggs');
  assert.equal(answerQuestion('steganography vs encryption').id,'stego-crypto');
  assert.match(answerQuestion('Are these real?','lab6').text,/invented/);
  assert.match(answerQuestion('What is the password?','lab6').text,/no password/);
  assert.match(answerQuestion('How do I extract it?','lab6').text,/python3 stego_demo.py/);
  assert.match(answerQuestion('Are these real?','stego-detection').text,/cannot scan/);
});

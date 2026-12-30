// Standalone JavaScript translation of the Crown Bingo batch shuffle.
// Example inputs only. No RPC, wallet, credentials or third-party dependencies.
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
const sha256 = (...parts) => {
  const hash = createHash('sha256');
  for (const part of parts) hash.update(part);
  return hash.digest();
};
function u32(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}
function* words(key) {
  for (let block = 0; ; block++) {
    const bytes = sha256('CP1/stream\0', key, 'ball', u32(block));
    for (let offset = 0; offset < 32; offset += 4)
      yield bytes.readUInt32BE(offset);
  }
}
function below(stream, n) {
  const limit = 2 ** 32 - (2 ** 32 % n);
  let value;
  do { value = stream.next().value; } while (value >= limit);
  return value % n;
}
function draw(order, called, seed, request, random) {
  const key = sha256('CP1/ball\0', seed, u32(request), random);
  const stream = words(key);
  const end = Math.min(called + 5, order.length);
  for (let i = called; i < end; i++) {
    const j = i + below(stream, order.length - i);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order.slice(called, end);
}
const order = Array.from({ length: 75 }, (_, i) => i + 1);
const seed = Buffer.alloc(32, 1);
const first = draw(order, 0, seed, 1, Buffer.alloc(32, 2));
assert.deepEqual(first, [30, 17, 46, 18, 15]);
console.log('First five:', first.join(' '));
for (let i = 2; i <= 15; i++)
  draw(order, (i - 1) * 5, seed, i, Buffer.alloc(32, i + 1));
assert.deepEqual(order.slice(0, 5), first);
assert.equal(new Set(order).size, 75);
console.log('75 unique balls. First batch unchanged.');

import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {derive, clock} from './derive.ts';

const spec = JSON.parse(readFileSync(new URL('../../specs/video_003.json', import.meta.url), 'utf8'));
const d = derive(spec);

assert.equal(d.avgKmhLabel, '21,2');
assert.equal(d.secondHalfKmhLabel, '21,4');
assert.equal(d.t100Label, '17 S');
assert.equal(d.t400Label, '1:08');
assert.equal(d.halvesDiff, 88);
assert.equal(d.reps100, 422);
// coherencia de la fuente: 1.ª mitad + 2.ª mitad = tiempo total
assert.equal(spec.splits[2].s + spec.second_half_s, spec.record.total_s);
assert.equal(d.totalLabel, '1:59:30');
assert.equal(clock(854), '14:14');
assert.equal(clock(1714), '28:34');
console.log('OK · 10 comprobaciones del vídeo 003');

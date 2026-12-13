import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validatePlan } from './agent.mjs';
const req = {criteria:[{id:'AC-1'},{id:'AC-2'}]};
const c = {id:'T1',criterionId:'AC-1',risk:'high',scenario:'Check status',expected:'Online'};
test('requires review and identifies missing criterion',()=>{
  const result = validatePlan({cases:[c],questions:[]},req);
  assert.equal(result.status,'REVIEW_REQUIRED');
  assert.deepEqual(result.missingCriteria,['AC-2']);
});
test('rejects invented criterion',()=>assert.throws(()=>validatePlan({cases:[{...c,criterionId:'AC-3'}],questions:[]},req)));
test('rejects duplicate identifiers',()=>assert.throws(()=>validatePlan({cases:[c,c],questions:[]},req)));
test('rejects missing expected outcome',()=>assert.throws(()=>validatePlan({cases:[{...c,expected:''}],questions:[]},req)));

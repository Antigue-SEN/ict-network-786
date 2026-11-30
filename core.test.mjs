import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {grade,validateProgress,filterQuestions} from './core.mjs';
const bank=JSON.parse(readFileSync(new URL('./questions.json',import.meta.url)));
assert.equal(bank.questions.length,786);
for(const [i,q] of bank.questions.entries()){
 assert.equal(q.id,i+1);assert.ok(q.stem||q.images.length,'题干或原图 '+q.id);
 assert.ok(q.options.length>=2);assert.ok(q.options.every(o=>o.text));
 assert.ok([...q.answer].every(k=>q.options.some(o=>o.key===k)),'答案对应选项 '+q.id);
}
assert.equal(grade({answer:'AB'},['B','A']),true);
assert.equal(grade({answer:'AB'},['A']),false);
assert.equal(grade({answer:'A'},['A','B']),false);
assert.throws(()=>validateProgress({version:1,bank:'other',answers:{},stars:[]},bank.questions));
assert.throws(()=>validateProgress({version:1,bank:'ict-network-786',answers:{1:['Z']},stars:[]},bank.questions));
assert.throws(()=>validateProgress({version:1,bank:'ict-network-786',answers:{1:['A','A']},stars:[]},bank.questions));
assert.throws(()=>validateProgress({version:1,bank:'ict-network-786',answers:{},stars:[9999]},bank.questions));
assert.throws(()=>validateProgress({version:1,bank:'ict-network-786',answers:{1:['A','B']},stars:[]},bank.questions));
const p=validateProgress({version:1,bank:'ict-network-786',answers:{1:['A'],2:['A']},stars:[2],current:2},bank.questions);
assert.deepEqual(filterQuestions(bank.questions,{scope:'wrong',type:'all',search:''},p).map(q=>q.id),[1]);
assert.deepEqual(filterQuestions(bank.questions,{scope:'stars',type:'all',search:''},p).map(q=>q.id),[2]);
assert.equal(filterQuestions(bank.questions,{scope:'all',type:'判断题',search:''},p).length,270);
assert.equal(filterQuestions(bank.questions,{scope:'unseen',type:'all',search:''},p).length,784);
console.log('PASS: 786 题数据、单选/多选判分、错题筛选与无效备份验证');

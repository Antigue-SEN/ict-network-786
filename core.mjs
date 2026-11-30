export const BANK='ict-network-786';
export const grade=(q,selected)=>[...new Set(selected)].sort().join('')===[...q.answer].sort().join('');
export function validateProgress(value,questions){
 const invalid=()=>{throw new Error('备份格式不正确或包含无效题号、选项。');};
 if(!value||value.version!==1||value.bank!==BANK||!value.answers||typeof value.answers!=='object'||Array.isArray(value.answers)||!Array.isArray(value.stars))invalid();
 for(const [id,answer] of Object.entries(value.answers)){
  const q=questions.find(q=>String(q.id)===id);
  if(!q||!Array.isArray(answer)||!answer.length||new Set(answer).size!==answer.length||answer.some(k=>!q.options.some(o=>o.key===k))||(q.type!=='多选题'&&answer.length!==1))invalid();
 }
 if(value.stars.some(id=>!questions.some(q=>q.id===id)))invalid();
 return {version:1,bank:BANK,answers:value.answers,stars:[...new Set(value.stars)],current:questions.some(q=>q.id===value.current)?value.current:1};
}
export function filterQuestions(questions,filters,progress){
 const query=(filters.search||'').toLowerCase();
 return questions.filter(q=>(filters.type==='all'||q.type===filters.type)&&(!query||[q.id,q.sourceNumber,q.stem,...q.options.map(o=>o.text)].join(' ').toLowerCase().includes(query))&&(filters.scope==='stars'?progress.stars.includes(q.id):filters.scope==='wrong'?progress.answers[q.id]&&!grade(q,progress.answers[q.id]):filters.scope==='unseen'?!progress.answers[q.id]:true));
}

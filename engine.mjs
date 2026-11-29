export function createEngine(){
 const stop=new Set("a an the is are was were be been being of to in on for and or as by at it its this that what who where when why how does do did can could would should tell me about explain please i you my your with from".split(" "));
 const words=s=>[...new Set((String(s).toLowerCase().match(/[\p{L}\p{N}]+/gu)||[]).filter(w=>!stop.has(w)))].slice(0,24);
 const norm=s=>String(s).toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim();
 function arithmetic(q){
  let x=q.trim().replace(/^(?:calculate|compute|what is)\s+/i,"").replace(/[?=]\s*$/,"").trim();
  if(x.length>160||!/[+*/%-]/.test(x)||!/^[\d.()+*/%\s-]+$/.test(x))return null;
  let t=x.match(/\d+(?:\.\d*)?|\.\d+|[()+*/%-]/g)||[], i=0;
  if(t.join("")!==x.replace(/\s/g,"")||t.length>100)return null;
  function atom(){let a=t[i++];if(a==="("){let v=expr();if(t[i++]!==")")throw Error();return v}if(a==="-"||a==="+")return (a==="-"?-1:1)*atom();if(a===undefined||!Number.isFinite(Number(a)))throw Error();return Number(a)}
  function term(){let v=atom();while(["*","/","%"].includes(t[i])){let op=t[i++],b=atom();v=op==="*"?v*b:op==="/"?v/b:v%b}return v}
  function expr(){let v=term();while(["+","-"].includes(t[i])){let op=t[i++],b=term();v=op==="+"?v+b:v-b}return v}
  try{let v=expr();return i===t.length&&Number.isFinite(v)?String(v):null}catch{return null}
 }
 function answer(q,lookup){
  const result=(mode,text,sources=[])=>({mode,text,sources});
  const a=arithmetic(q);if(a!==null)return result("calculation",a);
  if(/^(hi|hello|hey)[!.\s]*$/i.test(q.trim()))return result("interface","Hello. Ask me about stored knowledge, teach me a fact, or give me a calculation.");
  const m=q.match(/^is\s+(.+?)\s+(?:an?\s+)?(.+?)\?\s*$/i);
  if(m&&words(m[1]).length&&words(m[2]).length){
   const start=norm(m[1]), target=norm(m[2]), queue=[[start,[]]], visited=new Set();
   while(queue.length&&visited.size<32){
    const [node,chain]=queue.shift();if(visited.has(node))continue;visited.add(node);
    if(node===target&&chain.length)return result("deduction","Yes, under the stored is-a relations:\n"+chain.map(x=>x.statement).join("\n"),chain.map(x=>({source:x.source,text:x.statement})));
    if(chain.length>=5)continue;
    for(const row of lookup(words(node),12)){
     const match=row.text.trim().match(/^([^.\n]{1,100})\s+is\s+(?:an?\s+)([^.\n]{1,100})\.?$/i);
     if(match&&norm(match[1])===node)queue.push([norm(match[2]),[...chain,{source:row.source,statement:row.text}]]);
    }
   }
  }
  const w=words(q);if(!w.length)return result("abstain","I need a more specific question.");
  const hits=lookup(w,12).filter(x=>words(x.text).some(k=>w.includes(k)));
  const exact=hits.find(x=>{const p=x.text.match(/^Q:\s*(.*?)\nA:\s*([\s\S]+)$/i);return p&&norm(p[1])===norm(q)});
  if(exact)return result("stored answer",exact.text.match(/\nA:\s*([\s\S]+)$/i)[1],[exact]);
  const candidates=[];
  for(const hit of hits)for(const sentence of hit.text.split(/(?<=[.!?])\s+|\n+/)){const sw=words(sentence),overlap=w.filter(k=>sw.includes(k)).length;if(overlap&&sentence.trim().length>8)candidates.push({source:hit.source,text:sentence.trim().slice(0,1200),score:overlap/w.length});}
  candidates.sort((a,b)=>b.score-a.score);
  if(!candidates.length||candidates[0].score<0.5)return result("abstain","I do not have enough matching evidence. Add a relevant document or a question-and-answer record.");
  const selected=[], seen=new Set();for(const c of candidates){if(c.score<0.5||seen.has(norm(c.text)))continue;seen.add(norm(c.text));selected.push(c);if(selected.length===3)break}
  return result("retrieval","Relevant stored evidence (not a generated answer):\n"+selected.map(x=>x.text).join("\n\n"),selected.map(({text,source})=>({text,source})));
 }
 function memoryLookup(rows,w,k){return rows.map(r=>({...r,score:words(r.text).filter(x=>w.includes(x)).length})).filter(r=>r.score).sort((a,b)=>b.score-a.score).slice(0,k)}
 return {words,norm,answer,memoryLookup,arithmetic};
}

export function boundedHistory(messages, maxChars=24000){
 const out=[];let n=0;for(let i=messages.length-1;i>=0;i--){const m=messages[i];if(!m||!['user','assistant'].includes(m.role)||typeof m.content!=='string'||!m.content.trim())continue;const remaining=maxChars-n;if(remaining<=0)break;if(m.content.length>remaining&&out.length)break;const content=m.content.slice(-remaining);out.unshift({role:m.role,content});n+=content.length;if(out.length>=30)break}return out;
}
export function contextualQuestion(question,messages){
 if(!/^(?:and\b|what about\b|how about\b|(?:can you )?(?:explain|elaborate|expand|tell me more)\b|why\??$|how\??$|what (?:does|is|are|was) (?:it|that|they)\b)/i.test(question.trim()))return question;
 const previous=[...messages].reverse().find(x=>x.role==='user'&&x.content!==question);return previous?previous.content.slice(0,300)+' '+question:question;
}
export function newConversation(id,now){return {id,title:'New chat',updated:now,messages:[]}}
export function titleFor(text){return String(text).replace(/\s+/g,' ').trim().slice(0,54)||'New chat'}
export async function* readNdjson(stream){
 const reader=stream.getReader(),decoder=new TextDecoder();let buffer='';try{while(true){const {done,value}=await reader.read();if(done)break;buffer+=decoder.decode(value,{stream:true});if(buffer.length>2000000)throw Error('Response frame too large');let i;while((i=buffer.indexOf('\n'))>=0){const line=buffer.slice(0,i).trim();buffer=buffer.slice(i+1);if(line)yield JSON.parse(line)}}buffer+=decoder.decode();if(buffer.trim())yield JSON.parse(buffer)}finally{await reader.cancel().catch(()=>{});reader.releaseLock()}
}
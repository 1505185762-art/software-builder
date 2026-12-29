#!/usr/bin/env node
'use strict';
// Optional, read-only: audit just one authorized Codex log. No transcript or IDs are printed.
const fs = require('node:fs'), z = require('node:zlib'), readline = require('node:readline'), crypto = require('node:crypto');
const assert = require('node:assert/strict');
const fields = ['input_tokens','cached_input_tokens','cache_write_input_tokens','output_tokens','reasoning_output_tokens','total_tokens'];
const digest = s => crypto.createHash('sha256').update(s).digest('hex');
function counter({thread, since}={}) {
  const sums = Object.fromEntries(fields.map(k=>[k,0])), userInputs=new Set(), responses=new Set(), models=new Set();
  let rootThread=thread, lastCumulative=null, lastAt=null, malformed=0;
  return {
    push(line) {
      if (!line.includes('"role":"user"') && !line.includes('"role": "user"') && !line.includes('"token_usage_record"')) return;
      let d; try {d=JSON.parse(line)} catch {malformed++; return;}
      const p=d.payload||{};
      if(since){const at=Date.parse(d.timestamp||''); if(!Number.isFinite(at)||at<since)return;}
      if(d.type==='token_usage_record' && p.usage && p.thread_id){
        rootThread??=p.thread_id;
        if(p.thread_id!==rootThread||!p.response_id||responses.has(p.response_id))return;
        responses.add(p.response_id); if(typeof p.model==='string')models.add(p.model);
        for(const k of fields){const n=Number(p.usage[k]);if(Number.isFinite(n)&&n>=0)sums[k]+=n;}
        lastCumulative=p.thread_token_usage||lastCumulative; lastAt=d.timestamp||lastAt;
      }else if(d.type==='response_item'&&p.type==='message'&&p.role==='user'){
        const m=(p.content||[]).filter(c=>c.type==='input_text').map(c=>c.text||'').join(' ').trim();
        if(!m||/^(# AGENTS.md instructions|<environment_context>|<user_shell_command>|<subagent_notification>)/.test(m))return;
        userInputs.add(digest(m));
      }
    },
    result(){
      const t=(!since&&lastCumulative)?Object.fromEntries(fields.map(k=>[k,Number(lastCumulative[k]||0)])):null;
      return {distinct_user_inputs:userInputs.size,recorded_model_responses:responses.size,observed_models:[...models],usage_from_unique_records:{...sums,uncached_input_tokens:Math.max(0,sums.input_tokens-sums.cached_input_tokens)},last_reported_thread_cumulative:t?{...t,uncached_input_tokens:Math.max(0,t.input_tokens-t.cached_input_tokens)}:null,last_record_at:lastAt,malformed_candidate_lines:malformed,notes:['Counts are from this selected log, not charged quota or account billing. User inputs are deduplicated text, not correction count.','Cached input is included in input tokens. Reasoning output may be included in output tokens. Cumulative thread totals may differ from sum of available unique records.','Child threads not in this log are not measured. No raw user or assistant text is emitted.']};
    }
  };
}
function selftest(){
  const c=counter({thread:'x'});
  const u={type:'response_item',payload:{type:'message',role:'user',content:[{type:'input_text',text:'test'}]}};
  const x={type:'token_usage_record',payload:{thread_id:'x',response_id:'a',model:'synthetic',usage:{input_tokens:100,cached_input_tokens:80,output_tokens:10,total_tokens:110},thread_token_usage:{input_tokens:100,cached_input_tokens:80,output_tokens:10,total_tokens:110}}};
  for(const line of [u,u,x,x,{...x,payload:{...x.payload,thread_id:'other',response_id:'b'}}])c.push(JSON.stringify(line));
  const r=c.result(); assert.equal(r.distinct_user_inputs,1);assert.equal(r.recorded_model_responses,1);assert.equal(r.usage_from_unique_records.uncached_input_tokens,20);assert.equal(r.last_reported_thread_cumulative.total_tokens,110);
  const a=counter({thread:'x',since:Date.parse('2026-01-01')});a.push(JSON.stringify({...x,timestamp:'2025-01-01'}));a.push(JSON.stringify({...x,timestamp:'2026-01-02'}));assert.equal(a.result().recorded_model_responses,1);assert.equal(a.result().last_reported_thread_cumulative,null);
  console.log('PASS: duplicate inputs/responses, thread scope, cached input, cumulative and time filter');
}
async function main(){
  const args=process.argv.slice(2);
  if(args[0]==='--self-test'){selftest();return;}
  const file=args.shift();
  if(!file||!(/\.jsonl(?:\.zst)?$/i.test(file)))throw Error('Usage: node usage-audit.cjs <authorized-log.jsonl[.zst]> [--thread <id>] [--since <ISO timestamp>]');
  const opts={};
  while(args.length){const k=args.shift(),v=args.shift();if(!v||!['--thread','--since'].includes(k))throw Error('Invalid option');if(k==='--thread')opts.thread=v;else{opts.since=Date.parse(v);if(!Number.isFinite(opts.since))throw Error('Invalid timestamp');}}
  let stream=fs.createReadStream(file);
  if(file.toLowerCase().endsWith('.zst')){if(typeof z.createZstdDecompress!=='function')throw Error('Node with Zstd support required for .zst files');stream=stream.pipe(z.createZstdDecompress());}
  const c=counter(opts);for await(const line of readline.createInterface({input:stream,crlfDelay:Infinity}))c.push(line);
  console.log(JSON.stringify(c.result(),null,2));
}
main().catch(e=>{console.error('Audit failed:',e.message);process.exitCode=1;});

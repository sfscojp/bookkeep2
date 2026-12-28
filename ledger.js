(function(root){"use strict";
const num=x=>Number(x)||0;
function date(c,turn,day){if(c.campaign)return Campaign.date(turn,day);const initial=new Date(Number(c.started)||Date.UTC(2026,11,28)),d=new Date(initial.getFullYear(),initial.getMonth(),initial.getDate()+Math.max(0,Math.floor((turn-1)/2)));return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("/")+(turn===0?" 設立":turn%2?" 午前":" 午後")}
function pending(c){return c.stage==="trade"&&c.deal?.snap&&c.deal.next!=="result"}
function balance(c){return pending(c)?c.deal.snap.b:c.p.b}
function journal(c){let items=c.p.ledger.map((e,k)=>({...e,turn:num(e.turn),seq:k+1}));if(pending(c))items=items.concat(c.deal.snap.l.map((e,k)=>({...e,turn:c.turn,seq:items.length+k+1})));return items.sort((a,b)=>a.turn-b.turn||a.seq-b.seq).map((e,k)=>({...e,seq:k+1,date:date(c,e.turn,e.day||1)}))}
function account(c,code){let b=0,d=0,cr=0,ls=[];for(const e of journal(c)){let dr=e.d===code?e.n:0,cd=e.c===code?e.n:0;if(!dr&&!cd)continue;d+=dr;cr+=cd;b+=dr-cd;ls.push({...e,counter:dr?e.c:e.d,debit:dr,credit:cd,balance:b})}return {code,rows:ls,debit:d,credit:cr,balance:b,expected:num(balance(c)[code]),ok:b===num(balance(c)[code])}}
function trials(c){return Object.keys(root.SIM.A).map(code=>account(c,code))}
function actualTurnRecords(c){let a=c.p.results.map(r=>({...r}));if(pending(c)){const d=c.deal,s=d.snap;let r={turn:c.turn,ledger:s.l,moves:s.moves,order:s.n||d.bought?.n||0,quote:s.unitCost||d.bought?.unit||0,made:s.made||0,good:s.good||0,sold:0,sales:0,pending:true};a.push(r)}return a.sort((a,b)=>a.turn-b.turn)}
function inventory(c,code){let qty=0,amount=0,rows=[],legacy=false;function append(turn,dir,n,v,desc,day){if(!n&&!v)return;let beforeQty=qty;qty+=dir==="in"?n:-n;amount+=dir==="in"?v:-v;rows.push({turn,date:date(c,turn,day),dir,qty:n,amount:v,unit:n?v/n:0,balanceQty:qty,balanceAmount:amount,balanceUnit:qty?amount/qty:0,desc,beforeQty})}
for(const r of actualTurnRecords(c)){
 if(Array.isArray(r.moves)){for(const m of r.moves)if(m.account===code)append(r.turn,m.dir,num(m.qty),num(m.amount),m.desc,m.day);continue}
 legacy=true;let ls=r.ledger||[],sum=f=>ls.filter(f).reduce((n,e)=>n+e.n,0);
 if(code===(c.track==="I"?"材料":"商品")){let v=sum(e=>e.d===code&&e.kind==="delivery");if(v)append(r.turn,"in",num(r.order),v,"仕入（旧版履歴）")}
 if(code==="材料"){let v=sum(e=>e.c==="材料"&&e.kind==="materials");if(v)append(r.turn,"out",num(r.made),v,"材料消費（旧版履歴）")}
 if(code==="製品"){let v=sum(e=>e.d==="製品"&&e.c==="仕掛品");if(v)append(r.turn,"in",num(r.good??r.made),v,"製品完成（旧版履歴）")}
 if(code===(c.track==="I"?"製品":"商品")){let v=sum(e=>e.c===code&&e.kind==="cogs"&&!e.desc.includes("未使用"));if(v||r.sold)append(r.turn,"out",num(r.sold),v,"販売払出（旧版履歴）");let w=sum(e=>e.c===code&&e.kind==="cogs"&&e.desc.includes("未使用"));if(w)append(r.turn,"out",qty,w,"未使用分の費用化（旧版履歴）")}
}
let s=pending(c)?c.deal.snap:c.p,expectedQty=code==="材料"?s.raw:code===(c.track==="I"?"製品":"商品")?s.stock:code==="商品"&&c.campaign?(s.retailStock||0):0,expectedAmount=num(balance(c)[code]);return {code,rows,qty,amount,expectedQty,expectedAmount,ok:qty===expectedQty&&amount===expectedAmount,legacy}}
function turnover(c,type){return actualTurnRecords(c).flatMap(r=>[type,...(c.campaign?[type==="delivery"?"retailbuy":"retailsale"]:[])].flatMap(kind=>{let ls=r.ledger||[],es=ls.filter(e=>e.kind===kind);if(!es.length)return [];let amount=es.reduce((n,e)=>n+e.n,0),q=kind==="retailbuy"||kind==="retailsale"?(r.moves||[]).filter(m=>m.account==="商品"&&m.dir===(kind==="retailbuy"?"in":"out")&&m.desc.includes(kind==="retailbuy"?"仕入":"販売")).reduce((n,m)=>n+m.qty,0):type==="delivery"?num(r.order):num(r.sold),cash=es.filter(e=>type==="delivery"?e.c==="現金":e.d==="現金").reduce((n,e)=>n+e.n,0),bank=es.filter(e=>type==="delivery"?e.c==="普通預金":e.d==="普通預金").reduce((n,e)=>n+e.n,0),credit=amount-cash-bank;return [{turn:r.turn,date:date(c,r.turn,es[0].day),qty:q,unit:q?amount/q:0,amount,cash,bank,credit,pending:r.pending,retail:kind.startsWith("retail")}] }))}
function fixed(c){let b=balance(c),rows=journal(c).filter(e=>["機械装置","備品","減価償却累計額"].includes(e.d)||["機械装置","備品","減価償却累計額"].includes(e.c));return {rows,plant:num(b.機械装置),equipment:num(b.備品),accumulated:-num(b.減価償却累計額),net:num(b.機械装置)+num(b.備品)+num(b.減価償却累計額)}}
root.GameLedger={date,pending,balance,journal,account,trials,inventory,turnover,fixed};
})(globalThis);

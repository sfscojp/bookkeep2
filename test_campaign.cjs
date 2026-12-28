for (let m of ["catalog","questions","events","layout","campaign","engine","ledger"]) require(__dirname+"/"+m+".js");
const E=SIM,L=GameLedger;
for(let i0 of Catalog.industries){
 let i=E.industry(i0,"I"),c=E.make("I",43213,"TEST");c.campaign=true;
 for(let t=1;t<=24;t++){
  let d=E.safeDefault(c,c.p,i);d.quality=t%3;d.training=t%4===0?1:0;d.ads=10000;d.workers=3;
  let f=E.costPlan(c,c.p,i,d);if(!f.valid){E.rescue(c);d=E.safeDefault(c,c.p,i);f=E.costPlan(c,c.p,i,d);}
  if(!f.valid){d.ads=0;d.training=0;d.retail=0;d.workers=1;d.borrow=Math.min(E.credit(c.p),150000);f=E.costPlan(c,c.p,i,d);}
  if(!f.valid)throw Error("invalid "+i.id+" "+t);
  E.startTrade(c,i,d);
  while(c.deal.phase==="quiz")E.advanceTrade(c);
  if(t%3===0)E.waitTrade(c,i);
  let q=E.buyOffer(c,i,40);E.commitBuy(c,i,Math.min(q.max,Math.max(0,Math.round(E.market(c,i).normal*.7-c.p.raw))),40,"現金");
  while(c.deal.phase==="quiz")E.advanceTrade(c);
  E.commitProduction(c,E.productionMax(c));while(c.deal.phase==="quiz")E.advanceTrade(c);
  if(t%2===0)E.waitTrade(c,i);
  let z=E.saleOffer(c,i,Math.round(i.price*1.05),c.deal.snap.stock,30);
  E.commitSale(c,i,z.price,z.limit,30,"普通預金");
  while(c.stage==="trade"&&c.deal.phase==="quiz")E.advanceTrade(c);
  if(c.stage!=="result")throw Error("not result");
  for(let p of [c.p,...c.rivals]) E.assert(p);
  for(let a of L.trials(c))if(!a.ok)throw Error("trial "+i.id+" "+t+" "+a.code+" "+a.balance+" "+a.expected);
  for(let k of ["材料","商品","製品"])if(!L.inventory(c,k).ok)throw Error("inventory "+i.id+" "+t+" "+k+" "+JSON.stringify(L.inventory(c,k)));
  if(c.p.results.at(-1).annual){let a=c.p.results.at(-1).annual;let rev=Object.keys(E.A).filter(k=>["R","X"].includes(E.A[k]));if(rev.some(k=>c.p.b[k]))throw Error("not closed");if(Math.abs(a.profit-c.p.results.slice(-12).reduce((n,x)=>n+x.profit,0))>0)throw Error("年度差");}
  E.finishTurn(c);if(c.stage==="lesson")E.finishDay(c);
 }
 if(!c.finished)throw Error("not finished");
 console.log(i.id, "24 months", E.bs(c.p.b).profit, "annual",c.p.results.filter(x=>x.annual).map(x=>x.annual.profit), "journal",c.p.ledger.length);
}
const i=E.industry(Catalog.industries[0],"I"),c=E.make("I",999,"STRATEGY TEST");c.campaign=true;
let d=E.safeDefault(c,c.p,i); d.ads=0;d.quality=0;d.retail=0;
E.startTrade(c,i,d);while(c.deal.phase==="quiz")E.advanceTrade(c);
let b1=E.buyOffer(c,i);E.waitTrade(c,i);let b2=E.buyOffer(c,i);
if(b1.unit===b2.unit&&b1.qty===b2.qty)throw Error("buy timing");
E.commitBuy(c,i,Math.min(b2.max,25),0);while(c.deal.phase==="quiz")E.advanceTrade(c);E.commitProduction(c,E.productionMax(c));while(c.deal.phase==="quiz")E.advanceTrade(c);
let f0=E.saleOffer(c,i,i.price,c.deal.snap.stock),f1=E.saleOffer(c,i,Math.round(i.price*.7),c.deal.snap.stock);if(f1.orders<=f0.orders)throw Error("price effect");
c.deal.f.ads=75000;let f2=E.saleOffer(c,i,i.price,c.deal.snap.stock);if(f2.orders<=f0.orders)throw Error("ad effect");
console.log("Strategy: price and advertising change order volume",f0.orders,f1.orders,f2.orders);

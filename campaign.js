(function(root){"use strict";
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),r=Math.round;
const seasons={
fashion:[1.2,1.05,.92,.9,.88,1.15,1.3,1.18,1.48,.85,.9,1.25],
jewelry:[1,.9,1.05,.95,.88,1,1.1,1.25,1.65,1,.9,1.2],
food:[1.1,1.25,.9,1.06,1.28,1,1,1.08,1.4,.95,.85,1.2],
auto:[1.2,.95,.92,.97,.88,1.2,1.02,1,1.1,.75,1.15,1.6],
hotel:[1.1,1.38,.85,1.2,1.65,.95,1.1,1.14,1.4,.8,.82,1.15],
property:[1.45,.95,.8,.85,.8,1.05,.95,.95,.85,1.15,1.4,1.65],
chip:[.95,1,1.08,1.12,1.08,1.3,1.28,1.2,1.1,.8,.9,1.05],
car:[1.18,.95,1,1,.82,1.22,1.05,1.1,1.1,.85,1.1,1.4],
cosmetic:[1.15,1.18,1.06,1.12,1.03,1.12,1,1.05,1.42,.85,.95,1.06],
pharma:[.95,.9,.88,.9,.95,1,1.15,1.28,1.42,1.45,1.25,1.05],
foodfactory:[1.1,1.2,.9,1.1,1.25,.95,1.05,1.1,1.45,.9,.9,1.2],
robot:[1,.92,1.08,1.1,.92,1.24,1.05,1.1,1.18,.84,.96,1.4]};
const regimes=[
{name:"好景気",d:1.23,s:.97,c:1.08,p:1.1,rate:1.06,tip:"買いたいお客さんが多い。欠品に注意。利益の残る範囲で生産を増やそう。"},
{name:"不景気",d:.72,s:1.18,c:.91,p:.86,rate:.95,tip:"財布のひもが固い。売れ残りを抱えないよう小さく仕入れ、固定費も抑えよう。"},
{name:"供給過多",d:.90,s:1.44,c:.83,p:.87,rate:1,tip:"街に商品が余っている。仕入は安いが高値では売れにくい。"},
{name:"原材料高",d:.91,s:.72,c:1.19,p:1.09,rate:1.12,tip:"材料が足りず仕入値が高い。品質と原価を見比べ、値下げ競争は慎重に。"},
{name:"安定成長",d:1.06,s:1.06,c:1,p:1,rate:1,tip:"需要と供給は比較的安定。次の繁忙期へ向けて計画しよう。"},
{name:"金融引締め",d:.82,s:1.05,c:1.02,p:.94,rate:1.25,tip:"借入コストが高い。設備を買う前に、返済できる現金が残るか確かめよう。"}];
function month(turn){let t=Math.max(1,turn)-1;return {year:Math.floor(t/12)+1,month:(t+3)%12+1,fiscalMonth:t%12+1,last:[31,28,31,30,31,30,31,31,30,31,30,31][(t+3)%12]}}
function date(turn,day){let m=month(turn);return "20X"+(m.year+(m.month<4?1:0))+"/"+String(m.month).padStart(2,"0")+(day?"/"+String(Math.min(day,m.last)).padStart(2,"0"):"")+(turn===0?" 設立":"")}
function hash(n){n=Math.imul(n^(n>>>16),0x45d9f3b);n=Math.imul(n^(n>>>16),0x45d9f3b);return (n^(n>>>16))>>>0}
function market(c,i,m){let season=(seasons[i.id]||seasons.fashion)[(c.turn-1)%12],regime=regimes[hash(c.seed+Math.floor((c.turn-1)/3)*991)%regimes.length],card={...m.card};card.demand=clamp(card.demand*regime.d,.45,1.85);card.supply=clamp(card.supply*regime.s,.4,1.8);card.cost=clamp(card.cost*regime.c,.62,1.4);card.price=clamp(card.price*regime.p,.66,1.5);return {...m,normal:r(m.normal*season),rate:m.rate*regime.rate,card,season,regime,forecast:(seasons[i.id]||seasons.fashion)[c.turn%12]}}
function profile(p){return {brand:0,skill:0,contracts:0,...p.strategy}}
function quality(f,p){return clamp(.94+f.quality*.025+profile(p).skill*.0005, .94,.998)}
function appeal(f,p){let s=profile(p);return (1+f.quality*.12+s.brand*.007+s.skill*.002)*(1+Math.sqrt((f.ads||0)/15000)*.25)}
function progress(p,f,sold,good,made,contractWon){let s=profile(p);return {brand:clamp(r(s.brand*.92+f.quality*3+Math.sqrt(f.ads/5000)*2+(sold?2:0)),0,100),skill:clamp(r(s.skill*.98+f.training*5),0,100),contracts:s.contracts+(contractWon?1:0)}}
function lessonIds(c,day){if(!c.campaign)return BKQ.ids(c.track,day);let all=BKQ.defs.slice().sort((a,b)=>a.day-b.day||a.track.localeCompare(b.track)).map(x=>x.id),size=Math.ceil(all.length/6);return day?all.slice((day-1)*size,day*size):all}function lessonDay(c,id){return c.campaign?Math.floor(lessonIds(c).indexOf(id)/Math.ceil(lessonIds(c).length/6))+1:BKQ.defs.find(d=>d.id===id)?.day}
function contract(c,i,f,p,pr,max){let active=c.turn%4===0,qty=Math.max(2,r(i.demand*.28)),limit=r(i.price*.91),won=active&&f.quality>=1&&pr<=limit&&max>=qty;return {active,qty,limit,won}}
const glossary=[
["材料費・労務費・経費","材料を使う、作業する、工場を動かす。原価の三要素。","材料費＋労務費＋経費"],
["直接費・間接費","どの製品に使ったか追えるのが直接費。共通の電気代などは配賦する。","直接材料費＋直接労務費＋直接経費＝直接費"],
["仕掛品・製品","作りかけの原価が仕掛品。完成したら製品へ移す。売れたら売上原価。","期首仕掛品＋当期製造費用−期末仕掛品＝完成品原価"],
["個別原価計算","受注番号ごとに原価を集計。工場共通費を作業時間などで配賦する。","予定配賦率×実際配賦基準"],
["総合原価計算","同じ品を大量に作るとき、完成品と月末仕掛品に原価を分ける。","換算量＝仕掛品数量×加工進捗度"],
["工程別・組別・等級別","工程や製品の種類、等価係数でコストを整理する。","配賦額＝原価総額×対象の配賦基準÷基準合計"],
["仕損・減損","加工中に不良品や数量の減少が出る。正常仕損費の負担方法は問題の条件で判断。","良品単価＝良品負担原価÷良品数"],
["部門別原価計算","補助部門の費用を製造部門に配賦し、製品へ集計。","配賦率＝部門費÷配賦基準"],
["標準原価計算","目標原価と実際原価の差を量と単価に分け、改善場所を探す。","材料価格差異＝（標準単価−実際単価）×実際数量"],
["直接原価計算","売上から変動費を引くと貢献利益。固定費は期間費用として区別。","売上高−変動費＝貢献利益"],
["CVP分析","売上と費用の関係から必要販売量を決める。","損益分岐点数量＝固定費÷（販売単価−単位変動費）"],
["全部原価と直接原価","全部原価では固定製造費も製品原価へ、直接原価では期間費用へ。","利益差＝期末在庫の固定製造費−期首在庫の固定製造費"]];
root.Campaign={month,date,market,profile,quality,appeal,progress,lessonIds,lessonDay,contract,glossary};
})(globalThis);

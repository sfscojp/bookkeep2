(function(root){"use strict";
const groups=[
["現金","普通預金","当座預金","小口現金","現金過不足","未収入金"],
["売掛金","受取手形","電子記録債権","クレジット売掛金","未収入金","前払金","受取利息"],
["買掛金","支払手形","電子記録債務","未払金","営業外支払手形","借入金","前受金","未払費用"],
["商品","繰越商品","仕入","売上","売上原価","貯蔵品","仕入割引"],
["材料","仕掛品","製品","製造間接費","賃金","売上原価","仕入","直接材料費","直接労務費","工場"],
["建物","備品","機械装置","建設仮勘定","土地","車両運搬具","修繕費","減価償却費","備品減価償却累計額","減価償却累計額"],
["資本金","資本準備金","利益準備金","繰越利益剰余金","その他資本剰余金","損益","借入金"],
["売買目的有価証券","その他有価証券","満期保有目的債券","子会社株式","有価証券評価益","有価証券評価損","その他有価証券評価差額金","受取配当金"],
["前払保険料","前払費用","未払費用","未収収益","未払利息","未収利息","支払保険料","支払利息","受取利息"],
["貸倒損失","貸倒引当金","貸倒引当金繰入","貸倒引当金戻入","賞与引当金繰入","賞与引当金","売掛金"],
["法人税等","未払法人税等","法人税等調整額","繰延税金資産","繰延税金負債","仮払消費税","仮受消費税"],
["給料","賃金","広告宣伝費","地代家賃","支払手数料","支払保険料","修繕費","通信費","消耗品費"],
["売上","受取配当金","受取利息","固定資産売却益","固定資産売却損","為替差益","為替差損","有価証券評価益","損益"],
["工場","本社","支店","本店","仕掛品","材料","本支店","未収入金"],
["契約負債","前受金","前受収益","預り金","売上","買掛金","未払金","立替金","差入保証金","前払金"]
];
function hash(s){let v=2166136261;for(let c of String(s)){v^=c.charCodeAt(0);v=Math.imul(v,16777619)}return v>>>0}
function shuffle(a,seed){let b=[...a],v=seed>>>0;for(let i=b.length-1;i>0;i--){v=(Math.imul(v,1664525)+1013904223)>>>0;let j=v%(i+1);[b[i],b[j]]=[b[j],b[i]]}return b}
function options(answer,key,pool,related=[]){
 let correct=String(answer||""),base=[...new Set([...pool,...groups.flat()])].filter(x=>x&&x!==correct),near=[...new Set(groups.filter(g=>g.includes(correct)).flat().filter(a=>a!==correct))],
 rel=[...new Set(related.filter(a=>a&&a!==correct))],seed=hash(key+"|"+correct),pick=[];
 if(correct)pick.push(correct);
 for(const a of shuffle(rel,seed^30001).concat(shuffle(near,seed^7243),shuffle(base,seed^91873)))if(!pick.includes(a)&&pick.length<5)pick.push(a);
 return shuffle(pick,seed^991123);
}
root.AccountChoices={options};
})(globalThis);

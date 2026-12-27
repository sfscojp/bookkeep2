(function(root){"use strict";
// Original scenarios, not reproductions of any real examination.
const F=(label,answer,unit="円")=>({label,answer,type:"number",unit}),A=(label,answer)=>({label,answer,type:"account"}),row=(d,dn,c,cn)=>({d,dn,c,cn}),rnum=(r,l,h,k=1000)=>r(l,h)*k;
const tbl=(title,head,rows)=>({title,head,rows});
const P=(title,prompt,fields,points,explain,tableTitle="")=>({title,prompt,fields,points,explain,tableTitle});
const J=(title,prompt,rows,points,explain)=>({title,prompt,rows,points,explain,kind:"journal",fields:rows.flatMap((x,i)=>[A("借方 "+(i+1),x.d),F("借方金額 "+(i+1),x.dn),A("貸方 "+(i+1),x.c),F("貸方金額 "+(i+1),x.cn)])});
const block=(title,points,prompt,tables,parts)=>({title,points,prompt,tables,parts});
const K=n=>Math.round(n),fmt=n=>Number(n).toLocaleString("ja-JP"),rng=seed=>{let a=seed>>>0;return(l,h)=>{a=(Math.imul(a,1664525)+1013904223)>>>0;return l+Math.floor(a/4294967296*(h-l+1))}};
function q1(r,variant){
let x=rnum(r,30,70,10000),freight=rnum(r,1,5),cash=rnum(r,5,15,10000),a=rnum(r,30,60,10000),dep=a*.6,sale=a*.5,s=rnum(r,30,60,10000),fee=s*.03,pay=rnum(r,20,50,10000),reserve=pay*.5,old=rnum(r,30,60,10000),newRate=old*.02,added=old*.005;
let cases=[
J("設備の取得","機械 "+fmt(x)+"円を購入し、据付費 "+fmt(freight)+"円を現金で支払った。本体代のうち "+fmt(cash)+"円を現金、残額を翌月払いとした。貸方は現金をまとめて記入。",[row("機械装置",x+freight,"現金",cash+freight),row("",0,"未払金",x-cash)],4,"取得原価＝本体＋据付費。未払金は本体の未払額。貸借合計を確認。"),
J("固定資産売却","備品（取得原価 "+fmt(a)+"円、償却累計額 "+fmt(dep)+"円）を "+fmt(sale)+"円で売却し現金受領。間接法。",[row("現金",sale,"備品",a),row("備品減価償却累計額",dep,"固定資産売却益",sale-(a-dep))],4,"帳簿価額は取得原価−減価償却累計額。売却価額との差額は売却益。"),
J("クレジット販売","商品 "+fmt(s)+"円をクレジット販売。信販会社の手数料3%は販売時に計上し、残額が後日入金される。三分法。",[row("クレジット売掛金",s-fee,"売上",s),row("支払手数料",fee,"",0)],4,"信販会社への手数料は販売時の費用、差引額をクレジット売掛金。"),
J("増資","新株発行により "+fmt(pay)+"円が普通預金に払い込まれた。会社法上認められる最低限を資本金に組み入れ、残額を資本準備金とする。",[row("普通預金",pay,"資本金",pay/2),row("",0,"資本準備金",reserve)],4,"払込金額の2分の1を資本金、残りを資本準備金に。"),
J("貸倒引当金","期末売掛金 "+fmt(old)+"円に2%の貸倒見積。決算整理前の貸倒引当金貸方残高 "+fmt(added)+"円。差額補充法。",[row("貸倒引当金繰入",newRate-added,"貸倒引当金",newRate-added)],4,"必要額（売掛金×2%）−既存の貸方残高。"),
J("外貨建仕入決済",(()=>{return "期中に1ドル140円で10,000ドル分の商品を掛けで仕入れた。決算を経ず、決済日に1ドル143円で全額を普通預金から送金した。"})(),[row("買掛金",1400000,"普通預金",1430000),row("為替差損益",30000,"",0)],4,"買掛金の帳簿額は140万円、支払額143万円。差額3万円の為替差損。"),
J("税効果会計","税務上当期損金不算入となった貸倒引当金繰入額が "+fmt(x)+"円あり、翌期以降損金となる見込み。実効税率30%、回収可能性あり。",[row("繰延税金資産",x*.3,"法人税等調整額",x*.3)],4,"将来減算一時差異×税率。税効果の分だけ当期の法人税等を調整。"),
J("商品返品・値引き","掛仕入の商品 "+fmt(x)+"円のうち "+fmt(freight)+"円を返品し、残額について "+fmt(freight)+"円の値引きを受けた。三分法。",[row("買掛金",freight*2,"仕入",freight*2)],4,"仕入返品・値引は、仕入と買掛金を取り消す。")
];let sets=[[0,1,2,3,4],[5,0,7,2,6],[3,4,1,5,7],[6,2,0,5,4]];return block("第1問　仕訳（商業簿記）",20,"独立した5取引について適切な勘定科目・金額を記入。不要欄は空欄（0）。複数行の順序は自由。",[],sets[variant%sets.length].map(i=>cases[i]))}
function consolidation(r){
let net=rnum(r,60,92,10000),pct=.8,price=net*pct+rnum(r,12,20,10000),gw=price-net*pct,years=10,am=gw/years,
 ps=rnum(r,130,180,10000),ss=rnum(r,80,110,10000),pc=ps*.6,sc=ss*.6,inter=rnum(r,8,15,10000),remain=inter*.4,unreal=remain*.25,par=rnum(r,20,30,10000),sar=rnum(r,10,15,10000),pap=rnum(r,17,22,10000),sap=rnum(r,12,15,10000),iar=rnum(r,3,7,10000),pp=rnum(r,25,34,10000),sp=rnum(r,18,24,10000),up=!!r(0,1);
let fields=[F("取得時ののれん",gw),F("当期のれん償却額",am),F("期末のれん",gw-am),F("期首非支配株主持分",net*.2),F("連結売上高",ps+ss-inter),F("連結売上原価",pc+sc-inter+unreal),F("連結売掛金",par+sar-iar),F("連結買掛金",pap+sap-iar),F("期末非支配株主持分",net*.2+(sp-(up?unreal:0))*.2),F("親会社株主帰属当期純利益",pp+sp*.8-am-unreal*(up?.8:1))];
return block("第2問　連結精算・財務諸表",20,"P社は当期首にS社株式80％を取得し支配を獲得。取得時のS社識別可能純資産は時価と帳簿価額が等しい。のれん10年定額。配当・税効果・期首未実現利益なし。内部販売の方向は "+(up?"S社→P社（アップストリーム）":"P社→S社（ダウンストリーム）")+"。売価利益率25%、内部仕入商品の40%が期末在庫。企業間債権債務は下表。",[
tbl("取得時資料",["項目","金額（円）"],[["S社純資産",net],["株式取得対価",price],["内部売上高",inter],["内部売掛金・買掛金",iar]]),
tbl("個別決算資料",["科目","P社","S社"],[["売上高",ps,ss],["売上原価",pc,sc],["売掛金",par,sar],["買掛金",pap,sap],["当期純利益",pp,sp]])],
[...fields.map((f,j)=>P("連結修正 "+(j+1),"", [f],2,["取得対価−S社取得時純資産×80%。","のれん÷10年。","取得時のれん−償却額。","取得時純資産×20%。","P＋S−内部売上。","P＋S−内部売上＋未実現利益（内部販売×40%×25%）。","P＋S−内部債権。","P＋S−内部債務。","期首非支配持分＋S社利益×20%。アップストリームの場合はS社の未実現利益も控除。","P利益＋S利益×80%−のれん償却−親会社帰属の未実現利益。"][j],"連結精算表"))])
}
function securities(r){let n=1000,u=r(90,120),extra=200,v=r(130,170),total=n*u+extra*v,avg=total/(n+extra),sold=600,proceeds=sold*(v+10),soldCost=avg*sold,rem=(n+extra-sold)*avg,market=600*(v-4),face=1000000,buy=960000,am=(face-buy)/4,interest=face*.03,other=rnum(r,10,20,10000),val=other+40000,tax=12000;
let fs=[F("売却前平均単価",avg,"円"),F("売却原価",soldCost),F("有価証券売却益",proceeds-soldCost),F("売買目的期末評価額",market),F("売買目的評価損益（益＋、損−）",market-rem),F("満期保有目的債券償却額",am),F("期末満期保有目的債券帳簿価額",buy+am),F("債券受取利息（償却込み）",interest+am),F("その他有価証券評価差額金（税引後）",val-other-tax),F("繰延税金負債",tax)];return block("第2問　有価証券・金融資産",20,"すべて当期中の取引。売買目的は移動平均法・時価法。満期保有目的債券は期首取得、残存期間4年、額面との差額は金利調整差額で定額償却。利払い年1回。その他有価証券は全部純資産直入法、実効税率30%。",[
tbl("売買目的有価証券",["取引","数量","単価"],[["期首保有",n,u],["当期購入",extra,v],["当期売却",sold,v+10],["期末時価",600,v-4]]),
tbl("その他の金融資産",["項目","金額"],[["満期保有債券額面",face],["同取得額",buy],["同利率","3%"],["その他有価証券取得額",other],["同期末時価",val]])],
fs.map((f,j)=>P("計算 "+(j+1),"平均単価に端数が生じる場合は小数第2位まで。金額は計算途中で丸めず最終値を円未満四捨五入。",[{...f,answer:j===0?Math.round(f.answer*100)/100:K(f.answer)}],2,["総取得原価÷総数量。","平均単価×売却数。","売却代金−売却原価。","期末数量×時価。","時価−期末帳簿価額。","額面と取得額の差÷残存4年。","取得額＋当期償却額。","現金利息＋償却額。","評価差額−税効果。","評価差額×30%。"][j],"金融資産計算表")))}
function equity(r){let cap=rnum(r,100,140,10000),cr=cap*.10,ret=rnum(r,60,90,10000),lr=cap*.05,issue=rnum(r,30,50,10000),div=rnum(r,8,12,10000),np=rnum(r,15,30,10000),transfer=rnum(r,3,5,10000),capital=cap+issue*.5,cReserve=cr+issue*.5,legal=Math.max(0,Math.min(div*.1,capital*.25-cReserve-lr)),remain=ret-div-legal-transfer+np,other=transfer;
let ff=[F("新株発行による資本金増加",issue/2),F("資本準備金増加",issue/2),F("配当に伴う利益準備金積立額",legal),F("期末資本金",capital),F("期末資本準備金",cReserve),F("期末利益準備金",lr+legal),F("期末繰越利益剰余金",remain),F("期末任意積立金",other),F("期末利益剰余金合計",lr+legal+remain+other),F("期末株主資本合計",capital+cReserve+lr+legal+remain+other)];
return block("第2問　株主資本等変動計算書",20,"当期に新株を発行し、払込額の半額を資本金・残りを資本準備金に。発行後に繰越利益剰余金を原資に配当。準備金積立額は配当の10分の1と、資本金の4分の1に達するまでの不足額のいずれか少ない額。任意積立金に振替。当期純利益を計上した。評価差額金等なし。",[
tbl("期首・当期資料",["項目","金額"],[["資本金",cap],["資本準備金",cr],["利益準備金",lr],["繰越利益剰余金",ret],["任意積立金",0],["新株払込",issue],["配当額",div],["任意積立金への振替",transfer],["当期純利益",np]])],
ff.map((f,j)=>P("変動計算 "+(j+1),"",[f],2,"新株発行・配当・準備金積立・内部振替・当期純利益を区分。準備金・任意積立金の振替は純資産総額を変えない。","株主資本等変動計算書")))}
function inventory(r){let n1=100,u1=r(20,35)*100,n2=200,u2=u1+500,n3=150,u3=u1+800,s1=180,s2=120,freight=20000,u2all=u2+freight/n2,first=s1<=n1?s1*u1:n1*u1+(s1-n1)*u2all,left2=n2-(s1-n1),second=s2* u2all,qty=n1+n2+n3-s1-s2,end=n3*u3,physical=qty-10,shrink=10*u3,market=u3-200,evalLoss=physical*200,net=physical*market,sales=s1*(u3+900)+s2*(u3+1000);
let fs=[F("第1回仕入取得原価",n2*u2+freight),F("第1回売上原価",first),F("第2回売上原価",second),F("期末帳簿数量",qty,"個"),F("期末帳簿棚卸高",end),F("棚卸減耗損",shrink),F("商品評価損",evalLoss),F("期末商品評価額",net),F("売上高",sales),F("減耗・評価損を売上原価に含めた売上総利益",sales-first-second-shrink-evalLoss)];
return block("第2問　商品有高帳・棚卸資産",20,"先入先出法。引取運賃は仕入原価に含める。期末実地棚卸は帳簿数量より10個少なく、正味売却価額は "+fmt(market)+"円/個。減耗損・評価損は売上原価に含める。",[
tbl("商品有高帳資料",["日付","摘要","数量","単価または売価"],[["4/1","期首",n1,u1],["4/8","仕入",n2,u2],["4/8","引取運賃","—",freight],["5/1","販売",s1,u3+900],["6/1","販売",s2,u3+1000],["6/10","仕入",n3,u3]])],
fs.map((f,j)=>P("商品有高帳 "+(j+1),"",[f],2,["仕入代価＋引取運賃。","期首100個と第1回仕入80個の原価。","第1回仕入残120個。","期首＋仕入−販売。","最後の仕入150個が残る。","不足10個×帳簿単価。","実地数量×（帳簿単価−正味売却価額）。","実地数量×正味売却価額。","各販売数量×売価。","売上−売上原価−減耗損−評価損。"][j],"商品有高帳・期末評価")))}
function closing(r){
let sales=rnum(r,80,96,100000),purch=sales*.60,ar=rnum(r,40,60,10000),beg=rnum(r,25,35,10000),eq=rnum(r,100,150,10000),acc=eq*.25,ap=rnum(r,35,45,10000),loan=500000,capital=1500000,ret=600000,salary=sales*.13,rent=240000,interest=10000,allow=ar*.005,bookend=rnum(r,40,50,10000),actual=bookend-20000,value=actual-10000,pre=60000,accrue=5000,dep=eq*.10,allowNew=ar*.02,allowAdj=allowNew-allow,cash=ap+loan+capital+ret+sales+acc+allow-(ar+beg+eq+purch+salary+rent+interest),cogs=beg+purch-bookend+30000,gross=sales-cogs,sga=salary+rent-pre+dep+allowAdj,op=gross-sga,pretax=op-interest-accrue,tax=K(Math.max(0,pretax)*.25),net=pretax-tax,assets=cash+ar-allowNew+value+pre+eq-acc-dep,liab=ap+loan+tax+accrue,equity=capital+ret+net;
if(assets!==liab+equity)throw Error("Closing imbalance "+(assets-liab-equity));
let table=tbl("決算整理前残高試算表（円）",["勘定科目","借方","貸方"],[["現金",cash,""],["売掛金",ar,""],["貸倒引当金","",allow],["繰越商品",beg,""],["備品",eq,""],["備品減価償却累計額","",acc],["買掛金","",ap],["借入金","",loan],["資本金","",capital],["繰越利益剰余金","",ret],["売上","",sales],["仕入",purch,""],["給料",salary,""],["支払家賃",rent,""],["支払利息",interest,""],["合計",cash+ar+beg+eq+purch+salary+rent+interest,ap+loan+capital+ret+sales+acc+allow]]);
let pl=[F("売上原価",cogs),F("売上総利益",gross),F("貸倒引当金繰入",allowAdj),F("減価償却費",dep),F("支払家賃（当期分）",rent-pre),F("販管費合計",sga),F("営業利益",op),F("支払利息（当期分）",interest+accrue),F("税引前当期純利益",pretax),F("法人税等",tax),F("当期純利益",net)];
let bs=[F("売掛金（貸倒引当金控除後）",ar-allowNew),F("商品",value),F("前払家賃",pre),F("備品（減価償却累計額控除後）",eq-acc-dep),F("資産合計",assets),F("未払法人税等",tax),F("未払利息",accrue),F("繰越利益剰余金（決算後）",ret+net),F("負債・純資産合計",liab+equity)];
let exp=["期首商品＋当期仕入−帳簿棚卸高＋棚卸減耗損・評価損。","売上−売上原価。","売掛金×2%−既存引当金。","備品取得原価×10%。","支払家賃−翌期分。","給料・当期家賃・償却・貸倒引当金繰入の合計。","売上総利益−販管費。","当期支払＋未払。","営業利益−支払利息。","税引前利益が正なら25%。","税引前利益−法人税等。","売掛金−貸倒引当金必要額。","正味売却価額による実地棚卸高。","翌期分家賃を資産に振替。","取得原価−既存償却累計額−当期償却額。","現金＋売掛金純額＋商品＋前払家賃＋備品純額。","計算した税額を未払計上。","未払いの支払利息。","期首繰越利益剰余金＋当期純利益。","負債と純資産の合計。資産合計に一致。"];
return block("第3問　個別決算・財務諸表の作成",20,"下の残高試算表を基に決算整理を行い、損益計算書・貸借対照表の空欄を埋める。決算整理：(1)期末帳簿棚卸高 "+fmt(bookend)+"円、実地棚卸取得原価 "+fmt(actual)+"円、正味売却価額合計 "+fmt(value)+"円。減耗損・評価損は売上原価に含める。(2)売掛金期末残高の2%を差額補充法。(3)備品は定額法、耐用年数10年・残存0・1年分。(4)家賃の翌期分 "+fmt(pre)+"円。(5)利息未計上 "+fmt(accrue)+"円。(6)法人税等は税引前利益の25%（円未満四捨五入、負なら0）、全額未払。配当なし。",[table], [...pl,...bs].map((f,j)=>P("", "",[f],1,exp[j],j<pl.length?"損益計算書（円）":"貸借対照表（円）")))
}
function factory(r){
let mat=rnum(r,10,16,10000),direct=mat*.6,indirect=mat*.15,wages=rnum(r,12,20,10000),dl=wages*.65,il=wages*.35,oh=rnum(r,5,9,10000),totalOH=indirect+il+oh,opening=rnum(r,2,4,10000),ending=rnum(r,1,2,10000),finished=opening+direct+dl+totalOH-ending;
let depA=60000,depB=80000,aux=40000,auxA=aux*.6,auxB=aux*.4,allA=depA+auxA,allB=depB+auxB,ha=400,hb=480,ra=allA/ha,rb=allB/hb,job1mat=rnum(r,3,5,10000),job1lab=rnum(r,2,4,10000),j1a=90,j1b=120,j2a=80,j2b=60,job2mat=rnum(r,4,7,10000),job2lab=rnum(r,2,4,10000),alloc1=j1a*ra+j1b*rb,alloc2=j2a*ra+j2b*rb,job1=job1mat+job1lab+alloc1,job2=job2mat+job2lab+alloc2;
let js=[
J("材料購入","原材料 "+fmt(mat)+"円を掛けで購入。",[row("材料",mat,"買掛金",mat)],2,"材料は資産、未払仕入は買掛金。"),
J("材料消費","当月の直接材料費 "+fmt(direct)+"円、間接材料費 "+fmt(indirect)+"円。",[row("仕掛品",direct,"材料",direct+indirect),row("製造間接費",indirect,"",0)],2,"直接費は仕掛品、間接費は製造間接費に集計。"),
J("労務費支払","当月賃金 "+fmt(wages)+"円を現金支払。未払なし。",[row("賃金",wages,"現金",wages)],2,"賃金勘定に支払額を記録。"),
J("労務費消費","直接労務費 "+fmt(dl)+"円、間接労務費 "+fmt(il)+"円。",[row("仕掛品",dl,"賃金",wages),row("製造間接費",il,"",0)],2,"直接労務費を仕掛品、間接労務費を製造間接費へ。"),
J("製造間接費配賦","その他の間接費 "+fmt(oh)+"円はすでに製造間接費勘定に計上済み。当月の累計実際間接費を仕掛品に配賦。",[row("仕掛品",totalOH,"製造間接費",totalOH)],2,"間接材料費＋間接労務費＋その他間接費。"),
J("完成品振替","期首仕掛品 "+fmt(opening)+"円、期末仕掛品 "+fmt(ending)+"円。当月完成品原価を製品へ振替。",[row("製品",finished,"仕掛品",finished)],2,"期首仕掛＋当月直接材料費＋直接労務費＋製造間接費−期末仕掛。")];
let fs=[F("A製造部門への補助部門費配賦額",auxA),F("B製造部門への補助部門費配賦額",auxB),F("A部門配賦率",ra,"円/時間"),F("B部門配賦率",rb,"円/時間"),F("指図書01への製造間接費配賦額",alloc1),F("指図書02への製造間接費配賦額",alloc2),F("指図書01 完成品原価",job1),F("指図書02 期末仕掛品原価",job2)];
return block("第4問　工業簿記・部門別個別原価計算",28,"(1)仕訳は独立資料に従う。(2)別工場の部門別個別原価計算：補助部門費をA・Bに直接配賦法（60:40）で配賦する。部門別予定配賦率は配賦後予定間接費÷予定時間。指図書01は完成、02は未完成。期首仕掛品なし。",
[tbl("（2）部門費予算",["項目","A製造","B製造","補助"],[["部門費",depA,depB,aux],["予定機械時間",ha,hb,"—"],["補助部門用役割合","60%","40%","—"]]),tbl("（2）製造指図書",["項目","01（完成）","02（未完成）"],[["直接材料費",job1mat,job2mat],["直接労務費",job1lab,job2lab],["A機械時間",j1a,j2a],["B機械時間",j1b,j2b]])],
[...js,...fs.map((f,j)=>P("部門・指図書 "+(j+1),"",[f],2,["補助部門費×60%。","補助部門費×40%。","Aの部門費＋補助配賦額を予定機械時間で割る。","Bの部門費＋補助配賦額を予定機械時間で割る。","各部門配賦率×指図書01使用時間を合計。","各部門配賦率×指図書02使用時間を合計。","直接材料＋直接労務＋間接費配賦額。","未完成の指図書に集計された原価を期末仕掛品とする。"][j],"（2）部門別原価計算"))])
}
function process(r){
let begin=100,add=900,fin=800,end=200,prog=.5,bmat=rnum(r,1,2,10000),bconv=rnum(r,1,2,10000),mat=400000-bmat,conv=360000-bconv,eqm=fin+end,eqc=fin+end*prog,um=(bmat+mat)/eqm,uc=(bconv+conv)/eqc,endmat=end*um,endconv=end*prog*uc,finished=fin*(um+uc);
return block("第5問　総合原価計算（平均法）",12,"材料は工程始点で全量投入、加工費は進捗度に比例。仕損なし、平均法。下の資料から完成品・月末仕掛品原価を計算。",[
tbl("数量資料",["項目","数量","加工進捗度"],[["月初仕掛品",begin,"40%"],["当月投入",add,"—"],["完成品",fin,"100%"],["月末仕掛品",end,"50%"]]),tbl("原価資料",["区分","直接材料費","加工費"],[["月初仕掛品",bmat,bconv],["当月製造費用",mat,conv]])],
[F("材料の完成品換算量",eqm,"個"),F("加工費の完成品換算量",eqc,"個"),F("材料単位原価",um),F("加工費単位原価",uc),F("月末仕掛品原価",endmat+endconv),F("完成品原価",finished)].map((f,j)=>P("計算 "+(j+1),"",[f],2,["完成品＋月末仕掛（材料は全量投入）。","完成品＋月末仕掛×加工進捗度。","月初と当月材料費合計÷換算量。","月初と当月加工費合計÷換算量。","月末材料原価＋月末加工原価。","完成品数×材料・加工費それぞれの単位原価。"][j],"総合原価計算表")))}
function cvp(r){let p=r(45,60)*100,v=3000,f=450000,n=500,target=150000,cm=p-v,need=Math.ceil(f/cm),sales=p*n,actual=(p-v)*n-f;return block("第5問　直接原価計算・CVP",12,"販売量は生産量と等しく、期首期末在庫なし。販売数量・固定費・単位変動費は下記。売上額の端数なし、損益分岐点数量・目標数量は最小整数（切上げ）。安全余裕率は数量の理論値を丸めず小数第2位まで。",
[tbl("当期の経営資料",["項目","条件"],[["販売単価",p],["単位変動費",v],["固定費",f],["販売数量",n],["目標利益",target]])],
[F("単位当たり貢献利益",cm),F("当期売上高",sales),F("当期利益",actual),F("損益分岐点販売数量",need,"個"),F("目標利益達成販売数量",Math.ceil((target+f)/cm),"個"),F("安全余裕率",Math.round((1-f/cm/n)*10000)/100,"%")].map((f,j)=>P("CVP "+(j+1),"",[f],2,["単価−単位変動費。","単価×実際販売数量。","貢献利益×販売数量−固定費。","固定費÷単位貢献利益、切上げ。","（固定費＋目標利益）÷単位貢献利益、切上げ。","(実際販売数量−理論損益分岐点数量)÷実際販売数量×100。"][j],"CVP分析表")))}
function standard(r){let q=r(80,120)*10,mStd=2,sp=500,actualQty=2*q+100,ap=530,lhStd=.8,lr=1800,ah=q*.8+40,ar=1850;
let mp=(sp-ap)*actualQty,mq=(q*mStd-actualQty)*sp,lp=(lr-ar)*ah,lq=(q*lhStd-ah)*lr;
return block("第5問　標準原価計算・差異分析",12,"材料費・直接労務費の標準原価計算を行う。不利差異はマイナス、有利差異はプラスで記入。実際生産量に対応する標準投入量・標準時間を基準とする。",[
tbl("標準と実際",["項目","標準","実際"],[["製品1個当たり材料消費量（kg）",mStd,"—"],["材料単価（円）",sp,ap],["実際材料消費量（kg）","—",actualQty],["製品1個当たり時間",lhStd,"—"],["賃率（円/時間）",lr,ar],["実際作業時間","—",ah],["実際生産数量","—",q]])],
[F("実際生産量の標準材料費",q*mStd*sp),F("材料価格差異",mp),F("材料数量差異",mq),F("実際生産量の標準労務費",q*lhStd*lr),F("賃率差異",lp),F("作業時間差異",lq)].map((f,j)=>P("差異計算 "+(j+1),"",[f],2,["実際生産量×標準消費量×標準単価。","（標準単価−実際単価）×実際数量。","（標準数量−実際数量）×標準単価。","実際生産量×標準時間×標準賃率。","（標準賃率−実際賃率）×実際時間。","（標準時間−実際時間）×標準賃率。"][j],"差異分析表")))}
function generate(seed,variant=0){let r=rng(seed+variant*1777),blocks=[q1(r,variant),[consolidation,securities,equity,inventory][variant%4](r),closing(r),factory(r),[process,cvp,standard][Math.floor(variant/4)%3](r)];return blocks.map((b,k)=>({...b,id:"b"+k,parts:b.parts.map((p,j)=>({...p,id:"b"+k+"p"+j,fields:p.fields.map((f,i)=>({...f,id:"b"+k+"p"+j+"f"+i}))}))}))}
function num(s){if(s===undefined||s===null||String(s).trim()==="")return NaN;return Number(String(s).replace(/[,，\s]/g,"").replace(/[０-９]/g,c=>String.fromCharCode(c.charCodeAt(0)-65248)).replace(/−/g,"-"))}
function matches(f,v){if(f.type==="account")return String(v||"").trim()===f.answer;let n=num(v);if(f.answer===0&&(v===undefined||v===null||String(v).trim()===""))return false;return Number.isFinite(n)&&Math.abs(n-f.answer)<.005}
function gradePart(p,a){if(p.kind==="journal"){let d=[],c=[],expectedD=[],expectedC=[];for(let j=0;j<p.rows.length;j++){let f=p.fields.slice(j*4,j*4+4),x=p.rows[j],ds=String(a[f[0].id]||"").trim(),cs=String(a[f[2].id]||"").trim(),dv=num(a[f[1].id]),cv=num(a[f[3].id]);if(ds||Number.isFinite(dv)&&dv!==0)d.push(ds+"|"+dv);if(cs||Number.isFinite(cv)&&cv!==0)c.push(cs+"|"+cv);if(x.d)expectedD.push(x.d+"|"+x.dn);if(x.c)expectedC.push(x.c+"|"+x.cn)}return JSON.stringify(d.sort())===JSON.stringify(expectedD.sort())&&JSON.stringify(c.sort())===JSON.stringify(expectedC.sort())?p.points:0}
return p.fields.every(f=>matches(f,a[f.id]))?p.points:0}
function grade(bs,a){let scores=bs.map(b=>b.parts.reduce((n,p)=>n+gradePart(p,a),0));return {scores,total:scores.reduce((a,b)=>a+b,0),commercial:scores.slice(0,3).reduce((a,b)=>a+b,0),industrial:scores.slice(3).reduce((a,b)=>a+b,0)}}
function answers(bs){return Object.fromEntries(bs.flatMap(b=>b.parts.flatMap(p=>p.fields.map(f=>[f.id,f.answer]))))}
root.ExamPro={generate,grade,gradePart,answers,matches};
})(globalThis);

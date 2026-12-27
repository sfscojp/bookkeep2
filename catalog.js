(function(root){
"use strict";
const industries=[
{id:"fashion",name:"アパレル",kind:"小売",product:"デザイナーバッグ",icon:"♢",color:"#d6a2b7",price:12000,cost:6200,demand:45,staff:2,risk:1.02},
{id:"jewelry",name:"宝飾品",kind:"高級小売",product:"ジュエリー",icon:"◆",color:"#efca82",price:28000,cost:16000,demand:20,staff:2,risk:1.05},
{id:"food",name:"飲食業",kind:"サービス",product:"プレミアムメニュー",icon:"◇",color:"#e3ad75",price:3000,cost:1250,demand:170,staff:2,risk:1.01},
{id:"auto",name:"自動車販売",kind:"小売",product:"プレミアム車両（模型取引）",icon:"◈",color:"#a1becf",price:45000,cost:29000,demand:12,staff:2,risk:1.10},
{id:"hotel",name:"ホテル",kind:"サービス",product:"宿泊プラン",icon:"▥",color:"#b9a4e6",price:14500,cost:7000,demand:35,staff:0,risk:1.03,service:true},
{id:"property",name:"不動産",kind:"サービス",product:"物件仲介サービス",icon:"▦",color:"#d4c192",price:38000,cost:13000,demand:14,staff:3,risk:1.06,service:true},
{id:"chip",name:"半導体製造",kind:"製造",product:"半導体モジュール",icon:"▧",color:"#65ccda",price:11500,cost:5200,demand:45,staff:1,risk:1.03},
{id:"car",name:"自動車製造",kind:"製造",product:"精密車載部品",icon:"▨",color:"#b9d4eb",price:15000,cost:8500,demand:35,staff:1,risk:1.06},
{id:"cosmetic",name:"化粧品製造",kind:"製造",product:"高級美容液",icon:"✧",color:"#ef9eb7",price:5200,cost:2100,demand:100,staff:2,risk:1.01},
{id:"pharma",name:"医薬品製造",kind:"製造",product:"製造研修用製品",icon:"✚",color:"#94d9c6",price:10500,cost:4800,demand:48,staff:1,risk:1.02},
{id:"foodfactory",name:"食品製造",kind:"製造",product:"高級食品",icon:"▣",color:"#edb572",price:2200,cost:1100,demand:220,staff:1,risk:1.01},
{id:"robot",name:"ロボット製造",kind:"製造",product:"制御ユニット",icon:"⚙",color:"#96bcea",price:22000,cost:12500,demand:25,staff:1,risk:1.08}
];
const staff=[
{name:"瀬名 玲奈",role:"財務責任者・CFO",age:32,style:"冷静で知的な財務のプロ",line:"社長、数字の意味を理解すれば、会社はもっと強くなります。"},
{name:"黒瀬 美緒",role:"生産統括・COO",age:30,style:"行動力のある現場責任者",line:"原価の流れを把握して、ライバルより効率的な工場を作りましょう。"},
{name:"白石 彩",role:"営業・販売統括",age:29,style:"華やかな交渉の達人",line:"価格だけでなく利益率も見ながら、売上を伸ばしましょう。"},
{name:"橘 エリカ",role:"資金調達・投資戦略",age:34,style:"洗練された投資アドバイザー",line:"成長には資金が必要です。借入と自己資本のバランスを考えて。"},
{name:"神崎 玲香",role:"国際取引",age:31,style:"国際的な視野を持つ交渉役",line:"海外取引では、為替の変化も利益に影響しますよ。"},
{name:"藤堂 真琴",role:"企業買収・連結会計",age:35,style:"知性と大胆さを兼ね備えた幹部",line:"グループの利益を正しく見るには、内部取引を整理する必要があります。"}
];
const titles={C:["創業の朝","街に第一号店","設備投資の決断","金融街への進出","決算の夜","企業グループの形成","都市の覇者"],I:["工場を立ち上げる","材料と労務の流れ","設備のフル稼働","大口受注の争奪","量産と品質","利益を最大化する","製造王の座"]};
const desc={C:["資本金100万円で創業。帳簿を整え、最初の取引へ。","市場に競合店が出現。現金と債権を管理して信用を築く。","設備投資を検討し、固定資産の取得と償却を学ぶ。","海外取引や金融商品を扱い、リスクを読み解く。","決算報告書を完成させ、投資家の信用を得る。","関連企業と交渉し、連結会計をマスターする。","スポンサーとライバルの前で経営力を証明する。"],I:["小規模工場を開設し、原価の流れを理解する。","材料・労務・経費を管理して生産を始める。","製造間接費を配賦し、部門ごとの効率を改善する。","顧客から大口受注。指図書ごとに採算を判断する。","量産ラインを拡張し、仕掛品や仕損を管理する。","差異分析とCVPで利益最大化を目指す。","工場決算を完成させ、ライバルを追い越す。"]};
root.Catalog={industries,staff,titles,desc};
})(globalThis);

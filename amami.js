let spirit = 0;
let experience = 0;
let nature = 0;
let current = 0;

const questions = [

{
q:"旅行先で一番楽しみなのは？",
choices:[
{text:"パワースポット", type:"spirit"},
{text:"アクティビティ", type:"experience"},
{text:"絶景を見る", type:"nature"}
]
},

{
q:"旅行先で求めるものは？",
choices:[
{text:"その土地ならではの場所に訪れること", type:"spirit"},
{text:"普段出来ないことに挑戦すること", type:"experience"},
{text:"綺麗な景色や自然と触れ合うこと", type:"nature"}
]
},

{
q:"どういう時間を過ごすのが好き？",
choices:[
{text:"静かな場所で心を落ち着ける時間", type:"spirit"},
{text:"何かを作ったり、体を動かしたりする時間", type:"experience"},
{text:"海や森を眺めながら、ゆっくりと過ごす時間", type:"nature"}
]
},

{
q:"旅行で重視するものは？",
choices:[
{text:"心の充実", type:"spirit"},
{text:"思い出作り", type:"experience"},
{text:"景色", type:"nature"}
]
},

{
q:"自分について一番近いのは？",
choices:[
{text:"占いを信じる方だ", type:"spirit"},
{text:"何事もとりあえず試してみたい方だ", type:"experience"},
{text:"のんびりしたい方だ", type:"nature"}
]
},

{
q:"自分について一番近いのは？",
choices:[
{text:"想像力が豊かな方だ", type:"spirit"},
{text:"好奇心旺盛な方だ", type:"experience"},
{text:"ぼーっとするのが好きだ", type:"nature"}
]
},

{
q:"自分について一番近いのは？",
choices:[
{text:"運命や縁を信じる方だ", type:"spirit"},
{text:"刺激が好きな方だ", type:"experience"},
{text:"感受性豊かな方だ", type:"nature"}
]
}

];

function startQuiz(){

spirit = 0;
experience = 0;
nature = 0;
current = 0;

document.getElementById("result").innerHTML="";

showQuestion();

}

function showQuestion(){

let q = questions[current];

document.getElementById("question").innerHTML =
`${current + 1} / 7<br>${q.q}`;

document.getElementById("choices").innerHTML = "";

q.choices.forEach(choice => {

document.getElementById("choices").innerHTML +=
`<button onclick="answer('${choice.type}')">
${choice.text}
</button><br><br>`;

});

}

function answer(type){

if(type==="spirit") spirit++;
if(type==="experience") experience++;
if(type==="nature") nature++;

current++;

if(current < questions.length){
showQuestion();
}
else{
showResult();
}

}

function showResult(){

document.getElementById("question").innerHTML="";
document.getElementById("choices").innerHTML="";

let result="";

if(
(spirit===3 && experience===2 && nature===2) ||
(spirit===2 && experience===3 && nature===2) ||
(spirit===2 && experience===2 && nature===3)
){
result = `
<h2>🌺 奄美欲張り満喫タイプ 🪸</h2>
<h4>奄美の良いところを全て味わいたいあなたには、1日で回れるおすすめの観光プランをどうぞ！</h4><br>
<h3>・ハートロック</h3>
<p>🚙空港から車で約15~20分</p>
<a href="https://www.town.tatsugo.lg.jp/kikakukanko/kanko/heartrock.html" target="_blank">-詳しく見る-</a>
<p>干潮時にだけ姿を現す、自然が作り出したハート型の潮だまり。恋愛のパワースポットとしても人気で、ハートロックの写真をスマートフォンの待ち受けにすると恋が叶うという言い伝えも！訪れる際は潮の満ち引きを確認することがマストです！</p>
<br><h3>・あやまる岬</h3>
<p>🚙空港から車で約8~10分</p>
<a href="https://www.kagoshima-kankou.com/guide/10223" target="_blank">-詳しく見る-</a>
<p>神々が宿る地と伝えられていて、奄美十景の一つにも数えられる絶景スポット！小高い展望台からは、サンゴ礁が広がる美しい海や水平線を一望できます。晴れた日には遠くの喜界島まで見渡せることも。昼間の青い海はもちろん、空気の澄んだ夜には星空観察も！条件が良いと、肉眼で天の川が見えるという噂も！</p>
<br><h3>・黒瀬の森マングローブパーク</h3>
<p>🚙空港から車で約70分</p>
<a href="https://www.mangrovepark.com/" target="_blank">-詳しく見る-</a>
<p>東京ドームおよそ15個分のマングローブの森を、カヌーで探検してみませんか？亜熱帯特有の植物に囲まれた水路を進むと、まるでジャングルの中に迷い込んだような気分！水面に反射する森の景色や、そこに暮らす生き物たちを間近で観察できます。初心者向けのガイド付き体験もあるため、初めてでも楽しめます。</p>
<br><h3>・大浜海浜公園</h3>
<p>🚙空港からバスで約50分、車で約70分</p>
<a href="https://ohama.marutani-amami.com/" target="_blank">-詳しく見る-</a>
<p>白い砂浜と青い海が広がる、奄美を代表する海辺のスポット！夕方には東シナ海に沈む美しい夕日を眺めるサンセットは地元民にも人気！夜には砂浜で寝転びながら、満天の星空も楽しめます。園内には奄美海洋展示館もあり、ウミガメなど海の生き物について知ることもできます。</p>
    `
}

else if(spirit>=4){
result=`
<h2>✨ とにかくスピ活タイプ 🔮</h2>
<h4>占いやスピリチュアルなものに興味があるあなた。奄美で心機一転、新しい自分を見付けに行きませんか？</h4><br>
<h3>・ハートロック</h3>
<p>🚙空港から車で約15~20分</p>
<a href="https://www.town.tatsugo.lg.jp/kikakukanko/kanko/heartrock.html" target="_blank">-詳しく見る-</a>
<p>干潮時にだけ姿を現す、自然が作り出したハート型の潮だまり。恋愛のパワースポットとしても人気で、ハートロックの写真をスマートフォンの待ち受けにすると恋が叶うという言い伝えも！訪れる際は潮の満ち引きを確認することがマストです！</p>
<br><h3>・フクギ並木</h3>
<p>🚙空港から車で約1時間5分</p>
<a href="https://www.amami-tourism.org/scenic-spots/%E3%83%95%E3%82%AF%E3%82%AE%E4%B8%A6%E6%9C%A8/" target="_blank">-詳しく見る-</a>
<p>長い年月をかけて育った福木の木々が、緑のトンネルのように連なる癒やしのスポット。もともとは防風や防火のために植えられたもので、今では地域の人々の憩いの場所になっています。フクギの葉に願いを書き、葉が落ちたら願いが叶うと言われていたり、葉が二つ揃って出てくることから、夫婦やカップルにご利益がある噂も！</p>
<br><h3>・高千穂神社</h3>
<p>🚙空港から車で約45~50分</p>
<a href="https://www.kagojinjacho.or.jp/shrine-search/area-ooshima/%E5%A5%84%E7%BE%8E%E5%B8%82/859/" target="_blank">-詳しく見る-</a>
<p>名瀬の街に鎮座する、地域の人々に親しまれている神社。静かな境内で参拝しながら、日頃の感謝や願い事を伝えてみませんか？境内には、近づくとセンサーが反応して水が流れる龍の手水舎があり、御朱印やお守りを求めて訪れる人も。観光の際に土地の神様へご挨拶をするように参拝するのもおすすめです。</p>
`
}

else if(experience>=4){
result=`
<h2>🎨 アクティブ芸術家タイプ 🌊</h2>
<h4>新しいものに挑戦することが好きなあなた。奄美ならではの体験をしてみませんか？</h4><br>
<h3>・OCEANZ(オーシャンズ)</h3>
<p>🚙空港から車で約10~15分</p>
<a href="https://www.oceanz-jp.com/" target="_blank">-詳しく見る-</a>
<p>透明度の高い奄美の海に潜って、色鮮やかなサンゴ礁や海の生き物たちに出会ってみませんか？運が良ければ、優雅に泳ぐウミガメに出会えることも！初心者向けのシュノーケリングやスキンダイビングなどのプランもあり、奄美の海を満喫したい方におすすめです。</p>
<br><h3>・泥染め体験 大島柚村</h3>
<p>🚙空港から車で約20分</p>
<a href="https://www.tumugi.co.jp/" target="_blank">-詳しく見る-</a>
<p>奄美大島の伝統工芸「本場奄美大島紬」の染色技法である泥染めを体験！シャリンバイという植物の染料と、鉄分を含む泥を使って布を染め上げます。ハンカチやTシャツなどを自分だけの模様に仕上げられるので、旅の思い出づくりにもぴったり！奄美ならではの伝統文化に触れてみませんか？</p>
<br><h3>・それいゆファーム</h3>
<p>🚙空港から車で約15分</p>
<a href="https://soleilsmile.com/" target="_blank">-詳しく見る-</a>
<p>奄美の自然の中で楽しむ、ちょっと珍しいヤギミルク体験。牛乳とはひと味違う風味のヤギミルクを味わってみませんか？普段なかなか触れる機会のないヤギとの出会いも楽しみの一つ。いつもとは違う食体験をしてみたい方におすすめ！</p>
`
}

else if(nature>=4){
result=`
<h2>🌴 自然と一体化タイプ 🐢</h2>
<h4>自然と触れ合うことが好きなあなた。奄美の自然にどっぷり浸りませんか？</h4><br>
<h3>・前肥田ガジュマル</h3>
<p>🚙空港から車で約10~15分</p>
<a href="https://amamitabi.com/maehida-banyan-tree/" target="_blank">-詳しく見る-</a>
<p>奄美一ともいわれる大きなガジュマルの並木が広がる場所。約100年前に畑や家畜を守るために植えられた木々が、現在も美しい景観を作り出しています。ガジュマルには、奄美の妖怪「ケンムン」が住んでいるという言い伝えも！神秘的な木漏れ日の中で、島ならではの自然と伝承に触れてみませんか？</p>
<br><h3>・大浜海浜公園</h3>
<p>🚙空港からバスで約50分、車で約70分</p>
<a href="https://ohama.marutani-amami.com/" target="_blank">-詳しく見る-</a>
<p>白い砂浜と青い海が広がる、奄美を代表する海辺のスポット！夕方には東シナ海に沈む美しい夕日を眺めるサンセットは地元民にも人気！夜には満天の星空も楽しめます。園内には奄美海洋展示館もあり、ウミガメなど海の生き物について知ることもできます。</p>
<br><h3>・土盛海岸</h3>
<p>🚙空港から車で約6分</p>
<a href="https://www.kagoshima-kankou.com/guide/10224" target="_blank">-詳しく見る-</a>
<p>「ブルーエンジェル」の愛称で知られる、透明度の高い美しい海岸。白い砂浜とエメラルドグリーンから青へと変化する海の色が魅力！時間帯や天候によっても異なる表情を見せる、思わず写真に収めたくなる絶景スポットです。珍しい貝殻もあるかも？</p>
`
}

else if(spirit===3 && experience===3){
result=`
<h2>✨🎨 神秘の探検家タイプ</h2>
<h4>身も清めながら、自然に浸ってみませんか？</h4><br>
<h3>・マテリアの滝</h3>
<p>🚙空港から車で約1時間半~2時間</p>
<a href="https://www.kagoshima-kankou.com/guide/10264" target="_blank">-詳しく見る-</a>
<p>深い森の中にひっそりと佇む、透明感のある水が美しい滝。かつて人々が滝壺に映る太陽の光を見て、その美しさを称えたことが名前の由来とされています。緑に囲まれた静かな空間で、滝の音や澄んだ空気を感じてみませんか？滝つぼでは、水遊びをすることも！</p>
<br><h3>・枝手久島 探検ツアー</h3>
<p>🚙空港から車で待ち合わせ場所まで約1時間半~2時間</p>
<a href="https://www.env.go.jp/nature/nationalparks/try/all/act1521.html" target="_blank">-詳しく見る-</a>
<p>船で無人島へ渡り、手つかずの自然が残る島を探検！ジャングルのような森や海岸線を歩きながら、ヤギやイノシシ、珍しい鳥たちに出会えるかも！周辺の集落や神社、展望スポットも巡る、自然と歴史を一度に楽しめる冒険型のツアーです。</p>
`
}

else if(spirit===3 && nature===3){
result=`
<h2>✨🌴 大地のパワーを感じたいタイプ</h2>
<h4>自然の歴史に触れて、五感で奄美を感じませんか？</h4><br>
<h3>・あやまる岬</h3>
<p>🚙空港から車で約8~10分</p>
<a href="https://www.kagoshima-kankou.com/guide/10223" target="_blank">-詳しく見る-</a>
<p>神々が宿る地と伝えられていて、奄美十景の一つにも数えられる絶景スポット！小高い展望台からは、サンゴ礁が広がる美しい海や水平線を一望できます。晴れた日には遠くの喜界島まで見渡せることも。昼間の青い海はもちろん、空気の澄んだ夜には星空観察も！</p>
<br><h3>・湯湾岳</h3>
<p>🚙空港から車で約1時間半前後</p>
<a href="https://www.kagoshima-kankou.com/guide/13093" target="_blank">-詳しく見る-</a>
<p>奄美大島の最高峰であり、古くから霊峰として崇められてきた湯湾岳。奄美大島の始祖とされるアマミコ・シニレクが降り立った地という伝説が残されています。駐車場から約15分歩くと祠のある広場「ターサ」に到着。神話や島の信仰に触れながら、神秘的な森の空気を感じてみませんか？</p>
`
}

else if(experience===3 && nature===3){
result=`
<h2>🎨🌴 海と森の冒険家タイプ</h2>
<h4>奄美ならではの体験と自然を良いとこ取りしませんか？</h4><br>
<h3>・黒瀬の森マングローブパーク</h3>
<p>🚙空港から車で約70分</p>
<a href="https://www.mangrovepark.com/" target="_blank">-詳しく見る-</a>
<p>東京ドームおよそ15個分のマングローブの森を、カヌーで探検してみませんか？亜熱帯特有の植物に囲まれた水路を進むと、まるでジャングルの中に迷い込んだような気分！水面に反射する森の景色や、そこに暮らす生き物たちを間近で観察できます。初心者向けのガイド付き体験もあるため、初めてでも楽しめます。</p>
<br><h3>・大浜海浜公園</h3>
<p>🚙空港からバスで約50分、車で約70分</p>
<a href="https://ohama.marutani-amami.com/" target="_blank">-詳しく見る-</a>
<p>白い砂浜と青い海が広がる、奄美を代表する海辺のスポット！夕方には東シナ海に沈む美しい夕日を眺めるサンセットは地元民にも人気！夜には満天の星空も楽しめます。園内には奄美海洋展示館もあり、ウミガメなど海の生き物について知ることもできます。</p>
`
}

document.getElementById("result").innerHTML =
`<br><br>あなたの結果は...<br><br>${result}`;
}
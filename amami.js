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
<h3>・</h3>
<p></p>
<h3>・</h3>
<p>
<h3>・</h3>
<p></p>
    `
}

else if(spirit>=4){
result=`
<h2>✨ とにかくスピ活タイプ 🔮</h2>
<h4>～なあなた</h4><br>
<h3>・高千穂神社</h3>
<p></p>
<h3>・ハートロック</h3>
<p>
<h3>・フクギ並木</h3>
<p></p>
`
}

else if(experience>=4){
result=`
<h2>🎨 アクティブ芸術家タイプ 🌊</h2>
<h3>・</h3>
<p></p>
<h3>・</h3>
<p>
<h3>・</h3>
<p></p>
`
}

else if(nature>=4){
result=`
<h2>🌴 自然と一体化タイプ 🐢</h2>
<h3>・</h3>
<p></p>
<h3>・</h3>
<p>
<h3>・</h3>
<p></p>
`
}

else if(spirit===3 && experience===3){
result=`
<h2>✨🎨 スピ活×体験タイプ</h2>
<h3>・</h3>
<p></p>
<h3>・</h3>
<p>
<h3>・</h3>
<p></p>
`
}

else if(spirit===3 && nature===3){
result=`
<h2>✨🌴 スピ活×自然タイプ</h2>
<h3>・</h3>
<p></p>
<h3>・</h3>
<p>
<h3>・</h3>
<p></p>
`
}

else if(experience===3 && nature===3){
result=`
<h2>🎨🌴 体験×自然タイプ</h2>
<h3>・</h3>
<p></p>
<h3>・</h3>
<p>
<h3>・</h3>
<p></p>
`
}

document.getElementById("result").innerHTML =
`<br><br>あなたの結果は...<br><br>${result}`;
}
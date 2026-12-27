(function(root){"use strict";
let job=null;const pitches=[1.03,0.94,1.13,.89,1.19,1.07],rates=[.96,.92,1.02,.89,1.04,.97];
function stop(){if(job){clearInterval(job.tick);if(job.img)job.img.src=job.idle;job=null}try{root.speechSynthesis?.cancel()}catch{}}
function speak(i,text,img,status,art){stop();let idle=art("full",i);if(!root.speechSynthesis||!root.SpeechSynthesisUtterance){if(status)status.textContent="端末に音声合成がありません。モーションのみ表示します。";return}
let u=new SpeechSynthesisUtterance(text),voices=speechSynthesis.getVoices().filter(v=>/^ja/i.test(v.lang));if(voices.length)u.voice=voices[i%voices.length];u.lang="ja-JP";u.pitch=pitches[i];u.rate=rates[i];let j={img,idle,tick:null},frame=0;job=j;
function step(){if(job!==j)return;if(img){img.src=art("frame-"+i,frame%12+1)||idle;frame++}}
u.onstart=()=>{if(job!==j)return;if(status)status.textContent="会話中";step();j.tick=setInterval(step,150)};
u.onboundary=()=>{if(job===j)step()};u.onend=()=>{if(job===j){stop();if(status)status.textContent="会話終了"}};u.onerror=()=>{if(job===j){stop();if(status)status.textContent="音声を再生できません。端末の日本語音声設定を確認してください。"}};
if(status)status.textContent="音声準備中";try{speechSynthesis.speak(u)}catch{stop();if(status)status.textContent="音声再生に失敗しました。"}}
root.AvatarMotion={stop,speak};
})(globalThis);

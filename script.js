// Все основные настройки собраны здесь — поздравление легко изменить под себя.
const BIRTHDAY = new Date('2026-12-12T00:00:00+05:00');
const wishes = [
 ['Здоровья','Пусть энергии хватает на все приключения.','💪'],['Удачи','Пусть нужный шанс всегда оказывается рядом.','🍀'],['Побед','Пусть сложные уровни покоряются.','🏆'],['Друзей','Пусть рядом будут верные и весёлые люди.','🤝'],['Радости','Побольше поводов улыбаться каждый день.','😄'],['Успехов','Пусть старания превращаются в результат.','🚀'],['Вдохновения','Пусть крутые идеи не заканчиваются.','💡'],['Приключений','Пусть каждый месяц приносит историю.','🌍'],['Уверенности','Смело пробуй новое и верь в себя.','🦁'],['Отдыха','Пусть будет время и на дела, и на чилл.','🎧'],['Исполнения желаний','Пусть мечты постепенно становятся планами.','⭐'],['Классных эмоций','Пусть год будет ярким и незабываемым.','🎉'],['Новых открытий','Пусть мир удивляет только хорошим.','🧭'],['Счастья','Пусть хороших дней будет очень-очень много.','❤️']
];
const $ = s => document.querySelector(s);
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove('show'),2600)}
function showModal(title,text,emoji='✨'){ $('#modalTitle').textContent=title;$('#modalText').textContent=text;$('#modalEmoji').textContent=emoji;$('#messageModal').classList.remove('hidden');}
$('#modalClose').onclick=()=>$('#messageModal').classList.add('hidden');
function confetti(amount=90){const colors=['#ff63bd','#9b7bff','#65e7ff','#ffd66b','#ffffff'];for(let i=0;i<amount;i++){const el=document.createElement('i');el.className='confetti';el.style.left=Math.random()*100+'vw';el.style.background=colors[Math.floor(Math.random()*colors.length)];el.style.animationDuration=(2.2+Math.random()*2.8)+'s';el.style.animationDelay=(Math.random()*.5)+'s';el.style.transform=`rotate(${Math.random()*360}deg)`;document.body.appendChild(el);setTimeout(()=>el.remove(),5500)}}
function updateCountdown(){let diff=BIRTHDAY-new Date();if(diff<=0){$('#days').textContent=$('#hours').textContent=$('#minutes').textContent=$('#seconds').textContent='00';$('#countLabel').textContent='СЕГОДНЯ ТВОЙ ДЕНЬ! С ДНЁМ РОЖДЕНИЯ! 🎉';return}const d=Math.floor(diff/86400000),h=Math.floor(diff%86400000/3600000),m=Math.floor(diff%3600000/60000),s=Math.floor(diff%60000/1000);$('#days').textContent=String(d).padStart(2,'0');$('#hours').textContent=String(h).padStart(2,'0');$('#minutes').textContent=String(m).padStart(2,'0');$('#seconds').textContent=String(s).padStart(2,'0')}
updateCountdown();setInterval(updateCountdown,1000);
// Рисуем 14 карточек пожеланий.
$('#wishGrid').innerHTML=wishes.map((w,i)=>`<article class="glass wish"><div class="num">ПОЖЕЛАНИЕ ${String(i+1).padStart(2,'0')}</div><div class="emoji">${w[2]}</div><h3>${w[0]}</h3><p>${w[1]}</p></article>`).join('');
// Блокировка всех разделов до подтверждения прочтения письма.
const gate=$('#gate'), site=$('#site');let read=localStorage.getItem('asad14_read')==='yes';
function setGate(){gate.classList.toggle('hidden',read);site.classList.toggle('locked',!read);document.querySelectorAll('.navlinks button').forEach(b=>b.disabled=!read)}
setGate();
$('#gateGo').onclick=()=>{document.querySelector('#letter').scrollIntoView({behavior:'smooth'});toast('Мистер Фиш наблюдает за чтением 🐟')};
$('#readBtn').onclick=()=>{read=true;localStorage.setItem('asad14_read','yes');setGate();confetti(65);toast('Доступ открыт! Мистер Фиш гордится тобой 🐟');document.querySelector('#wishes').scrollIntoView({behavior:'smooth'})};
function go(id){if(!read){gate.classList.remove('hidden');return}document.getElementById(id)?.scrollIntoView({behavior:'smooth'});document.querySelectorAll('.navlinks button').forEach(b=>b.classList.toggle('active',b.dataset.go===id))}
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.go)));
$('#surpriseTop').onclick=()=>{if(!read){gate.classList.remove('hidden');return}showModal('Сюрприз для Асада!','Ты официально получил +100 к удаче, +50 к настроению и бесконечный запас праздничного торта.','🎁');confetti(55)};
$('#fishSpeak').onclick=()=>{const lines=['Буль-буль! Асад, ты сегодня главный улов! 🐟','Мой прогноз: впереди море крутых событий!','Срочное сообщение: торт обнаружен. Повторяю: торт обнаружен!','14 лет? Это уже серьёзный рыбный стаж!'];toast(lines[Math.floor(Math.random()*lines.length)])};
// Викторина с подсчётом очков. Ответы про личные предпочтения не выдумываем — вопросы праздничные.
const questions=[
 {q:'Сколько лет исполняется Асаду?',a:['13','14','15','100 (по вайбу)'],c:1},
 {q:'В какой день отмечаем день рождения?',a:['10 декабря','11 декабря','12 декабря','31 декабря'],c:2},
 {q:'Кто сегодня главный герой?',a:['Мистер Фиш','Асад','Торт','Все сразу'],c:1},
 {q:'Что лучше всего пожелать имениннику?',a:['Удачи и счастья','Побольше лагов','Домашку на праздник','Разряженный телефон'],c:0},
 {q:'Какой уровень открылся у Асада?',a:['Уровень 12','Уровень 13','Уровень 14','Уровень 99'],c:2}
];let qi=0,score=0,answered=false;
function renderQuiz(){const q=questions[qi];$('#quizStep').textContent=`Вопрос ${qi+1} из ${questions.length}`;$('#quizScore').textContent=`Счёт: ${score}`;$('#quizProgress').style.width=(qi/questions.length*100)+'%';$('#quizArea').innerHTML=`<div class="question">${q.q}</div><div class="answers">${q.a.map((a,i)=>`<button class="answer" data-answer="${i}" type="button">${a}</button>`).join('')}</div>`;$('#quizArea').querySelectorAll('.answer').forEach(b=>b.onclick=()=>answerQuiz(+b.dataset.answer))}
function answerQuiz(n){if(answered)return;answered=true;const q=questions[qi];$('#quizArea').querySelectorAll('.answer').forEach((b,i)=>{b.disabled=true;if(i===q.c)b.classList.add('correct');else if(i===n)b.classList.add('wrong')});if(n===q.c)score++;$('#quizScore').textContent=`Счёт: ${score}`;setTimeout(()=>{qi++;answered=false;if(qi<questions.length)renderQuiz();else{$('#quizProgress').style.width='100%';$('#quizArea').innerHTML=`<div class="question">Твой результат: ${score} из ${questions.length} 🎉</div><p style="color:var(--muted)">Мистер Фиш ставит тебе ${score>=4?'легендарный':'почётный'} балл за участие!</p><button class="btn" id="quizAgain" type="button">Пройти ещё раз</button>`;$('#quizAgain').onclick=()=>{qi=0;score=0;renderQuiz()};confetti(45)}},850)}
renderQuiz();
// Подарки открываются по нажатию, каждый — отдельный сюрприз.
const gifts=[
 ['🎮','Подарок №1: режим победителя','Пусть каждый новый уровень даётся легко, а победы запоминаются надолго!'],
 ['🍰','Подарок №2: торт без калорий… для мечты','Сегодня можно официально съесть кусочек праздничного настроения. И ещё один.'],
 ['🚀','Подарок №3: билет в крутой год','Впереди 365 возможностей попробовать что-то новое и сделать этот год легендарным!']
];
document.querySelectorAll('[data-gift]').forEach(b=>b.onclick=()=>{const g=gifts[+b.dataset.gift];b.querySelector('.boxemoji').textContent='🎊';b.querySelector('p').textContent='Открыто!';showModal(g[1],g[2],g[0]);confetti(38)});
const predictions=['В ближайшее время тебя ждёт неожиданно классная новость.','Твоя следующая идея окажется лучше, чем ты думаешь.','Скоро появится повод гордиться собой — не пропусти его!','Тебя ждёт день, который захочется повторить.','Удача уже направляется к тебе. Она просто немного заблудилась.','Один из обычных дней превратится в отличную историю.','Твой новый уровень принесёт новые возможности.','Мистер Фиш видит в будущем много смеха и вкусной еды.','Смелая попытка принесёт полезный опыт и приятный результат.'];
$('#predictBtn').onclick=()=>{$('#predictionText').textContent=predictions[Math.floor(Math.random()*predictions.length)];confetti(22)};
$('#wishForm').onsubmit=e=>{e.preventDefault();const name=$('#wishName').value.trim(),message=$('#wishMessage').value.trim();if(!name||!message)return;const notes=JSON.parse(localStorage.getItem('asad14_wall')||'[]');notes.unshift({name,message});localStorage.setItem('asad14_wall',JSON.stringify(notes.slice(0,30)));$('#wishName').value='';$('#wishMessage').value='';renderWall();toast('Пожелание добавлено ❤️');confetti(18)};
function renderWall(){const notes=JSON.parse(localStorage.getItem('asad14_wall')||'[]');$('#wallList').innerHTML=notes.length?notes.map(n=>`<article class="wall-note"><strong>${escapeHTML(n.name)}</strong><p>${escapeHTML(n.message)}</p></article>`).join(''):'<p style="color:var(--muted);text-align:center">Пока здесь тихо. Стань первым, кто оставит пожелание!</p>'}
function escapeHTML(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
renderWall();
// Музыка создаётся средствами браузера — внешний аудиофайл не нужен.
let audioCtx=null,oscillators=[],musicOn=false,melodyTimer=null;
function startMusic(){const AC=window.AudioContext||window.webkitAudioContext;if(!AC){toast('Браузер не поддерживает праздничное аудио');return}audioCtx=audioCtx||new AC();audioCtx.resume();musicOn=true;const notes=[523.25,659.25,783.99,659.25,587.33,698.46,880,698.46];let i=0;function play(){if(!musicOn)return;const osc=audioCtx.createOscillator(),gain=audioCtx.createGain();osc.type='sine';osc.frequency.value=notes[i++%notes.length];gain.gain.setValueAtTime(.0001,audioCtx.currentTime);gain.gain.exponentialRampToValueAtTime(.055,audioCtx.currentTime+.03);gain.gain.exponentialRampToValueAtTime(.0001,audioCtx.currentTime+.32);osc.connect(gain);gain.connect(audioCtx.destination);osc.start();osc.stop(audioCtx.currentTime+.34);melodyTimer=setTimeout(play,390)}play();$('#musicBtn').textContent='♫ Музыка: вкл.'}
function stopMusic(){musicOn=false;clearTimeout(melodyTimer);$('#musicBtn').textContent='♫ Музыка: выкл.'}
$('#musicBtn').onclick=()=>{if(musicOn)stopMusic();else startMusic()};
$('#fireworksBtn').onclick=()=>{confetti(180);showModal('БА-БА-БА-БАХ! 🎆','Праздничный салют запущен! С днём рождения, Асад! Пусть всё будет супер!','🎇')};
let easterCount=0;$('#easter').onclick=()=>{easterCount++;if(easterCount>=5){easterCount=0;showModal('СЕКРЕТНОЕ ПОСЛАНИЕ','Если ты нашёл это сообщение, значит, внимательность у тебя на максимуме. Мистер Фиш передаёт: ты легенда! 🐟','🕵️');confetti(50)}else toast(`Ещё ${5-easterCount} нажатия до секрета…`)};
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#messageModal').classList.add('hidden')});
if(new Date()>=BIRTHDAY){confetti(70);$('#countLabel').textContent='СЕГОДНЯ ТВОЙ ДЕНЬ! С ДНЁМ РОЖДЕНИЯ! 🎉'}

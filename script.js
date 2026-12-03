(function(){
// Hero ring: people in a circle (solidarity)
var r=document.getElementById('ring');
if(r){var s='<circle cx="150" cy="150" r="105" fill="none" stroke="#E0A526" stroke-width="1.5" stroke-dasharray="3 7"/><circle cx="150" cy="150" r="30" fill="#E0A526" opacity=".9"/>';
for(var i=0;i<10;i++){var a=i/10*6.2832,x=150+105*Math.cos(a),y=150+105*Math.sin(a);
s+='<circle cx="'+x.toFixed(1)+'" cy="'+(y-9).toFixed(1)+'" r="8" fill="#fff"/><path d="M'+(x-13).toFixed(1)+' '+(y+16).toFixed(1)+'a13 14 0 0 1 26 0z" fill="#fff"/>';}
r.innerHTML=s;}
// Quiz: 5 random questions from a pool, shuffled; graded on Submit
var P=[{"q": "According to Genesis 1:27, where does human dignity come from?", "o": ["Being created in the image of God", "A person’s achievements", "Belonging to a particular community", "A person’s usefulness to society"], "e": "Genesis 1:27 says God created humans in his own image. CCC 1700 teaches that dignity is rooted in this, so it can never be earned or lost."}, {"q": "How does CCC 1906 describe the common good?", "o": ["The social conditions that help everyone reach fulfillment more fully and easily", "The wishes of the majority", "The total income of a nation", "The rules a school or government sets"], "e": "The common good is about the conditions (like fair access to education, safety and community life) that let every person flourish, not only some."}, {"q": "In Luke 10:25-37, whom does Jesus say was the “neighbor” to the man who was robbed?", "o": ["The Samaritan who showed mercy", "The priest", "The Levite", "Nobody in the story"], "e": "Jesus ends the parable by telling the man to “do likewise” (Luke 10:37): being a neighbor means acting with mercy, even across social divides."}, {"q": "Which best describes solidarity in Catholic teaching (CCC 1939-1940)?", "o": ["Friendship and social charity that shares both spiritual and material goods", "Feeling sorry for people from a distance", "Agreeing with everyone in a group", "Helping only people we already know"], "e": "Solidarity is an active commitment to the good of others, especially those who struggle, and it includes sharing what we have."}, {"q": "Which Benildean expression of the Lasallian core value “Communion in Mission” connects most directly to solidarity?", "o": ["Socially responsible", "God-centered", "Creative and innovative", "Excellent with integrity"], "e": "According to the College’s statement, Communion in Mission is expressed as being socially responsible: caring for the community we belong to."}, {"q": "In Matthew 25:40, Jesus says that what we do for “the least of these” is done to whom?", "o": ["Jesus himself", "Only the Church", "Only the person helped", "The government"], "e": "Jesus identifies himself with people in need. Serving them is serving Christ, which is why dignity and service belong together."}, {"q": "What does Acts 2:44-45 describe about the first Christians?", "o": ["They held things in common and shared with anyone in need", "They avoided contact with non-believers", "They kept their possessions strictly private", "They left their communities"], "e": "This early community is a picture of the common good in action: what each had was used to meet the needs of all."}, {"q": "According to CCC 1934, why do all people have equal dignity?", "o": ["They share the same nature and origin, created by God", "They all have the same abilities", "They all live under the same laws", "They all belong to the same family"], "e": "CCC 1934 teaches that all people are created in the image of the one God and share the same nature and origin, so equal dignity does not depend on talent, wealth or status."}, {"q": "Which is the best example of solidarity at school?", "o": ["Standing with a bullied classmate and making sure they are not alone", "Posting a sad emoji on a classmate’s struggle", "Staying neutral so you don’t get involved", "Helping only your close friends"], "e": "Solidarity goes beyond feeling sympathy. It means acting alongside people who are struggling, which is what the Good Samaritan did."}, {"q": "Which Benildean expression is paired with the core value of Faith on this site?", "o": ["God-centered", "Inclusive", "Socially responsible", "Creative and innovative"], "e": "The College lists Faith as God-centered. On this site it is linked to human dignity: we see God’s image in each person."}];
var qz=document.getElementById('quiz');
if(qz){var sb=document.getElementById('qsubmit'),sc=document.getElementById('score'),ag=document.getElementById('again'),qm=document.getElementById('qmsg'),cur=[],N=5;
function sh(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function build(){qz.innerHTML='';sc.textContent='';qm.textContent='';ag.hidden=true;sb.hidden=false;
cur=sh(P).slice(0,N).map(function(x){return {q:x.q,e:x.e,o:sh(x.o.map(function(t,k){return {t:t,c:k===0};}))};});
cur.forEach(function(x,i){var f=document.createElement('fieldset');f.className='q';
f.innerHTML='<legend>Question '+(i+1)+' of '+N+'</legend><p>'+x.q+'</p>'+x.o.map(function(o,j){return '<label><input type="radio" name="q'+i+'" value="'+j+'"> '+o.t+'</label>';}).join('')+'<div class="ex" role="status"></div>';
qz.appendChild(f);});}
sb.addEventListener('click',function(){var fs=qz.querySelectorAll('fieldset'),miss=[],score=0;
cur.forEach(function(x,i){if(!fs[i].querySelector('input:checked'))miss.push(i+1);});
if(miss.length){qm.textContent='Please answer every question before you submit. Still unanswered: '+miss.join(', ')+'.';fs[miss[0]-1].scrollIntoView({behavior:'smooth',block:'center'});return;}
qm.textContent='';
cur.forEach(function(x,i){var f=fs[i],c=f.querySelector('input:checked'),pick=+c.value,ok=x.o[pick].c,right=x.o.filter(function(o){return o.c;})[0].t,ex=f.querySelector('.ex'),ls=f.querySelectorAll('label');
x.o.forEach(function(o,j){if(o.c)ls[j].className='right';else if(j===pick)ls[j].className='wrong';});
f.querySelectorAll('input').forEach(function(n){n.disabled=true;});
ex.className='ex '+(ok?'ok':'no');ex.textContent=(ok?'Correct. ':'Not quite. The correct answer is “'+right+'.” ')+x.e;f.classList.add('done');if(ok)score++;});
sc.textContent='Your score: '+score+' / '+N+(score===N?' 🎉':'');sb.hidden=true;ag.hidden=false;sc.scrollIntoView({behavior:'smooth',block:'center'});});
ag.addEventListener('click',function(){build();document.getElementById('quiz-top').scrollIntoView({behavior:'smooth'});});
build();}
// Reflection corner (private, stored only in this browser)
var t=document.getElementById('note');
if(t){var m=document.getElementById('msg'),hist=document.getElementById('hist'),hh=document.getElementById('hist-h'),K='fia-entries';
function load(){try{return JSON.parse(localStorage.getItem(K))||[];}catch(e){return [];}}
function store(a){try{localStorage.setItem(K,JSON.stringify(a));return true;}catch(e){return false;}}
function render(){var a=load();hist.innerHTML='';hh.hidden=!a.length;
a.slice().reverse().forEach(function(x,n){var d=document.createElement('div');d.className='entry';
var sm=document.createElement('small');sm.textContent=x.d+' · '+x.q;var p=document.createElement('p');p.textContent=x.t;
var b=document.createElement('button');b.type='button';b.textContent='Delete';
b.addEventListener('click',function(){var l=load();l.splice(l.length-1-n,1);store(l);render();m.textContent='Deleted.';});
d.appendChild(sm);d.appendChild(p);d.appendChild(b);hist.appendChild(d);});}
document.getElementById('submit').addEventListener('click',function(){
if(!t.value.trim()){m.textContent='Write something first, then press Submit.';return;}
var q=document.querySelector('input[name=pq]:checked').value,l=load();
l.push({q:q,t:t.value.trim(),d:new Date().toLocaleDateString('en-PH',{year:'numeric',month:'short',day:'numeric'})});
if(store(l)){t.value='';render();m.textContent='Submitted. Thank you for reflecting. It is private and stays in this browser.';}
else{m.textContent='Your browser is blocking storage, so it could not be submitted.';}});
document.getElementById('clr').addEventListener('click',function(){t.value='';m.textContent='Writing cleared.';});
render();}
})();

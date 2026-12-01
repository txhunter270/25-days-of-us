const year=2026;

 

const days=[

[1,"Where the greatest love story began",["Day1.jpg"]],

[2,"That one night we…",["Day2.jpg"]],

[3,"Best decision I ever made",["Day3.jpg"]],

[4,"The one that started it all",["Day4a.jpg","Day4b.jpg"]],

[5,"That time we did rodeo stuff… and again and again",["Day5a.jpg","Day5b.jpg","Day5c.jpg","Day5d.jpg","Day5e.jpg","Day5f.jpg","Day5g.jpg"]],

[6,"The time we met a rock star… and again and again",["Day6a.jpg","Day6b.jpg","Day6c.jpg","Day6d.jpg"]],

[7,"First fairy visit",["Day7.jpg"]],

[8,"The time we had a Mexican party",["Day8.jpg"]],

[9,"Little did we know how much time this would consume",["Day9a.jpg","Day9b.jpg"]],

[10,"Our little flower girl",["Day10a.jpg","Day10b.jpg","Day10c.jpg"]],

[11,"That time you became a killer",["Day11.jpg"]],

[12,"That time we got conned into a wedding",["Day12.jpg"]],

[13,"That time you found a new sport",["Day13a.jpg","Day13b.jpg"]],

[14,"The one we weren't expecting",["Day14a.jpg","Day14b.jpg","Day14c.jpg","Day14d.jpg"]],

[15,"Snow Day!",["Day15a.jpg","Day15b.jpg","Day15c.jpg"]],

[16,"That time we went on an actual adult trip",["Day16a.jpg","Day16b.jpg","Day16c.jpg"]],

[17,"Best vacation ever",["Day17.jpg"]],

[18,"That time we were champs… and again and again",["Day18a.jpg","Day18b.jpg","Day18c.jpg"]],

[19,"For the last time ever…",["Day19a.jpg","Day19b.jpg"]],

[20,"That time we danced",["Day20.jpg"]],

[21,"Never mind, this was the best vacation ever",["Day21a.jpg","Day21b.jpg","Day21d.jpg","Day21e.jpg","Day21f.jpg","Day21g.jpg","Day21h.jpg"]],

[22,"That time we went from 4 to 2",["Day22a.jpg","Day22b.jpg","Day22c.jpg","Day22d.jpg"]],

[23,"That time we actually dressed up",["Day23.jpg"]],

[24,"Fun times in New Braunfels",["Day24a.jpg","Day24b.jpg","Day24c.jpg","Day24d.jpg"]],

[25,"The first Christmas… And they all keep getting better every year!",["Day25a.jpg","Day25b.jpg","Day25c.jpg","Day25d.jpg"]]

];

 

const params=new URLSearchParams(location.search);

const preview=params.get('preview')==='1';

const now=new Date();

 

function isOpen(n){

  return preview || now>=new Date(year,11,n);

}

 

const cal=document.getElementById('calendar');

 

days.forEach(d=>{

  const [n,title,photos]=d;

  const open=isOpen(n);

  const b=document.createElement('button');

 

  b.type='button';

  b.className='day'+

    (open?'':' locked')+

    (n===25?' finale':'')+

    (!preview&&now.toDateString()===new Date(year,11,n).toDateString()?' today':'');

 

  b.disabled=!open;

 

  b.innerHTML=`

    <span class="day-num">${n}</span>

    <span class="day-date">December ${n}</span>

    <span class="day-title">${title}</span>

    <span class="day-count">

      ${open ? photos.length+' photo'+(photos.length>1?'s':'') : 'Wrapped for now'}

    </span>`;

 

  if(open) b.addEventListener('click',()=>show(n));

  cal.appendChild(b);

});

 

const status=document.getElementById('status');

 

if(preview)

  status.textContent='Preview mode: all 25 days are open';

else if(now<new Date(year,11,1))

  status.textContent='The first memory opens December 1';

else if(now>new Date(year,11,25))

  status.textContent='All 25 memories are open';

else

  status.textContent=`Day ${Math.min(now.getDate(),25)} is ready to open`;

 

const modal=document.getElementById('modal');

const img=document.getElementById('memory-photo');

const titleEl=document.getElementById('memory-title');

const dayEl=document.getElementById('memory-day');

const counter=document.getElementById('counter');

const dots=document.getElementById('dots');

 

let current;

let idx=0;

 

function show(n){

  current=days[n-1];

  idx=0;

 

  dayEl.textContent=`Day ${n} • December ${n}`;

  titleEl.textContent=current[1];

 

  render();

 

  modal.hidden=false;

  document.body.classList.add('modal-open');

}

 

function render(){

  const p=current[2];

 

  img.src=`images/${p[idx]}`;

  img.alt=`Day ${current[0]} memory, photo ${idx+1} of ${p.length}`;

 

  counter.textContent=

    p.length>1 ? `Photo ${idx+1} of ${p.length}` : '';

 

  document.getElementById('prev').hidden=p.length<2;

  document.getElementById('next').hidden=p.length<2;

 

  dots.innerHTML='';

 

  p.forEach((_,i)=>{

    const d=document.createElement('button');

    d.type='button';

    d.className='dot'+(i===idx?' active':'');

    d.onclick=()=>{

      idx=i;

      render();

    };

    dots.appendChild(d);

  });

}

 

function move(x){

  idx=(idx+x+current[2].length)%current[2].length;

  render();

}

 

document.getElementById('prev').onclick=()=>move(-1);

document.getElementById('next').onclick=()=>move(1);

 

document.querySelectorAll('[data-close]').forEach(x=>{

  x.onclick=()=>{

    modal.hidden=true;

    document.body.classList.remove('modal-open');

  };

});

 

document.addEventListener('keydown',e=>{

  if(modal.hidden) return;

 

  if(e.key==='Escape'){

    modal.hidden=true;

    document.body.classList.remove('modal-open');

  }

 

  if(e.key==='ArrowLeft') move(-1);

  if(e.key==='ArrowRight') move(1);

});

 

let startX=0;

 

img.addEventListener('touchstart',e=>{

  startX=e.changedTouches[0].clientX;

},{passive:true});

 

img.addEventListener('touchend',e=>{

  const dx=e.changedTouches[0].clientX-startX;

 

  if(Math.abs(dx)>50)

    move(dx>0 ? -1 : 1);

 

},{passive:true});
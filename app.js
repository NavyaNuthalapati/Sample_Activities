
let b1=document.querySelector('.bubble1');
let container=document.querySelector('#bubble-container');
container.addEventListener('click',(event)=>{
    if(event.target.classList.contains('bubble1')||
       event.target.classList.contains('bubble2')||
       event.target.classList.contains('bubble3')||
       event.target.classList.contains('bubble4')||
       event.target.classList.contains('bubble5')||
       event.target.classList.contains('bubble6')||
       event.target.classList.contains('bubble7')||
       event.target.classList.contains('bubble8')
    )
       {
         let bubble=event.target;
          setTimeout(() => { bubble.textContent = '💨'; }, 10);
          setTimeout(() => { bubble.textContent = '✨'; }, 35);
           setTimeout(() => { bubble.textContent = ''; }, 45);
           setTimeout(() => { bubble.textContent = '🫧'; }, 5000);
       };
});

let input =document.querySelector('input');

input.addEventListener('click',()=>{
    console.log('clicked')
   let random_no=Math.floor(Math.random()*10)+1;
   if(random_no<3){
      document.querySelector('body').style.backgroundImage='linear-gradient( to top,  rgb(173,216,230),   rgb(255,204,229) ,  rgb(221,160,221)  )';
      document.querySelector('#one').textContent='🍃';
      document.querySelector('#nine').textContent='🍃';
      document.querySelector('#six').textContent='🍃';
      document.querySelector('#three').textContent='🍃';
      document.querySelector('h1').classList.add('Head');
      document.querySelector('h1').textContent='Drift in colors of calm skies and whispered petals...🏵️';
      
   }

   else if(random_no<5){
       document.querySelector('body').style.backgroundImage='linear-gradient( to top,  rgb(214, 199, 179) ,   rgb(238, 182, 225) ,  rgb(240, 210, 200)  )';
       document.querySelector('h1').classList.add('Head1');
      document.querySelector('h1').textContent='Where the light lingers, serenity blooms...🌹';
     
   }

   else if(random_no<7){
        document.querySelector('body').style.backgroundImage='linear-gradient( to top,  rgba(224, 183, 246, 1),  rgba(245, 167, 223, 1), rgba(238, 230, 245, 1) )';
       document.querySelector('#one').textContent='💮';
      document.querySelector('#nine').textContent='💮';
      document.querySelector('#six').textContent='💮';
      document.querySelector('#three').textContent='💮';
      document.querySelector('h1').classList.add('Head2');
     document.querySelector('h1').textContent='In every hue, a little piece of peace...🌼';
     

   }

   else if(random_no<10){
        document.querySelector('body').style.backgroundImage='linear-gradient( to top,  rgba(251, 233, 182, 1),  rgb(99, 187, 192), rgb(118, 190, 170) )';
        document.querySelector('#one').textContent='🫧';
      document.querySelector('#nine').textContent='🫧';
      document.querySelector('#six').textContent='🫧';
      document.querySelector('#three').textContent='🫧';
      document.querySelector('h1').classList.add('Head3');
      document.querySelector('h1').textContent='Soft light, quiet waves, clear mind...🌺';
      

   }
    
});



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



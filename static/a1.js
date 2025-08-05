let time = 120;
const timee = document.querySelector(".timee");
const btn = document.querySelector("#btn");

let decision = "start";

btn.addEventListener("click" , () =>{
  decision = decision==="stop" ? "start" : "stop" ;
  btn.innerText = decision==="stop" ? "start" : "stop";

  if(decision==="start"){

    wait();

  }

});

function sleep(seconds){

  return new Promise((resolve) => setTimeout(resolve , seconds*1000));

}

async function wait() {

    while(time>0 && decision!="stop"){
      time--;
      timee.innerText = time;
      await sleep(1);

    }
}

wait();


document.querySelectorAll('.word-wrapper').forEach(wrapper => {
      const target = wrapper.dataset.target;
      const input = wrapper.querySelector('.word-input');
      input.style.width = Math.max(target.length, 1) + 'ch';

      input.addEventListener('input', () => {
        const val = input.value;
        if (val === target) {
          input.classList.add('correct');
          input.classList.remove('incorrect');
        } else if (val.length > 0 && !target.startsWith(val)) {
          input.classList.add('incorrect');
          input.classList.remove('correct');
        } else {
          input.classList.remove('correct', 'incorrect');
        }
      });

      input.addEventListener('keydown', (e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          input.value = input.value.trim(); // remove trailing space
           
          input.dispatchEvent(new Event('input'));
          // focus next
          const next = wrapper.nextElementSibling;
          
          if (next) {
            next.querySelector('.word-input').focus();
          }

        }
      });
    });

    document.getElementById('check').addEventListener('click', () => {
      const wrappers = Array.from(document.querySelectorAll('.word-wrapper'));
      let correct = 0;
      wrappers.forEach(w => {
        const target = w.dataset.target;
        const input = w.querySelector('.word-input');
        if (input.value === target) correct += 1;
        // mark fully if not already
        if (input.value === target) {
          input.classList.add('correct');
          input.classList.remove('incorrect');
        } else {
          input.classList.add('incorrect');
          input.classList.remove('correct');
        }
      });
      const total = wrappers.length;
      document.getElementById('summary').textContent =
        `Correct words: ${correct} / ${total} (${Math.round((correct/total)*100)}%)`;
    });

    // focus first input initially
    const first = document.querySelector('.word-input');
    if (first) first.focus();



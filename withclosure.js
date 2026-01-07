//with closure 
const counterres = (() => {
    let counter = 0;
    return function(){
        counter += 1;
        return counter;
    }

    })();//iife(immediate invoking  function expression ) or self invoking functions 
    console.log(counterres());
    console.log(counterres());
    console.log(counterres());



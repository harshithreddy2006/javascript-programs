const randomngen = new Promise((resolve,reject) => {
    const randomnum = Math.floor(Math.random()*10);
    if(randomnum > 4){
        resolve("positive num");

    }else{
        reject("negative num");
    }
})
randomngen.then((result) => {
    console.log(result);

}).catch((result) => {
    console.log(result);
})
console.log(Math.floor(Math.random() * 10));
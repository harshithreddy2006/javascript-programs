//asynawait
const movierating = () =>{
return new Promise((resolve,reject) =>{
    let rating = 5;
    if(rating > 4.5){
        resolve("good movie");
    }else{
        reject("not  good movie");
    }

});
}
const result = async() =>{
    try{
        const data = await movierating();
        console.log(data);
    }
    catch(error){
        console.log(error);

    }
}
result();
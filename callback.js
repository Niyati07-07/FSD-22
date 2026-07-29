function register(cb){
    setTimeout(()=>{
        console.log("register here")
        cb();
    },10000)
    
}
function login(cb){
    setTimeout(()=>{
        console.log("login here")
cb();
    },5000)
}
function getData(cb){
    setTimeout(()=>{
        console.log("fetch data")
        cb();
    },4000)
}
function displayData(){
        setTimeout(()=>{
            console.log("display data")
        },6000)
}


// CALL BACK HELL PROBLEM
register(
    ()=>{
        login(
            ()=>{
                getData(
                    ()=>{
                        displayData();
                    }
                )
            }
        );
    }
);

console.log("Call Another application");

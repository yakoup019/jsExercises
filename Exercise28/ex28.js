
function employeeData (){
    return new Promise((resolve, reject)=> {
        setTimeout(()=>{
            let success = false;
            if(success){
                resolve({name: "xaaji jaamac xaaji xuseen"})
            }else{
                reject("falied to fetch employee data")
            }
        }, 2000)
    })
}


async function fetchEmployeeData(){

    try{
        let user = await employeeData();
        console.log(user)
    } catch(errr){
        //erro
        console.log("error: cant fetch employee data")
    }

    
    
};

fetchEmployeeData();

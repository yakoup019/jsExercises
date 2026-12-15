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

employeeData()
.then((data) => console.log("Emploee data: ",data))
.catch((error)=> console.log("Error:", error))
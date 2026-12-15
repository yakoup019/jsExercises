//async
function userData(callback){
    setTimeout(()=>{
        const user = {name: "yusuf", id: "asd"}
        callback(user)
    }, 2000)
}

console.log("feching user data")

userData(function(user){
    console.log(user)
})

console.log("this massege didnt get blocked")



//synchronous


console.log("synchronous ---------------- ")
function employeData(){
    prompt("click it to get employee data");
    return{name: "cali", age: "14"}
}

console.log("Starting to fetch user data")

let employee = employeData ()

console.log("Employee data",employee )

console.log("this massege was blocked until the employee data got fetched")


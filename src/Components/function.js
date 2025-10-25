
export function apiCallingForAddDetails(name,job){
let url="https://reqres.in/api/users";
var data={
    "name": name,
    "job": job
}
let promise=fetch(url,{method:"POST",body:JSON.stringify(data), headers: {
    'Content-Type': 'application/json',
  "x-api-key": "reqres-free-v1"
  }})
promise.then((result)=>{
    var p=result.json();p.then((data)=>{console.log(data) }
)
}
)
alert("Job Added SuccessFully")
}


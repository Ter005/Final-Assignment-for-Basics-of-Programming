// Question #8: Fetching User List from Server

// เริ่มเขียนโค้ดตรงนี้
const getUser = ()=>{
    return fetch("https://jsonplaceholder.typicode.com/users")
}
console.log(getUser())

const handleRespond = (response)=>{
    return response.json()
}
console.log(handleRespond)

const userName = (user)=>{
    return user.name
    }

const newUser = (users)=>{
    return console.log(users.map(userName))
}
getUser()
.then(handleRespond)
.then(newUser)

//Done

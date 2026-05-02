
const userNameTextfield = document.getElementById('username')
const addUserBtn =  document.getElementById('addUser')
const recorddata = document.getElementById('records')

//data store
let userArray = []
let edit_id = null


//step 1
addUserBtn.onclick = () => {
    const name = userNameTextfield.value
    // alert(name)
    userArray.push({"uname":name})
    saveData(userArray) //call
    displayData() // update UI
}
// console.log(userArray)


//step 2
function saveData(userArray) {
    // console.log(userArray)
const strdata = JSON.stringify(userArray)
// console.log(strdata)
localStorage.setItem('username',strdata)
displayData()

}


//step 3
const dataget = localStorage.getItem('username')
//console.log(dataget)

if (dataget != null) {
    userArray = JSON.parse(dataget)     //string to object
}
console.log(userArray)






function displayData() {
    let data = ''
    userArray.forEach((item,index) => {
        // console.log(item)
        data += `
        <tr>
            <td>${index+1}</td>
            <td>${item.uname}</td>
            <td>
                <a href="#" onclick="editinfo(${index})">Edit</a>
                <a href="#" onclick="deleteinfo(${index})">Delete</a>
            </td>
        </tr>
        `
    })
    console.log(data)
    recorddata.innerHTML = data
}


displayData()


function deleteinfo(id) {
    // alert(id)
    userArray.splice(id,1)
    saveData(userArray)
}

function editinfo(id) {
    // alert(id)
    edit_id = id
    userNameTextfield.value = userArray[id].uname
}

// ARRAYS
let users = [];
let dataList = [];

// PAGE SWITCH
function showSignup(){
    document.getElementById("loginPage").style.display="none";
    document.getElementById("signupPage").style.display="flex";
}

function showLogin(){
    document.getElementById("signupPage").style.display="none";
    document.getElementById("loginPage").style.display="flex";
}

// REGISTER
function register(){
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if(name==="" || email==="" || password===""){
        alert("All fields required!");
        return;
    }

    users.push({name:name, email:email, password:password});
    alert("Account Created!");
    showLogin();
}

// LOGIN
function login(){
    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let found = false;

    for(let i=0; i<users.length; i++){
        if(users[i].email === email && users[i].password === password){
            found = true;
            break;
        }
    }

    if(found){
        document.getElementById("loginPage").style.display="none";
        document.getElementById("dashboard").style.display="block";
    }else{
        alert("Invalid Login!");
    }
}

// ADD DATA
function addData(){
    let input = document.getElementById("dataInput").value;

    if(input===""){
        alert("Enter Data!");
        return;
    }

    dataList.push(input);
    document.getElementById("dataInput").value="";
    displayData();
}

// DISPLAY
function displayData(){
    let table = document.getElementById("tableBody");
    table.innerHTML="";

    for(let i=0; i<dataList.length; i++){
        table.innerHTML += `
            <tr>
                <td>${i+1}</td>
                <td>${dataList[i]}</td>
                <td>
                    <button class="action-btn" onclick="editData(${i})">Edit</button>
                    <button class="action-btn" onclick="deleteData(${i})">Delete</button>
                </td>
            </tr>
        `;
    }
}

// DELETE
function deleteData(index){
    dataList.splice(index,1);
    displayData();
}

// EDIT
function editData(index){
    let newValue = prompt("Edit Data:", dataList[index]);

    if(newValue !== null && newValue !== ""){
        dataList[index] = newValue;
        displayData();
    }
}

// LOGOUT
function logout(){
    document.getElementById("dashboard").style.display="none";
    document.getElementById("loginPage").style.display="flex";
}

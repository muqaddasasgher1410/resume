const Enterinput = document.getElementById("Enterinput");
const li_container = document.getElementById("li-container");

function AddTask() {
    if(Enterinput.value ===''){
        alert("Write Something!");
    }else{
    let li = document.createElement("li")
    li.innerHTML = Enterinput.value;
    li_container.appendChild(li);
    li.classList.add("items");
    
    Enterinput.value = "";
    

    const taskItem = document.createElement("span");
    taskItem.innerText = Enterinput.value;
    taskItem.classList.add("taskitem");
    
    
    // create Editbtn
    const Editbtn = document.createElement("button");
    Editbtn.innerText = "Edit";
    li_container.appendChild(Editbtn);
    // To add Edit class
    Editbtn.classList.add("editBtn");
    

    // create del Btn
    const Delbtn = document.createElement("button");
    Delbtn.innerText = "Delete";
    li_container.appendChild(Delbtn);
    

    // To del class
    Delbtn.classList.add("DelBtn");

    // To remove btn
    Delbtn.onclick = function () {
        li.remove();
        Editbtn.remove();
        Delbtn.remove();
    }
    li.appendChild(taskItem);
    li.appendChild(editBtn);
    li.appendChild(Delbtn);
    li-container.appendChild(li)

}
}
// To clearall 
function clearAll() {
    li_container.innerHTML = '';
}






let addBtn = document.getElementById("addBtn");
let list = document.getElementById("taskList");
;


addbtn.addEventListener("click",()=>{
    let tache = document.getElementById("input");
    let color= document.getElementById("colorSelect").value;
    if(tache.value.trim() !== ""){
        if(color === "red"){
            let li = document.createElement("li");
            li.textContent = tache.value;
            li.style.backgroundColor = "red";
            list.appendChild(li);
        }
        else if(color === "blue"){
            let li = document.createElement("li");
            li.textContent = tache.value;
            li.style.backgroundColor = "blue";
            list.appendChild(li);
        }
        else if(color === "green"){
            let li = document.createElement("li");
            li.textContent = tache.value;
            li.style.backgroundColor = "green";
            list.appendChild(li);
        }
    }



})
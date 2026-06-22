let btn=document.querySelector("#ipbtn");
let task=document.querySelector("#ip");
let todo_grid=document.querySelector(".grid");
let tt_num=document.querySelector(".tt h4");
let pt_num=document.querySelector(".pt h4");
let ct_num=document.querySelector(".ct h4");
let p_bar=document.querySelector(".p-bar");
let t_array=[];
let pending_c=0;
let completed_tasks=0;

btn.addEventListener("click",()=>{
    let text=task.value.trim();
    if(text==="") return;
    let t_obj={
        key:text,
        completed:false
    };
    t_array.push(t_obj);
    createTaskCard(t_obj);
    pending_c++;
    pt_num.textContent=pending_c;
    ct_num.textContent=completed_tasks;
    task.value="";
});

function createTaskCard(t_obj) {
    let card=document.createElement("div");
    card.classList.add("task-card");
    let title=document.createElement("h4");
    title.innerText=t_obj.key;
    let btn_container=document.createElement("div");
    btn_container.classList.add("op-btn");
    let editBtn=document.createElement("button");
    editBtn.innerText="Edit";
    let delBtn=document.createElement("button");
    delBtn.innerText="Delete";
    delBtn.addEventListener("click",()=>{
        card.remove();   
        completed_tasks++;
        ct_num.textContent=completed_tasks;
        pending_c--;
        pt_num.textContent = pending_c;
    });

    editBtn.addEventListener("click",()=>{
        let newText=prompt("Edit task: ",t_obj.key);
        if(newText!==null && newText.trim()!==""){
            title.innerText=newText;
            t_obj.key=newText;
        }
    });
    btn_container.append(editBtn,delBtn);
    card.append(title,btn_container);
    todo_grid.appendChild(card);
}


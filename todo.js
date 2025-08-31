
// let stre=[];
// display();

let stre = JSON.parse(localStorage.getItem("todoList")) || [];
display();


function todoContainer(){
let element = document.querySelector("#inpt");
let todoItem= element.value;
let dateElement = document.querySelector("#todoDate");
let toDate= dateElement.value;

stre.push({item:todoItem, dueDate:toDate});

localStorage.setItem("todoList", JSON.stringify(stre)); //additional ai

dateElement.value='';
element.value='';
display();
}

function display(){
    let dis = document.querySelector('#display_todo');
    let newHtml= ''

    for (let i = 0; i < stre.length;i++){
        let item=stre[i].item;
        let duedate = stre[i].dueDate; 
        newHtml +=`
        
            <span>${item}</span>
            <span>${duedate}</span>
            
            <button id="todo_delete" onclick="deleteTodo(${i})">Delete</button>

                
        
        `;
    }
    dis.innerHTML=newHtml;
}

function deleteTodo(index) {
    stre.splice(index, 1);
    localStorage.setItem("todoList", JSON.stringify(stre));
    display();
}

// <button id="todo_delete" onclick="stre.splice(${i},1);display();">Delete</button>
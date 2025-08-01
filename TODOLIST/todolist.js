const ekle = document.querySelector("#todoekleform");
const input = document.querySelector("#addtodoinput");
const todoscontainer = document.querySelector(".todoscontainer");
const todolistall = document.querySelector(".todolistall");
const searchTodo = document.querySelector(".searchtodo");

let todos = [];
runevents();

function runevents() {
    ekle.addEventListener("submit", addtodo);
    todolistall.addEventListener("click", Remove)
    document.addEventListener("DOMContentLoaded", loaded)
    searchTodo.addEventListener("keyup", filter)

}

function filter(e){
    const allTodo = document.querySelectorAll(".todo");
    allTodo.forEach(todo => todo.remove());
    const filterTodosArray = [];
    const filterValue = e.target.value.trim().toLowerCase();
    todos.forEach(function(todo){
        const todolower = todo.toLowerCase();
        if(todolower.includes(filterValue)){
            filterTodosArray.push(todo);
        }
    });
    filterTodosArray.forEach(addstodos => addTodoToUI(addstodos));
}

function Remove(e) {
    const clickedElement = e.target;
    if (clickedElement.className == "remove") {
        const thetodo = clickedElement.parentElement.parentElement
        let index = todos.indexOf(thetodo.querySelector(".todotext").textContent)
        todos.splice(index, 1);
        localStorage.setItem("todos", JSON.stringify(todos));
        thetodo.remove()
    } else if (clickedElement.className == "silbuton") {
        if (confirm("tüm todoları silmek istediğine emin misin?")) {
            todos = [];
            localStorage.setItem("todos", JSON.stringify(todos));
        }

    }
}

function loaded() {
    checktodo();
    todos.forEach(function (todo) {
        addTodoToUI(todo);
    });
}

function addtodo(e) {
    const inputtext = input.value.trim();

    if (inputtext == null || inputtext == "") {
        alert("input boş olamaz");
    }
    else {
        addTodoToUI(inputtext);
        addtodotostorage(inputtext);
    }
    e.preventDefault();
}

function addTodoToUI(newtodo) {

    const div = document.createElement("div");
    div.className = "todo";

    const div2 = document.createElement("div");
    div2.className = "todotext";
    div2.textContent = newtodo;

    const a = document.createElement("a");
    a.href = "";

    const div3 = document.createElement("div");
    div3.className = "remove";
    div3.textContent = "❌";

    a.appendChild(div3);
    div.appendChild(div2);
    div.appendChild(a);
    todoscontainer.appendChild(div);

    input.value = "";
}

function addtodotostorage(newtodo) {
    checktodo();
    todos.push(newtodo);
    localStorage.setItem("todos", JSON.stringify(todos));
}

function checktodo() {
    if (localStorage.getItem("todos") === null) {
        todos = [];
    } else {
        todos = JSON.parse(localStorage.getItem("todos"));

    }
}

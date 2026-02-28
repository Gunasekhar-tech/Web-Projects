let todoItemsContainer = document.getElementById("todoItemsContainer");
let buttonElement = document.getElementById("AddTodoButton");
let saveTodoButton = document.getElementById("SavetodoButton");

function getTodoListFromLocalStorage() {
    let stringifyedTodoList = localStorage.getItem("TodoList");
    let parsedList = JSON.parse(stringifyedTodoList);
    if (parsedList === null) {
        return []
    } else {
        return parsedList;
    }
}


let todoList = getTodoListFromLocalStorage();

let todoCount = todoList.length;

function onTodoStatusChange(checkboxId, labelId, todoId) {
    let checkboxElement = document.getElementById(checkboxId);
    let labelElement = document.getElementById(labelId);
    labelElement.classList.toggle("checked");
    let todoIdIndex = todoList.findIndex(function(eachTodo) {
        let eachtodoId = "todo" + eachTodo.uniqueNo;
        if (eachtodoId === todoId) {
            return true;
        } else {
            return false;
        }
    })
    let todoObject = todoList[todoIdIndex];
    if (todoObject.isChecked === true) {
        todoObject.isChecked = false;
    } else {
        todoObject.isChecked = true;
    }
}

function onDelete(todoId) {
    let Todo = document.getElementById(todoId);

    todoItemsContainer.removeChild(Todo);

    console.log(todoId);
    let deleteElementIndex = todoList.findIndex(function(item) {
        let eachTodoId = "todo" + item.uniqueNo;
        if (eachTodoId === todoId) {
            return true;
        } else {
            return false;
        }
    });
    todoList.splice(deleteElementIndex, 1);
    console.log(todoList);


}

function createAndAppendTodo(todo) {
    let checkboxId = "checkbox" + todo.uniqueNo;
    let labelId = "label" + todo.uniqueNo;
    let todoId = "todo" + todo.uniqueNo;

    let todoElement = document.createElement("li");
    todoElement.id = todoId;
    todoElement.classList.add("todo-item-container", "d-flex", "flex-row");
    todoItemsContainer.appendChild(todoElement);

    let inputElement = document.createElement("input");
    inputElement.type = "checkbox";
    inputElement.id = checkboxId;
    inputElement.checked = todo.isChecked;
    inputElement.onclick = function() {
        onTodoStatusChange(checkboxId, labelId, todoId);
    };
    inputElement.classList.add("checkbox-input");

    todoElement.appendChild(inputElement);

    let labelContainer = document.createElement("div");
    labelContainer.classList.add("label-container", "d-flex", "flex-row");
    todoElement.appendChild(labelContainer);

    let labelElement = document.createElement("label");
    labelElement.setAttribute("for", checkboxId);
    labelElement.classList.add("checkbox-label");
    labelElement.id = labelId;
    labelElement.textContent = todo.text;
    if (todo.isChecked === true) {
        labelElement.classList.add("checked");
    }
    labelContainer.appendChild(labelElement);

    let deleteIconContainer = document.createElement("div");
    deleteIconContainer.classList.add("delete-icon-container");
    labelContainer.appendChild(deleteIconContainer);

    let deleteIcon = document.createElement("i");
    deleteIcon.classList.add("far", "fa-trash-alt", "delete-icon");
    deleteIcon.onclick = function() {
        onDelete(todoId);
    };
    deleteIconContainer.appendChild(deleteIcon);
}

function AddTodo() {
    let userInputElement = document.getElementById("todoUserInput");
    let valueEle = userInputElement.value;
    if (valueEle === "") {
        alert("Enter valid Input");
        return;
    }
    todoCount = todoCount + 1;
    let newTodo = {
        text: valueEle,
        uniqueNo: todoCount,
        isChecked: false
    };
    createAndAppendTodo(newTodo);
    todoList.push(newTodo);
    userInputElement.value = "";
}
buttonElement.onclick = function() {
    AddTodo();
};

for (let todo of todoList) {
    createAndAppendTodo(todo);
}
saveTodoButton.onclick = function() {
    localStorage.setItem("TodoList", JSON.stringify(todoList));
}
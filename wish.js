let todoInput=document.querySelector(".input");
let addTodoButton=document.querySelector(".button");
let showtodos=document.querySelector(".todo-container");
let todo;
let todolist=[];
let localData=localStorage.getItem("todo");

//creating function to get unique id
function uuid(){
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,function(param){
        let number=Math.random() * 16|0;
        let randomnum=param=='x' ? number :(number & 0x3 | 0x3);
        return randomnum.toString(16);
    });
}

addTodoButton.addEventListener("click",(e) =>{
    e.preventDefault();
    console.log("clicked");
    todo=todoInput.value;
    if(todo.length>0){
        todolist.push({id:uuid(),todo,isCompleted:false})
    }
    rendertodo(todolist);
    localStorage.setItem("todo",todolist);
    todoInput.value="";
    

})
showtodos.addEventListener("click",(e)=>{
    let key=e.target.dataset.key;
    let detTodokey=e.target.dataset.todokey;
    todolist=todolist.map(todo=>todo.id === key?{...todo,isCompleted:todo,isCompleted}:todo);
     todolist=todolist.filter(todo=>todo.id!=detTodokey);
     localStorage.setItem("todo",JSON.stringify(todolist));
    rendertodo(todolist);
 
    console.log(todolist);
}) 
function rendertodo(todolist)
{
    showtodos.innerHTML=todolist.map(({id,todo,isCompleted})=>`<div><input  class="t-checkbox t-pointer" id= "item- ${id}"type="checkbox" data-key=${id} ${isCompleted?"checked":""}><label for="item-${id}"class="todo todo-text t-pointer${isCompleted?"checked-todo" :""}"data-key=${id}> ${todo}</label><button class="absolute right-0 button cursor"><span data-todokey=${id} class= "del-btn material-icons-outlined">delete</span></button></div> `)

}
rendertodo(todolist);

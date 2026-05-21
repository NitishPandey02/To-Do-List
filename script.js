let inp = document.querySelector("input");
let btn = document.querySelector("button");
let ul = document.querySelector("ul");

btn.addEventListener("click", function(){
    let item = document.createElement("li");
    item.innerText = inp.value;

    let delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.classList.add("but");

    item.appendChild(delBtn);
    ul.appendChild(item);
    inp.value = "";  //Task add hone ke bad input khali ho jaye
});

ul.addEventListener("click" ,function(event){
    if(event.target.nodeName == "BUTTON") { // Event Delegation  Property are using i.e using parent node
        let listItem = event.target.parentElement;
        listItem.remove();
        console.log("deleted");
    }
});

function add(){
   let lista = document.querySelector("#lista1");
   let item = document.createElement("p");
   item.innerText = "ola mundo";
   lista.appendChild(item);
}
function addItem(){
   let lista2 = document.querySelector("#lista2");
   let additem = document.createElement("li");
   additem.innerText = "novo item";
   lista2.appendChild(additem);
}
let contador = 1
function exercicio3(){
   let lista3 = document.querySelector("#lista3");
   let cont = document.createElement("li");
   cont.innerText = "Item " + contador;
   lista3.appendChild(cont);
   contador++
}
function exercicio4(){
   let texto = document.querySelector("#texto");
   let item4 = document.createElement("li");
   item4.innerText = texto.value;
   let lista4 = document.querySelector("#lista4")
   lista4.appendChild(item4)
}
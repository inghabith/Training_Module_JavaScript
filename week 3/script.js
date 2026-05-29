
const input = document.querySelector("#input");
const button = document.getElementById("button");
const form = document.getElementById("form");
const lista = document.getElementById("list");

let listArray = [];

console.log(input, button, lista)

//Verificar si hay datos existentes en local storage 
const savedNotes = localStorage.getItem("notas");
if (savedNotes){
  listArray = JSON.parse(savedNotes);
}

//Primero renderiza lo que se encuentra en local storage
listArray.forEach((nota) => {
createNoteElement(nota);
})
console.log(`${listArray.length} notes loaded`);

//---------------------------------------------------------

//Funcion que me crea la nota en el dom, me renderiza la nota y el boton con su logica asociada
function createNoteElement(textNote){

  //Crear Nota y renderizar en DOM
  const nota = document.createElement("li");
  const descriptionNote = textNote;
  nota.textContent = descriptionNote; //----> Respuesta del usuario en el input
  lista.appendChild(nota);
  console.log(`The item ${descriptionNote} was saved succesfully`)

  //Crear boton de elminar, lo asigna a la nota y renderiza en DOM
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  nota.appendChild(deleteBtn)

  //Logica de borrar nota
  deleteBtn.addEventListener("click", (e) =>{
  lista.removeChild(nota)
  console.log(`The item ${descriptionNote} was eliminated succesfully`)

  for(let i = 0 ; i < listArray.length ; i++){
    if (listArray[i] === descriptionNote ){
      listArray.splice(i,1)
      localStorage.setItem("notas", JSON.stringify(listArray));
      console.log(listArray)
      break;
    }
  }
})


}//--------------------------------------------------------------Termina funcion-------

//Agregar nuevas notas desde el form

//Crea un evento para el submit del form y Valida si el input es valido  
form.addEventListener("submit", (event) =>{
  event.preventDefault();
  if(input.value === "" || !input.value){
    alert("This field must be filled")
    return;
  }

  const valueNote = input.value

  createNoteElement(valueNote)

  //Agrega la nueva nota al arreglo y a local storage
  listArray.push(valueNote);
  localStorage.setItem("notas", JSON.stringify(listArray));
  console.log(listArray)

  //Limpia y enfoca en el input
  input.value = ""
  input.focus()
})



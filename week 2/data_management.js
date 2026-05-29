
//TASK 1 aqui se declara 
const products = [
    {
        id : "1",
        name : "carrot",
        price : 2000
    },
    {
        id : "",
        name : "papa",
        price : 2500
    },
    {
        id : "3",
        name : "rice",
        price : 1000
    }
];



//TASK 2 
console.log("-------------TASK 1-2--------------------")

//2.1 Crea un Set con una lista de números que incluya valores repetidos.
const numbers = new Set ([1,2,3,3,4])
//2.2 Imprime en consola el contenido del Set para mostrar cómo elimina los duplicados automáticamente.
    console.log(numbers)
//2.3 Agrega un nuevo número al Set utilizando el método .add().
numbers.add(5)
    console.log(numbers)
//2.4 Verifica si un número específico existe dentro del Set con .has().
console.log(numbers.has(4))
//2.5 Elimina un número del Set con .delete().
numbers.delete(4) 
console.log(numbers)
//2.6 Recorre el Set utilizando un for…of para mostrar cada valor.
for (const i of numbers){
    console.log(i)
}



//TASK 3 
console.log("-------------TASK3--------------------")

//3.1 Crea un Map que relacione la categoría del producto (clave) con el nombre del producto (valor).
const products2 = new Map()
products2.set("vegetable", "carrot");
products2.set("fruit", "watermelon"  );
products2.set("fruit2", "coconut"  );
console.log(products2)
console.log(products2.get("fruit"))




//TASK 4 - 5
console.log("-------------TASK 4-5--------------------")

//4.1 Recorre e imprime los datos en la consola y valida datos de entrada: 
   // Usa for…in para listar propiedades y valores del objeto.
for (const i in products){
    if(!products[i].id || !products[i].name || !products[i].price ){
            console.log(`Error invalid product, missing information in psoition ${i}`)
    }else { 
        for(const x in products[i]){
            console.log(x, products[i][x])
        } 
    }  
}
    //Usa for…of para recorrer el Set.
for (const i of numbers){
    if (isNaN(i)){
        console.log("Error, please enter a valid number")
    }else{
        console.log(i)
    }
    
}

    //Usa forEach() para recorrer el Map y mostrar claves y valores de forma descriptiva.
products2.forEach((valor, clave) => { 
    if(!clave || !valor){
        console.log("Error, invalid data")
    } else {
        console.log(`Category: ${clave} - Product: ${valor}`)
    }
});







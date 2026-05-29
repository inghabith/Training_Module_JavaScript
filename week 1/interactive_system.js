
let pseudo = prompt("Hello, please enter your name"); // Define a variable with a prompt function to storage the user request
let age = Number(prompt("Enter your age")); // Define a number variable with a prompt function to storage the user request

if (isNaN(age)) // A conditional that evalute the data type
    {console.error("Error, please enter a valid number value");} //Error message

else 
    {if(age < 18) // A conditional that evalute the user age data
        {alert("Hello "+pseudo+" you are under age. Keep learning and enjoiying code");} //message displayed if the condition is true

    else  
        {alert("Hello "+pseudo+" prepare yourself for big opportunities in the world of programming!");}// message displayed if the previous condition is not satisfied
}



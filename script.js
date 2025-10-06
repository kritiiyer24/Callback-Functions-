function greet(name,callback){ 
    document.getElementById("a1").innerHTML=`Hello ${name}`
    callback(); 
}

function sayBye(){ 
    document.getElementById("a2").innerHTML=`Good Bye`; 
}

greet("Kriti",sayBye); 
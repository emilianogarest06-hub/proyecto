
    let edad= 20;
    console.log("La edad es:" + edad);
    //array
    let edades = ["manzana", "melon", "uva"];
    console.log(edades[0]);


    for(let i=0;i<edades.length;i++){
        console.log(edades[i]);
    }


    function saludar(){
        console.log("segundo dia");
    }
    saludar();
    let usuario = {
        nombre : "maria",
        edad:20,
        ciudad: "cdmx"
    };
    console.log(usuario.ciudad);
const frutas = ["Banana", "Durazno", "Sandia"];

const mostrarLista = (lista) => {
    if (lista.length == 0){
        console.log("esta lista esta Vacia")
    } 

    for (let i = 0; i < lista.length; i++) {
        const elemento = lista [i];
        console.log(`La fruta ${elemento} corresponde a la posicion ${i}`)
    }

    console.log(`El tamaño de la lista es de ${lista.length}`)
}

// casos de prueba

// caso 1 lista bacia
mostrarLista([]);

// caso 2 lista con elementos
mostrarLista(frutas);




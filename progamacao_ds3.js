meuEstoque = ["abacaxi", "banana", "caqui"]

function guardarItem(nomeDoItem) {
    meuEstoque.push(nomeDoItem);
    console.log(meuEstoque.length);
    console.log(meuEstoque);


}

guardarItem("damasco");

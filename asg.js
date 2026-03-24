async function getDados () {
    try{
    const resposta = await fetch ("http://viacep.com.br/ws/85990000/json/")
    const dados = await resposta.json();
    console.log(dados);
    document.getElementById('resposta').innerHTML = 'O melhor CEEP do Brasil se encontra em ' + dados.localidade;
}catch (error){
    console.log ('Erro: ' + error);
}

}

getDados ();
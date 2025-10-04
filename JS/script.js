function gerarFraseMotivacional () {
    const frases = [
        '"Não tenho certeza de nada, mas a visão das estrelas me faz sonhar." (Vincent Van Gogh)',
        '"Todos esses que aí estão atravancando meu caminho, eles passarão... Eu passarinho!" (Mário Quintana)',
        '"Ninguém é igual a ninguém. Todo o ser humano é um estranho ímpar." (Carlos Drummond de Andrade)',
        '"Eu sou mais forte do que eu." (Clarice Lispector)',
        '"Aprendi com as primaveras a deixar-me cortar e a voltar sempre inteira." (Cecília Meireles)',
        '"Não se acha a paz evitando a vida." (Virginia Woolf)',
    ]

    const numeroAleatorio = Math.floor(Math.random() * 6)
    const frase = frases[numeroAleatorio]

    document.getElementById ('frase').innerHTML = frase
}
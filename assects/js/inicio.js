var botao_menos = document.querySelector('.botao-menos')
var botao_mais = document.querySelector('.botao-mais')
var informacao = document.querySelector('.informacao')

botao_menos.addEventListener('click', function() {
    informacao.style.display = 'none';
    botao_mais.style.display = 'block';
    botao_menos.style.display = 'none';
})

botao_mais.addEventListener('click', function() {
    informacao.style.display = 'block';
    botao_mais.style.display = 'none';
    botao_menos.style.display = 'block';
})





const btn = document.querySelector('input#btn');
btn.addEventListener('click', verificar);

function verificar() {
    let data = new Date();
    let ano = data.getFullYear();
    let anoNasc = document.querySelector('input#ano').value;
    let idade = ano - Number(anoNasc);

    if (anoNasc.length == 0) {
        alert('Erro: campo vazio!');
    } else if (Number(anoNasc) > ano) {
        alert('Erro: ano inválido!');
    } else {
        let fem = document.querySelector('input#fem');
        let mas = document.querySelector('input#mas');
        let res = document.querySelector('div#res');
        let sexo = '';
        let img = document.createElement('img');

        if (fem.checked) {
            // res.innerHTML = `Você é do sexo feminino e tem ${idade} anos.`
            sexo = 'feminino';
            if (idade >= 0 && idade < 12) {
                //criança
                img.src = './img/foto-crianca-f.png';
            } else if (idade < 18) {
                //adolescente
                img.src = './img/foto-adoslescente-f.png';
            } else if (idade < 65) {
                //adulto
                img.src = './img/foto-adulto-f.png';
            } else {
                //idoso
                img.src = './img/foto-idoso-f.png';
            }
        } else {
            // res.innerHTML = `Você é do sexo masculino e tem ${idade} anos.`
            sexo = 'masculino';
            if (idade >= 0 && idade < 12) {
                //criança
                img.src = './img/foto-crianca-m.png';
            } else if (idade < 18) {
                //adolescente
                img.src = './img/foto-adoslescente-m.png';
            } else if (idade < 65) {
                //adulto
                img.src = './img/foto-adulto-m.png';
            } else {
                //idoso
                img.src = './img/foto-idoso-m.png';
            }
        }
        res.innerHTML = `Você é do sexo ${sexo} e tem ${idade} anos.`;       
        res.appendChild(img);
    }
}
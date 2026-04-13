const axios = require('axios')

let TOKEN = "";
let exercicios = {};

async function buscarExercicios() {
    const authResponse = await axios({
      method: 'post',
      url: 'https://servidor-exercicios-js-eficaz.vercel.app/token',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      data: { username: "miqueiasamf" }
    });

    TOKEN = authResponse.data.accessToken;

    const exercicioResponse = await axios({
      method: 'get',
      url: 'https://servidor-exercicios-js-eficaz.vercel.app/exercicio',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${TOKEN}`
      }
    });

    exercicios = exercicioResponse.data;

}

async function soma(a, b) {
  return a + b;
}

async function tamanho_string(string){
  return string.length;
}

async function email(email){
  const posicaoArroba = email.indexOf('@');
  const usuario = email.slice(0, posicaoArroba);
  return usuario;
}

async function jacaWars(v, theta) {
  const g = 9.8;
  const alvo = 100;
  const raioEspalhamento = 2;
  
  const thetaRad = (theta * Math.PI) / 180;
  const distancia = (v * v * Math.sin(2 * thetaRad)) / g;
  const diferenca = Math.abs(distancia - alvo);

  if (distancia < alvo - raioEspalhamento) {
    return -1;
  } else if (distancia > alvo + raioEspalhamento) {
    return 1;
  } else {
    return 0;
  }
}

async function anoBissexto(ano) {
  return (ano % 400 === 0) || (ano % 4 === 0 && ano % 100 !== 0);
}

async function volumeDaPizza(z, a) {
  const volume = Math.PI * (z * z) * a;
  return Math.round(volume);
}

async function mru(s0, v, t) {
  // Posição: s = s0 + v*t
  return s0 + v * t;
}

async function inverteString(string) {
  return string.split('').reverse().join('');
}

async function somaValores(objeto) {
  return Object.keys(objeto).reduce((soma, chave) => soma + objeto[chave], 0);
}

async function nEsimoPrimo(n) {
  let count = 0;
  let numero = 2;
  
  while (count < n) {
    let isPrimo = true;
    for (let i = 2; i <= Math.sqrt(numero); i++) {
      if (numero % i === 0) {
        isPrimo = false;
        break;
      }
    }
    if (isPrimo) {
      count++;
      if (count === n) return numero;
    }
    numero++;
  }
}

async function maiorPrefixoComum(strings) {
  if (strings.length === 0) return '';
  
  let maiorPrefixo = '';
  
  // Para cada string, gera todos os seus prefixos
  for (let i = 0; i < strings.length; i++) {
    for (let len = 1; len <= strings[i].length; len++) {
      const prefixo = strings[i].substring(0, len);
      
      // Conta em quantas strings esse prefixo aparece
      let count = 0;
      for (let j = 0; j < strings.length; j++) {
        if (strings[j].startsWith(prefixo)) {
          count++;
        }
      }
      
      // Se pelo menos 2 strings começam com esse prefixo e é maior que o atual
      if (count >= 2 && prefixo.length > maiorPrefixo.length) {
        maiorPrefixo = prefixo;
      }
    }
  }
  
  return maiorPrefixo;
}

async function somaSegundoMaiorEMenor(numeros) {
  const sorted = numeros.sort((a, b) => a - b);
  const segundoMenor = sorted[1];
  const segundoMaior = sorted[sorted.length - 2];
  return segundoMenor + segundoMaior;
}

async function contaPalindromes(palavras) {
  return palavras.reduce((count, palavra) => {
    const invertida = palavra.split('').reverse().join('');
    return count + (palavra === invertida ? 1 : 0);
  }, 0);
}

async function somaDeStringsDeInts(strings) {
  return strings.map(str => parseInt(str)).reduce((soma, num) => soma + num, 0);
}

async function somaComRequisicoes(endpoints) {
  const respostas = await Promise.all(
    endpoints.map(endpoint => {
      const url = endpoint.startsWith('http') ? endpoint : `http://servidor-exercicios-js-eficaz.vercel.app${endpoint}`;
      return axios.get(url, {
        headers: {
          'Authorization': `Bearer ${TOKEN}`
        }
      });
    })
  );
  return respostas.reduce((soma, resposta) => soma + resposta.data, 0);
}

async function cacaAoTesouro(inicio) {
  let url = inicio;
  let resposta = await axios.get(url, {
    headers: {
      'Authorization': `Bearer ${TOKEN}`
    }
  });
  
  while (typeof resposta.data === 'string' && resposta.data.includes('http')) {
    url = resposta.data;
    resposta = await axios.get(url, {
      headers: {
        'Authorization': `Bearer ${TOKEN}`
      }
    });
  }

  return typeof resposta.data === 'number' ? resposta.data : (resposta.data.tesouro || resposta.data);
}

async function executarExercicios() {
  let funcoes = {
    'soma': await soma(exercicios['soma'].entrada.a, exercicios['soma'].entrada.b),
    'tamanho-string': await tamanho_string(exercicios['tamanho-string'].entrada.string),
    'nome-do-usuario': await email(exercicios['nome-do-usuario'].entrada.email),
    'jaca-wars': await jacaWars(exercicios['jaca-wars'].entrada.v, exercicios['jaca-wars'].entrada.theta),
    'ano-bissexto': await anoBissexto(exercicios['ano-bissexto'].entrada.ano),
    'volume-da-pizza': await volumeDaPizza(exercicios['volume-da-pizza'].entrada.z, exercicios['volume-da-pizza'].entrada.a),
    'mru': await mru(exercicios['mru'].entrada.s0, exercicios['mru'].entrada.v, exercicios['mru'].entrada.t),
    'inverte-string': await inverteString(exercicios['inverte-string'].entrada.string),
    'soma-valores': await somaValores(exercicios['soma-valores'].entrada.objeto),
    'n-esimo-primo': await nEsimoPrimo(exercicios['n-esimo-primo'].entrada.n),
    'maior-prefixo-comum': await maiorPrefixoComum(exercicios['maior-prefixo-comum'].entrada.strings),
    'soma-segundo-maior-e-menor-numeros': await somaSegundoMaiorEMenor(exercicios['soma-segundo-maior-e-menor-numeros'].entrada.numeros),
    'conta-palindromos': await contaPalindromes(exercicios['conta-palindromos'].entrada.palavras),
    'soma-de-strings-de-ints': await somaDeStringsDeInts(exercicios['soma-de-strings-de-ints'].entrada.strings),
    'soma-com-requisicoes': await somaComRequisicoes(exercicios['soma-com-requisicoes'].entrada.endpoints),
    'caca-ao-tesouro': await cacaAoTesouro(exercicios['caca-ao-tesouro'].entrada.inicio),
  };
  
  return funcoes;
}

async function submeterRespostas(funcoes) {
  const slugs = Object.keys(funcoes);
  const resultados = [];

  for (const slug of slugs) {
    const resposta = await axios({
      method: 'post',
      url: `https://servidor-exercicios-js-eficaz.vercel.app/exercicio/${slug}`,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${TOKEN}`
      },
      data: { resposta: funcoes[slug] }
    });

    resultados.push({
      exercicio: slug,
      resposta: funcoes[slug],
      sucesso: resposta.data.sucesso,
      mensagem: resposta.data.mensagem || (resposta.data.sucesso ? 'Acertou!' : 'Errou!')
    });

    console.log(`[${slug}] ${resultados[resultados.length - 1].mensagem}`);
  }

  return resultados;
}

async function verificarPontuacao(username) {
  const resposta = await axios({
    method: 'get',
    url: `https://servidor-exercicios-js-eficaz.vercel.app/?username=${username}`,
    headers: {
      'Accept': 'application/json'
    }
  });

  console.log(resposta.data);
  return resposta.data;
}

async function main() {
  await buscarExercicios();

  const funcoes = await executarExercicios();
  console.log(funcoes);

  const resultados = await submeterRespostas(funcoes);

  const acertos = resultados.filter(r => r.sucesso).length;
  console.log(`Acertos: ${acertos}/${resultados.length}`);

  await verificarPontuacao('miqueiasamf');
}

main().catch((erro) => {
  console.error('Erro ao executar client.js:', erro.response?.data || erro.message || erro);
  process.exit(1);
});
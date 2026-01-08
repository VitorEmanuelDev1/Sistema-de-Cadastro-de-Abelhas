const resposta = await fetch('http://localhost:3000/pensamentos')
const pensamento = await resposta.json()
console.log(pensamento)
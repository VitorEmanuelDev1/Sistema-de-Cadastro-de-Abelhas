import api from './api.js'

const lista = document.getElementById('lista-abelhas')
const busca = document.getElementById('busca-nome')

function criarCardAbelha(abelha) {
  const div = document.createElement('div')
  div.classList.add('card-abelha')

  div.innerHTML = `
    <img src="${abelha.foto}" alt="${abelha.nome_cientifico}">
    <h3>${abelha.nome_cientifico}</h3>
    <p><strong>Nomes populares:</strong> ${abelha.nomes_populares}</p>
    <p><strong>Estados:</strong> ${abelha.estados}</p>
    <button data-editar>Editar</button>
    <button data-excluir>Excluir</button>
  `

  div.querySelector('[data-editar]').onclick = () => preencherFormulario(abelha)
  div.querySelector('[data-excluir]').onclick = async () => {
    await api.deletarAbelha(abelha.id)
    carregarAbelhas()
  }

  return div
}

export async function carregarAbelhas() {
  lista.innerHTML = ''
  const abelhas = await api.buscarAbelhas()
  abelhas.forEach(a => lista.appendChild(criarCardAbelha(a)))
}

export async function buscarAbelhasPorNome(termo) {
  lista.innerHTML = ''
  const filtradas = await api.filtrarPorNome(termo)
  filtradas.forEach(a => lista.appendChild(criarCardAbelha(a)))
}

export function preencherFormulario(abelha) {
  document.getElementById('abelha-id').value = abelha.id
  document.getElementById('abelha-nome-cientifico').value = abelha.nome_cientifico
  document.getElementById('abelha-nomes-populares').value = abelha.nomes_populares
  document.getElementById('abelha-estados').value = abelha.estados
  document.getElementById('abelha-foto').value = abelha.foto
}

busca.addEventListener('input', e => {
  buscarAbelhasPorNome(e.target.value)
})

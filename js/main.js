import api from './api.js'
import { carregarAbelhas } from './ui.js'

const form = document.querySelector('form')

form.addEventListener('submit', async (e) => {
  e.preventDefault()

  const id = document.getElementById('abelha-id').value

  const abelha = {
    nome_cientifico: document.getElementById('abelha-nome-cientifico').value,
    nomes_populares: document.getElementById('abelha-nomes-populares').value,
    estados: document.getElementById('abelha-estados').value,
    foto: document.getElementById('abelha-foto').value
  }

  if (id) {
    await api.editarAbelha({ ...abelha, id })
  } else {
    await api.cadastrarAbelha(abelha)
  }

  form.reset()
  carregarAbelhas()
})

carregarAbelhas()

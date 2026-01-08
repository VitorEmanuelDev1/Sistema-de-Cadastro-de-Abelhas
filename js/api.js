const URL_BASE = 'http://localhost:3000'

const api = {

  async buscarAbelhas() {
    try {
      const resposta = await axios.get(`${URL_BASE}/abelhas`)
      return resposta.data
    } catch (error) {
      alert('Erro ao carregar abelhas')
    }
  },

  async cadastrarAbelha(abelha) {
    try {
      await axios.post(`${URL_BASE}/abelhas`, abelha)
    } catch (error) {
      alert('Erro ao cadastrar abelha')
    }
  },

  async editarAbelha(abelha) {
    try {
      await axios.put(`${URL_BASE}/abelhas/${abelha.id}`, abelha)
    } catch (error) {
      alert('Erro ao editar abelha')
    }
  },

  async deletarAbelha(id) {
    try {
      await axios.delete(`${URL_BASE}/abelhas/${id}`)
    } catch (error) {
      alert('Erro ao deletar abelha')
    }
  },

  async filtrarPorNome(termo) {
    const abelhas = await this.buscarAbelhas()
    const termoUpper = termo.toUpperCase()

    return abelhas.filter(a =>
      a.nome_cientifico.toUpperCase().includes(termoUpper)
    )
  }
}

export default api

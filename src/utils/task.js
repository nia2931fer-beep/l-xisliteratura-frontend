const FORMATO_DATA = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short'})
function formatarPrazo(prazo) {
    return FORMATO_DATA.format(new Date(`${prazo}T0:00:00`))
}
function estaAtrasada(task) {
    if (task.status === 'conclida' || !task.prazo) return false
    const hoje = new Date()
    hoje.setHours(0, 0, 0, 0)
    return new Date(`${task.prazo}T0:00:00`)< hoje
}

export { formatarPrazo, estaAtrasada}

fun main() {
    fun verificarAprovacao(nota: Double, frequencia: Int): String = when {
        nota in 0.0..<7.0 && frequencia < 75 -> "Reprovado"
        nota in 7.0..10.0 && frequencia >= 75 -> "Aprovado"
        else -> "Nota inválida"
    }

    println(verificarAprovacao(8.5, 80)) // Aprovado
}

val produto: Double = 19.99
fun Desconto(produto: Double, desconto: Double): Double {
    return produto - (produto * desconto / 100)
}
fun main() {
    
    val descontoAplicado = Desconto(produto, 10.0)
    println("O preço com desconto é: $descontoAplicado")

    main2()
    println("Média: ${calcularMedia(notas)}")
}
val email: String? = null
fun enviarEmail(email: String?) {
    if (email != null) {
        println("Enviando email para $email")
    } else {
        println("0.Email não fornecido.")
    }
}
fun obterTamanhoString(str: String?): Int {
    return str?.length ?: 0
}


val alunos =listOf("João", "Maria", "Pedro", "Ana")
val notas = listOf(8.5, 9.0, 7.5, 10.0)
fun calcularMedia(notas: List<Double>): Double {
    if (notas.isEmpty()) {
        return 0.0
    }
    val soma = notas.sum()
    return soma / notas.size
}
fun main2() {
    if (alunos.isEmpty()) {
        println("Nenhum aluno encontrado.")
    } else {
        for (i in alunos.indices) {
            val aluno = alunos[i]
            val nota = notas.getOrNull(i)
            println("Aluno: $aluno")
            println("Tamanho: ${aluno.length}")
            println("Nota: ${nota ?: "Sem nota"}")
        }
        val mediaTurma = calcularMedia(notas)
        println("Média da turma: $mediaTurma")
    }
}


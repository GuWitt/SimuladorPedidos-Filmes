function calcular(){
    //=============================
    // 1. pegar os elementos da tela
    //=============================
    
    // Aqui pegamos cada checkbox por id
    let VelozesFuriosos7 = document.getElementById("VF")
    let MichaelJackson = document.getElementById("MichaelJackson")
    let VingadoresUltimato = document.getElementById("Ultimato")
    let HarryPotter = document.getElementById("HarryPotter")
    let WillyWonka = document.getElementById("WillyWonka")
    let StarWars = document.getElementById("StarWars")
    //=============================
    // 2. variaveis iniciais
    //=============================
    // total começa com 0
    let total = 0
    // string para guardar os itens escolhidos
    let itens = ""
    //=============================
    // 3. verificar cada produto
    //=============================
    // se o checkbox estiver marcado (true)
    if(VelozesFuriosos7.checked){
        total = total + 32.50
        itens = itens + "Velozes & Furiosos 7 🏎️<br>"
    }
    
    if(MichaelJackson.checked){
        total = total + 32.50
        itens = itens + "Michael Jackson 🎤<br>"
    }

    if(VingadoresUltimato.checked){
        total = total + 32.50
        itens = itens + "Vingadores Ultimato 💎<br>"
    }

    if(HarryPotter.checked){
        total = total + 32.50
        itens = itens + "Harry Potter 🪄<br>"
    }

    if(WillyWonka.checked){
        total = total + 32.50
        itens = itens + "Willy Wonka 🍫<br>"
    }

    if(StarWars.checked){
        total = total + 2
        itens = itens + "Star Wars O despertar da Força 💫<br>"
    }

    //=================================
    // 4. pegar div do resultado
    //=================================
    let resultado = document.getElementById("resultado")

    //=================================
    // 5. validação 
    //================================
    // se nao escolheu nada
    if(total === 0){
        resultado.innerHTML = "Escolha pelo menos um item!"
        return // para função aqui
    }
    
    //=================================
    //6. desconto
    //=================================

    let subtotal = total
    let desconto = 0
    //se o valor for maior ou igual a 50, aaplicamos o desconto de 10%
    if(subtotal >= 50){
        desconto = subtotal * 0.10 // 10%
    }
    //==================================
    // 7. entrega
    //==================================
    let entrega = 5
    //se passar de 70 -> entrega gratis 😎
    if(subtotal - desconto >= 70){
     entrega = 0
    }
    //==================================
    // 8. total final
    //==================================
    let totalFinal = subtotal - desconto + entrega
    
    //==================================
    // 9. mostrar o resultado
    //==================================
    resultado.innerHTML = 
    "<strong>Itens:</strong><br>"+
    itens +
    "<br> Subtotal: R$ " + subtotal.toFixed(2)+
    "<br> Desconto: R$ " + desconto.toFixed(2)+
    "<br> Entrega: R$ " + entrega.toFixed(2)+
    "<br><strong> Total: R$ " + totalFinal.toFixed(2) + "</strong>"
}
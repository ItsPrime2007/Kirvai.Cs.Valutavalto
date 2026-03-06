function convert() {

    const amount = document.getElementById("amount").value;
    const currency = document.getElementById("currency").value;

    if (!amount) {
        alert("Adj meg egy összeget!");
        return;
    }

    fetch(`https://hexarate.paikama.co/api/rates/latest/${currency}?target=huf`)
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {

            const rate = data.data.mid;
            const result = amount / rate;

            document.getElementById("result").innerText =
                amount + " HUF = " + result.toFixed(2) + " " + currency.toUpperCase();

        })
        .catch(function(error){
            console.log("Hiba történt:", error);
        });
}

document.getElementById("btn-add-money")
    .addEventListener("click", function (event) {
        event.preventDefault();

        const amount = document.getElementById('amount-input').value;
        const amountNumber = parseFloat(amount);

        const pin = document.getElementById('pin-input-addmoney').value;
        const pinNumber = parseFloat(pin);

        if(pinNumber===1234){
            const mainBalance = document.getElementById("main-balance").innerText;
            const mainBalanceNumber = parseFloat(mainBalance);
            const sum = mainBalanceNumber + amountNumber;
            document.getElementById("main-balance").innerText = sum;
        }
        else{
            alert("Wrong pin number");
        }
    });
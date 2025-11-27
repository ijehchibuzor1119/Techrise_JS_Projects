function withdrawal() {
    let balance = 5000;
    let amount = parseFloat(prompt("Enter withdrawal amount:"));

    if (amount > balance) {
        alert("Insufficient funds.");
    } else {
        balance -= amount;
        alert("Take your cash. New balance: " + balance);
    }
}

withdrawal();
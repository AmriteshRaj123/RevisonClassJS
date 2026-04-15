let balance = 1000;
// Deposit
function deposit(amount) {
    balance += amount;
    console.log("Deposited:", amount);
}
// Withdraw
function withdraw(amount) {
    if (amount > balance) {
        console.log(Balance);
    } else {
        balance -= amount;
        console.log(amount);
    }
}
// Check Balance
function checkBalance() {
    console.log(balance);
}

// Example
deposit(500);
withdraw(300);
checkBalance();
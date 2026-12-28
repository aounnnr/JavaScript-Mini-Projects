
class BankSystem {
  constructor() {
    this.bankbalance = Math.random() * 100000;
    this.transamm = Math.random() * 1000;

    document.querySelector("#currentBalance").textContent =
      `$${this.bankbalance.toFixed(2)}`;

    document.querySelector("#heroBalance").textContent =
      `$${this.bankbalance.toFixed(2)}`;

    document.querySelector(".transaction-amount").textContent =
      `+$${this.transamm.toFixed(0)}`;
  }

  deposit(amount) {
    if (!Number.isFinite(amount) || amount <= 0) {
      alert("Enter a valid deposit amount");
      return;
    }

    this.bankbalance += amount;

    document.querySelector("#currentBalance").textContent =
      `$${this.bankbalance.toFixed(2)}`;

    document.querySelector("#heroBalance").textContent =
      `$${this.bankbalance.toFixed(2)}`;
  }

  withdraw(amount) {
    if (!Number.isFinite(amount) || amount <= 0) {
      alert("Enter a valid withdrawal amount");
      return;
    }

    if (amount > this.bankbalance) {
      alert("Insufficient Balance");
      return;
    }

    this.bankbalance -= amount;

    document.querySelector("#currentBalance").textContent =
      `$${this.bankbalance.toFixed(2)}`;

    document.querySelector("#heroBalance").textContent =
      `$${this.bankbalance.toFixed(2)}`;
  }
}

const bank = new BankSystem();

document
  .querySelector("#checkBalanceBtn")
  .addEventListener("click", function (e) {
    e.preventDefault();

    document.querySelector("#currentBalance").textContent =
      `$${this.bankbalance.toFixed(2)}`;

    document.querySelector("#depositAmount").value = "";
    document.querySelector("#withdrawAmount").value = "";
  }.bind(bank));

document.querySelector("#depositBtn").addEventListener("click", function (e) {
  e.preventDefault();

  bank.deposit(Number(document.querySelector("#depositAmount").value));

  document.querySelector("#depositAmount").value = "";
  document.querySelector("#withdrawAmount").value = "";
});

document.querySelector("#withdrawBtn").addEventListener("click", function (e) {
  e.preventDefault();

  if (
    Number(document.querySelector("#withdrawAmount").value) <= this.bankbalance
  ) {
    bank.withdraw(Number(document.querySelector("#withdrawAmount").value));

    document.querySelector("#withdrawAmount").value = "";
    document.querySelector("#depositAmount").value = "";
  } else {
    alert("Insufficient Balance");

    document.querySelector("#depositAmount").value = "";
    document.querySelector("#withdrawAmount").value = "";
  }
}.bind(bank));

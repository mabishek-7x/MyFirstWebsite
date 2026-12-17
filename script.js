document.getElementById("rechargeForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get user inputs
    let mobile = document.getElementById("mobile").value;
    let operator = document.getElementById("operator").value;
    let amount = Number(document.getElementById("plan").value);

    // Validate mobile number
    if (!/^[0-9]{10}$/.test(mobile)) {
        alert("Enter a valid 10-digit mobile number");
        return;
    }

    if (!operator || amount <= 0) {
        alert("Please select operator and plan");
        return;
    }

    // Calculate validity
    let validity;

    if (amount == 199 || amount == 299) {
        validity = 28;
    }
    else if (amount == 399) {
        validity = 56;
    }
    else {
        validity = 84;
    }

    // Calculate 3% commission
    let commission = amount * 0.03;

    // Generate receipt
    let receipt = `
        <strong>Status:</strong> Successful<br>
        <strong>Mobile:</strong> ${mobile}<br>
        <strong>Operator:</strong> ${operator}<br>
        <strong>Amount:</strong> ₹${amount}<br>
        <strong>Validity:</strong> ${validity} Days<br>
        <strong>Shop Commission:</strong> ₹${commission.toFixed(2)}<br>
        <strong>Date:</strong> ${new Date().toLocaleDateString()}
    `;

    document.getElementById("receiptDetails")
    .innerHTML = receipt;

    document.getElementById("receipt")
    .style.display = "block";

    alert("Recharge receipt generated successfully!");

});

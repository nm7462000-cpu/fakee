let otp = "1234"; // fixed OTP for demo

function sendOTP() {
  let number = document.getElementById("mobileNumber").value;
  if (number.length === 10) {
    alert("OTP sent: " + otp);
    document.getElementById("otpSection").style.display = "block";
  } else {
    alert("Enter valid 10-digit number");
  }
}

function verifyOTP() {
  let enteredOTP = document.getElementById("otpInput").value;
  if (enteredOTP === otp) {
    document.getElementById("loginScreen").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
    document.getElementById("userNumber").innerText = document.getElementById("mobileNumber").value;
  } else {
    alert("Wrong OTP!");
  }
}

function showSendMoney() {
  document.getElementById("sendMoneyCard").style.display = "block";
}

function makePayment() {
  let name = document.getElementById("payeeName").value;
  let upi = document.getElementById("upiId").value;
  let amount = document.getElementById("amount").value;

  if (!name || !upi || !amount || amount <= 0) {
    alert("Enter all details correctly");
    return;
  }

  // Always success
  document.getElementById("dashboard").style.display = "none";
  document.getElementById("successScreen").style.display = "block";
  document.getElementById("paidAmount").innerText = amount;
  document.getElementById("paidName").innerText = name;
  document.getElementById("paidUpi").innerText = upi;
}

function backToDashboard() {
  document.getElementById("successScreen").style.display = "none";
  document.getElementById("dashboard").style.display = "block";
}

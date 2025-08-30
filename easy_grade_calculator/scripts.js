// -------------------- Grade Calculator --------------------
document.getElementById('gradeForm').addEventListener('submit', function(e){
  e.preventDefault();
  const total = parseInt(document.getElementById('totalQuestions').value);
  const wrong = parseInt(document.getElementById('wrongAnswers').value);
  if(isNaN(total) || isNaN(wrong) || total <= 0 || wrong < 0 || wrong > total){
    alert("Please enter valid numbers!");
    return;
  }
  const correct = total - wrong;
  const percentage = (correct / total) * 100;
  let grade = 'F';
  if (percentage >= 90) grade = 'A';
  else if (percentage >= 80) grade = 'B';
  else if (percentage >= 70) grade = 'C';
  else if (percentage >= 60) grade = 'D';
  document.getElementById('gradeResult').textContent = `Percentage: ${percentage.toFixed(2)}% | Grade: ${grade}`;
});

// -------------------- Tip Calculator (with per person) --------------------
document.getElementById('tipForm').addEventListener('submit', function(e){
  e.preventDefault();

  const bill = parseFloat(document.getElementById('billAmount').value);
  const tipPercent = parseFloat(document.getElementById('tipPercentage').value);
  const people = parseInt(document.getElementById('numPeople').value);

  // Validation
  if(isNaN(bill) || bill <= 0 || isNaN(tipPercent) || tipPercent < 0 || isNaN(people) || people <= 0){
    alert("Please enter valid numbers!");
    return;
  }

  const tip = (bill * tipPercent) / 100;
  const total = bill + tip;

  const tipPerPerson = tip / people;
  const totalPerPerson = total / people;

  document.getElementById('tipResult').textContent = 
    `Tip: $${tip.toFixed(2)} | Total: $${total.toFixed(2)} | Tip/Person: $${tipPerPerson.toFixed(2)} | Total/Person: $${totalPerPerson.toFixed(2)}`;
});


// -------------------- Percentage Calculator --------------------
document.getElementById('percentageForm').addEventListener('submit', function(e){
  e.preventDefault();
  const total = parseFloat(document.getElementById('totalValue').value);
  const value = parseFloat(document.getElementById('valueToCalculate').value);
  if(isNaN(total) || total <= 0 || isNaN(value) || value < 0){
    alert("Please enter valid numbers!");
    return;
  }
  const percent = (value / total) * 100;
  document.getElementById('percentageResult').textContent = `Percentage: ${percent.toFixed(2)}%`;
});

// -------------------- Loan Calculator --------------------
document.getElementById('loanForm').addEventListener('submit', function(e){
  e.preventDefault();
  const amount = parseFloat(document.getElementById('loanAmount').value);
  const rate = parseFloat(document.getElementById('interestRate').value)/100/12;
  const term = parseInt(document.getElementById('loanTerm').value);
  if(isNaN(amount) || amount <= 0 || isNaN(rate) || rate < 0 || isNaN(term) || term <= 0){
    alert("Please enter valid numbers!");
    return;
  }
  const payment = amount*rate/(1-Math.pow(1+rate,-term));
  const totalPayment = payment * term;
  document.getElementById('loanResult').textContent = `Monthly Payment: $${payment.toFixed(2)} | Total Payment: $${totalPayment.toFixed(2)}`;
});

// -------------------- Password Generator --------------------
document.getElementById('generatePassword').addEventListener('click', function(){
  let length = parseInt(prompt("Enter password length (default 12):"));
  if(isNaN(length) || length <= 0) length = 12; // default
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+';
  let password = '';
  for(let i=0;i<length;i++){
    password += chars.charAt(Math.floor(Math.random()*chars.length));
  }
  document.getElementById('passwordResult').textContent = `Your Password: ${password}`;
});




// Articles data
const articles = [
  {
    title: "How to Calculate Your Grade Easily",
    content: "Using our Grade Calculator, you can easily calculate your grades by inputting total questions and wrong answers. Follow these simple steps...",
  },
  {
    title: "Tips for Tipping Correctly",
    content: "Calculating tips is easy! Enter your bill, tip percentage, and number of people to share the tip equally. Always tip responsibly.",
  },
  {
    title: "Percentage Calculation Made Simple",
    content: "To find percentage, divide the part by total and multiply by 100. Our Percentage Calculator does it automatically.",
  }
];

// Open article
function openArticle(index) {
  localStorage.setItem('currentArticle', JSON.stringify(articles[index]));
  window.location.href = "article.html";
}

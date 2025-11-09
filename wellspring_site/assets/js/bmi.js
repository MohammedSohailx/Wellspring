
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('bmi-form');
  const result = document.getElementById('bmi-result');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const h = parseFloat(document.getElementById('height').value);
    const unit = document.getElementById('height-unit').value;
    const w = parseFloat(document.getElementById('weight').value);

    if (isNaN(h) || isNaN(w) || h <= 0 || w <= 0) {
      result.textContent = 'Please enter valid positive numbers for height and weight.';
      return;
    }

    const meters = unit === 'cm' ? h / 100 : h;
    const bmi = w / (meters * meters);
    let cat = '';
    if (bmi < 18.5) cat = 'Underweight';
    else if (bmi < 25) cat = 'Normal';
    else if (bmi < 30) cat = 'Overweight';
    else cat = 'Obese';

    result.innerHTML = `Your BMI is <strong>${bmi.toFixed(1)}</strong> — <strong>${cat}</strong>.`;
  });
});

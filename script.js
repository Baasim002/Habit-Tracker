document.addEventListener('DOMContentLoaded', () => {
  const checkboxes = document.querySelectorAll('.hidden-cb');
  const completionRateValue = document.getElementById('completion-rate-value');

  function updateCompletionRate() {
    const totalDays = checkboxes.length;
    let checkedCount = 0;
    
    checkboxes.forEach(cb => {
      if (cb.checked) {
        checkedCount++;
      }
    });

    const percentage = Math.round((checkedCount / totalDays) * 100) || 0;
    completionRateValue.textContent = `${percentage}%`;
  }

  checkboxes.forEach(cb => {
    cb.addEventListener('change', updateCompletionRate);
  });

  // Initial calculation on load
  updateCompletionRate();
});

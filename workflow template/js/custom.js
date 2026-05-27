const steps = document.querySelectorAll('.step-content');
    const progressBar = document.getElementById('progress-bar');
    let currentStep = 0;

    function updateProgressBar(step) {
      const percent = Math.floor(((step + 1) / steps.length) * 100);
      progressBar.style.width = `${percent}%`;
      progressBar.setAttribute('aria-valuenow', percent);
      progressBar.querySelector('span').innerText = `${percent}%`;
    }

    function showStep(step) {
      steps.forEach((content, index) => {
        content.classList.toggle('active', index === step);
      });
      updateProgressBar(step);
    }

    document.querySelectorAll('.next-step').forEach(button => {
      button.addEventListener('click', () => {
        if (currentStep < steps.length - 1) {
          currentStep++;
          showStep(currentStep);
        }
      });
    });

    document.querySelectorAll('.prev-step').forEach(button => {
      button.addEventListener('click', () => {
        if (currentStep > 0) {
          currentStep--;
          showStep(currentStep);
        }
      });
    });

    // Initial display of step 1 and progress bar update
    showStep(currentStep);

    const genderSelect = document.getElementById('genderSelect');
    const selectedGender = document.getElementById('selectedGender');

    genderSelect.addEventListener('change', function () {
       const selectedValue = genderSelect.value;
       selectedGender.textContent = `Selected Gender: ${selectedValue}`;
    });

    
    function toggleText() {
      const yesCheckbox = document.getElementById("yesCheckbox");
      const noCheckbox = document.getElementById("noCheckbox");
      const officecover = document.getElementById("officecover");

      if (yesCheckbox.checked) {
         noCheckbox.checked = false; // Uncheck "No" if "Yes" is checked
         officecover.style.display = "block";
      } else if (noCheckbox.checked) {
         yesCheckbox.checked = false; // Uncheck "Yes" if "No" is checked
         officecover.style.display = "none";
      } else {
         officecover.style.display = "none";
      }
   }

  
// Allow Enter key to trigger calculation
document.getElementById('dob').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        calculateAge();
    }
});

function calculateAge() {
    const dobInput = document.getElementById('dob').value;
    const errorMessage = document.getElementById('errorMessage');
    const resultContainer = document.getElementById('resultContainer');

    // Hide previous results and errors
    errorMessage.style.display = 'none';
    resultContainer.style.display = 'none';

    // Validate input
    if (!dobInput) {
        showError('Please enter your date of birth');
        return;
    }

    const dob = new Date(dobInput);
    const today = new Date();
    
    // Set time to midnight to avoid time-related issues
    dob.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    // Check if DOB is in the future
    if (dob > today) {
        showError('Date of birth cannot be in the future!');
        return;
    }

    // Calculate age
    let years = today.getFullYear() - dob.getFullYear();
    let months = today.getMonth() - dob.getMonth();
    let days = today.getDate() - dob.getDate();

    // Adjust for negative days
    if (days < 0) {
        months--;
        const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += lastMonth.getDate();
    }

    // Adjust for negative months
    if (months < 0) {
        years--;
        months += 12;
    }

    // Calculate total days lived
    const totalDays = Math.floor((today - dob) / (1000 * 60 * 60 * 24));

    // Calculate total months lived
    const totalMonths = years * 12 + months;

    // Calculate next birthday
    let nextBirthday = new Date(today.getFullYear(), dob.getMonth(), dob.getDate());
    
    if (nextBirthday < today) {
        nextBirthday.setFullYear(today.getFullYear() + 1);
    }

    const daysUntilBirthday = Math.ceil((nextBirthday - today) / (1000 * 60 * 60 * 24));

    // Display results
    document.getElementById('ageValue').textContent = 
        `${years} Years, ${months} Months, ${days} Days`;
    
    document.getElementById('totalDays').textContent = totalDays.toLocaleString();
    document.getElementById('totalMonths').textContent = totalMonths;
    
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('nextBirthday').textContent = 
        nextBirthday.toLocaleDateString('en-US', options);
    
    if (daysUntilBirthday === 0) {
        document.getElementById('daysLeft').textContent = '🎉 Happy Birthday! 🎉';
    } else {
        document.getElementById('daysLeft').textContent = 
            `${daysUntilBirthday} days to go!`;
    }

    // Show results with animation
    resultContainer.style.display = 'block';
}

function showError(message) {
    const errorMessage = document.getElementById('errorMessage');
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
}

function resetCalculator() {
    document.getElementById('dob').value = '';
    document.getElementById('errorMessage').style.display = 'none';
    document.getElementById('resultContainer').style.display = 'none';
}
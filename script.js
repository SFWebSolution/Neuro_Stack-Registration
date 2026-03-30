// Show form after splash
document.getElementById('startBtn').addEventListener('click', () => {
    document.querySelector('.splash').style.display = 'none';
    document.getElementById('formSection').style.display = 'block';
});

// Price update
const planSelect = document.getElementById('planSelect');
const priceSpan = document.getElementById('price');
planSelect.addEventListener('change', () => {
    let price = 150000;
    if(planSelect.value === '3 months') price = 300000;
    if(planSelect.value === '6 months') price = 450000;
    priceSpan.textContent = price.toLocaleString();
});

// Show workplace input if working
const workStatus = document.getElementById('workStatus');
const workPlace = document.getElementById('workPlace');
const workPlaceLabel = document.getElementById('workPlaceLabel');

workStatus.addEventListener('change', () => {
    if(workStatus.value === 'Working'){
        workPlace.style.display = 'block';
        workPlaceLabel.style.display = 'block';
    } else {
        workPlace.style.display = 'none';
        workPlaceLabel.style.display = 'none';
        workPlace.value = '';
    }
});

// Submit form using mailto
document.getElementById('registrationForm').addEventListener('submit', function(e){
    e.preventDefault();

    const fullName = encodeURIComponent(this.fullName.value);
    const email = encodeURIComponent(this.email.value);
    const phone = encodeURIComponent(this.phone.value);

    // Selected checkboxes
    const learnArr = [];
    this.querySelectorAll('input[name="learn"]:checked').forEach(cb => learnArr.push(cb.value));
    const learn = encodeURIComponent(learnArr.join(', '));

    const level = encodeURIComponent(this.level.value);
    const plan = encodeURIComponent(this.plan.value);
    const price = priceSpan.textContent;
    const workStatusVal = encodeURIComponent(this.workStatus.value);
    const workPlaceVal = encodeURIComponent(this.workPlace.value || "N/A");

    const subject = encodeURIComponent("New NeuroStack Registration");
    const body = encodeURIComponent(
        `Full Name: ${fullName}\nEmail: ${email}\nPhone: ${phone}\nLearn: ${learn}\nExperience: ${level}\nPlan: ${plan}\nPrice: ₦${price}\nWork Status: ${workStatusVal}\nWorkplace: ${workPlaceVal}`
    );

    // Replace with your email
    window.location.href = `mailto:neuro_stack@outlook.com?subject=${subject}&body=${body}`;

    document.getElementById('successMsg').style.display = 'block';
    this.reset();
    priceSpan.textContent = "150,000";
    workPlace.style.display = 'none';
    workPlaceLabel.style.display = 'none';
});





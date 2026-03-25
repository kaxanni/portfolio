function showEducation() {
    document.getElementById('education').style.display = 'block';
    document.body.classList.add('blur-active');
}

function closeEducation() {
    document.getElementById('education').style.display = 'none';
    document.body.classList.remove('blur-active');
}

function showSkills() {
    document.getElementById('skills').style.display = 'block';
    document.body.classList.add('blur-active');

    // Animate progress bars
    setTimeout(() => {
        const bars = document.querySelectorAll('.bar span');
        bars.forEach(bar => {
            const percentage = bar.getAttribute('data-percent');
            bar.style.width = percentage + '%';
        });
    }, 100);
}

function closeSkills() {
    document.getElementById('skills').style.display = 'none';
    document.body.classList.remove('blur-active');

    // Reset progress bars to 0
    const bars = document.querySelectorAll('.bar span');
    bars.forEach(bar => {
        bar.style.width = '0';
    });
}
function toggleMenu() {
    const navBar = document.querySelector('.nav_bar');
    navBar.classList.toggle('active');
}

const menuIcon = document.getElementById('menu-icon');
const navbar = document.querySelector('.nav_bar');

function toggleDetails(item) {
    item.classList.toggle('expanded');
}
  
// Mobile Navigation drawer control
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    const icon = document.getElementById('menuIcon');
    const body = document.body;
    
    if (menu.classList.contains('hidden')) {
        menu.classList.remove('hidden');
        icon.className = 'fa-solid fa-xmark text-xl sm:text-2xl text-white';
        body.style.overflow = 'hidden'; // Stop background scrolling
    } else {
        menu.classList.add('hidden');
        icon.className = 'fa-solid fa-bars text-xl sm:text-2xl text-slate-300';
        body.style.overflow = ''; // Restore scrolling
    }
}

// Close menu when a link is clicked
document.querySelectorAll('#mobileMenu a').forEach(link => {
    link.addEventListener('click', () => {
        const menu = document.getElementById('mobileMenu');
        const icon = document.getElementById('menuIcon');
        const body = document.body;
        
        menu.classList.add('hidden');
        icon.className = 'fa-solid fa-bars text-xl sm:text-2xl text-slate-300';
        body.style.overflow = '';
    });
});

// Skill cards category filtering logic
function filterSkills(category) {
    const cards = document.querySelectorAll('.skill-card');
    const buttons = document.querySelectorAll('.skill-btn');

    buttons.forEach(btn => {
        btn.classList.remove('bg-indigo-600', 'text-white');
        btn.classList.add('bg-slate-900', 'text-slate-300', 'hover:bg-slate-800');
    });

    event.currentTarget.classList.remove('bg-slate-900', 'text-slate-300', 'hover:bg-slate-800');
    event.currentTarget.classList.add('bg-indigo-600', 'text-white');

    cards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.classList.remove('hidden', 'scale-95', 'opacity-0');
            card.classList.add('flex', 'scale-100', 'opacity-100');
        } else {
            card.classList.add('hidden', 'scale-95', 'opacity-0');
            card.classList.remove('flex', 'scale-100', 'opacity-100');
        }
    });
}

// Secure Fallback Clipboard Handler
function copyData(textToCopy, labelName) {
    const textArea = document.createElement("textarea");
    textArea.value = textToCopy;
    document.body.appendChild(textArea);
    textArea.select();
    try {
        document.execCommand('copy');
        showToast(`${labelName} copied successfully!`);
    } catch (err) {
        console.error('Clipboard action failed', err);
    }
    document.body.removeChild(textArea);
}

// Custom Dynamic Toast Popup alert
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMsg');
    toastMsg.innerText = message;
    
    toast.classList.remove('translate-y-24', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');

    setTimeout(() => {
        toast.classList.add('translate-y-24', 'opacity-0');
        toast.classList.remove('translate-y-0', 'opacity-100');
    }, 3000);
}

// ============================================
// DYNAMIC COUNTER ANIMATION (ON SCROLL)
// ============================================
const counters = document.querySelectorAll('.counter');
const speed = 100;
let animated = false;

const animateCounters = () => {
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            
            const inc = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 20);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    });
};

const milestoneSection = document.getElementById('milestones');

if (milestoneSection) {
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                animateCounters();
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });

    observer.observe(milestoneSection);
}

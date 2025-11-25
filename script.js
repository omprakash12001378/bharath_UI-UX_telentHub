// TalentHub - Interactive Recruitment Platform

document.addEventListener('DOMContentLoaded', function () {
    initializeInteractions();
    animateStats();
    initializeFilters();
    simulateRealTimeUpdates();
});

function initializeInteractions() {
    // Navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            createRipple(e, this);
        });
    });

    // Candidate cards
    const candidateCards = document.querySelectorAll('.candidate-card');
    candidateCards.forEach(card => {
        card.addEventListener('click', function (e) {
            if (!e.target.closest('button')) {
                this.style.transform = 'scale(0.98)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);
            }
        });
    });

    // Action buttons
    const viewProfileBtns = document.querySelectorAll('.btn-secondary');
    viewProfileBtns.forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.stopPropagation();
            createRipple(e, this);
            showNotification('Opening candidate profile...', 'info');
        });
    });

    const scheduleInterviewBtns = document.querySelectorAll('.btn-primary');
    scheduleInterviewBtns.forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.stopPropagation();
            createRipple(e, this);
            showNotification('Interview scheduling panel opened', 'success');
        });
    });

    // Join interview buttons
    const joinBtns = document.querySelectorAll('.join-btn');
    joinBtns.forEach(btn => {
        btn.addEventListener('click', function (e) {
            createRipple(e, this);
            showNotification('Joining video interview...', 'success');
        });
    });

    // Skill tags
    const skillTags = document.querySelectorAll('.skill-tag');
    skillTags.forEach(tag => {
        tag.addEventListener('click', function (e) {
            e.stopPropagation();
            createRipple(e, this);
            showNotification(`Filtering by: ${this.textContent}`, 'info');
        });
    });

    // Insight items
    const insightItems = document.querySelectorAll('.insight-item');
    insightItems.forEach(item => {
        item.addEventListener('click', function (e) {
            createRipple(e, this);
            const title = this.querySelector('strong').textContent;
            showNotification(`Viewing: ${title}`, 'info');
        });
    });

    // CTA button
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', function (e) {
            createRipple(e, this);
            showNotification('Opening job posting form...', 'success');
        });
    }

    // Quick stats
    const quickStats = document.querySelectorAll('.quick-stat');
    quickStats.forEach(stat => {
        stat.addEventListener('click', function (e) {
            createRipple(e, this);
        });
    });
}

function createRipple(event, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.className = 'ripple-effect';

    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
}

// Add ripple styles
const style = document.createElement('style');
style.textContent = `
    .ripple-effect {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
    
    .notification {
        position: fixed;
        top: 100px;
        right: 32px;
        padding: 16px 24px;
        border-radius: 12px;
        color: white;
        font-weight: 600;
        font-size: 14px;
        z-index: 1000;
        animation: slideIn 0.3s ease, slideOut 0.3s ease 2.7s;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
        display: flex;
        align-items: center;
        gap: 12px;
    }
    
    .notification.success {
        background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
    }
    
    .notification.info {
        background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
    }
    
    .notification.warning {
        background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
    }
    
    .notification::before {
        content: '';
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        animation: pulse 1.5s infinite;
    }
    
    @keyframes pulse {
        0%, 100% {
            transform: scale(1);
            opacity: 1;
        }
        50% {
            transform: scale(1.2);
            opacity: 0.7;
        }
    }
    
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    .loading-skeleton {
        background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
        background-size: 200% 100%;
        animation: loading 1.5s infinite;
    }
    
    @keyframes loading {
        0% {
            background-position: 200% 0;
        }
        100% {
            background-position: -200% 0;
        }
    }
`;
document.head.appendChild(style);

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => notification.remove(), 3000);
}

function animateStats() {
    const statValues = document.querySelectorAll('.stat-value');

    statValues.forEach(stat => {
        const text = stat.textContent;
        const number = parseInt(text.replace(/[^0-9]/g, ''));

        if (isNaN(number)) return;

        const duration = 2000;
        const steps = 60;
        const increment = number / steps;
        let current = 0;
        let step = 0;

        const timer = setInterval(() => {
            current += increment;
            step++;

            if (step >= steps) {
                current = number;
                clearInterval(timer);
            }

            if (text.includes('%')) {
                stat.textContent = Math.round(current) + '%';
            } else {
                stat.textContent = Math.round(current).toLocaleString();
            }
        }, duration / steps);
    });

    // Animate stat numbers in quick stats
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        const number = parseInt(stat.textContent);
        if (isNaN(number)) return;

        const duration = 2000;
        const steps = 60;
        const increment = number / steps;
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= number) {
                current = number;
                clearInterval(timer);
            }
            stat.textContent = Math.round(current);
        }, duration / steps);
    });
}

function initializeFilters() {
    // Simulate filtering functionality
    const skillTags = document.querySelectorAll('.skill-tag');
    let activeFilters = new Set();

    skillTags.forEach(tag => {
        tag.addEventListener('click', function (e) {
            e.stopPropagation();

            const skill = this.textContent.trim();

            if (activeFilters.has(skill)) {
                activeFilters.delete(skill);
                this.style.background = '';
                this.style.color = '';
                this.style.borderColor = '';
            } else {
                activeFilters.add(skill);
            }

            updateCandidateVisibility();
        });
    });
}

function updateCandidateVisibility() {
    // This would filter candidates in a real application
    const candidateCards = document.querySelectorAll('.candidate-card');
    candidateCards.forEach(card => {
        card.style.opacity = '0.5';
        setTimeout(() => {
            card.style.opacity = '1';
        }, 300);
    });
}

function simulateRealTimeUpdates() {
    // Simulate new candidate notifications
    setInterval(() => {
        if (Math.random() > 0.7) {
            const messages = [
                'New candidate applied to Frontend Developer position',
                'Interview completed for Product Manager role',
                'Candidate accepted offer for UX Designer position',
                'New high-match candidate found for DevOps role'
            ];

            const randomMessage = messages[Math.floor(Math.random() * messages.length)];
            showNotification(randomMessage, 'info');
        }
    }, 15000);

    // Update match scores slightly
    setInterval(() => {
        const scoreCircles = document.querySelectorAll('.score-circle');
        scoreCircles.forEach(circle => {
            const currentScore = parseInt(circle.textContent);
            const change = Math.random() > 0.5 ? 1 : -1;
            const newScore = Math.max(85, Math.min(100, currentScore + change));

            circle.style.transform = 'scale(1.1)';
            setTimeout(() => {
                circle.textContent = newScore + '%';
                circle.style.transform = 'scale(1)';
            }, 200);
        });
    }, 10000);
}

// Add hover effects for stat boxes
const statBoxes = document.querySelectorAll('.stat-box');
statBoxes.forEach(box => {
    box.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-4px) scale(1.02)';
    });

    box.addEventListener('mouseleave', function () {
        this.style.transform = '';
    });
});

// Smooth scroll for all links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading state simulation
function simulateLoading() {
    const candidateCards = document.querySelectorAll('.candidate-card');
    candidateCards.forEach((card, index) => {
        card.style.opacity = '0';
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transition = 'opacity 0.5s ease';
        }, index * 100);
    });
}

// Initialize on load
window.addEventListener('load', simulateLoading);

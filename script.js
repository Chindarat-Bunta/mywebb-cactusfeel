document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // 1. Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = 'var(--shadow-md)';
            navbar.style.backgroundColor = 'rgba(250, 246, 240, 0.95)';
        } else {
            navbar.style.boxShadow = 'var(--shadow-sm)';
            navbar.style.backgroundColor = 'rgba(250, 246, 240, 0.85)';
        }
    });

    // 2. Mobile Menu Toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // 3. Add to Cart Feedback (Micro-interaction)
    const productActions = document.querySelectorAll('.product-action');
    productActions.forEach(actionButton => {
        actionButton.addEventListener('click', (e) => {
            const productCard = e.target.closest('.product-card');
            const productName = productCard.querySelector('.product-name').textContent;
            
            // Create a temporary toast notification
            const toast = document.createElement('div');
            toast.style.position = 'fixed';
            toast.style.bottom = '30px';
            toast.style.right = '30px';
            toast.style.backgroundColor = 'var(--sage-green)';
            toast.style.color = 'var(--white)';
            toast.style.padding = '1rem 2rem';
            toast.style.borderRadius = '50px';
            toast.style.boxShadow = 'var(--shadow-lg)';
            toast.style.zIndex = '9999';
            toast.style.fontFamily = 'var(--font-heading)';
            toast.style.fontSize = '0.95rem';
            toast.style.fontWeight = '500';
            toast.style.display = 'flex';
            toast.style.alignItems = 'center';
            toast.style.gap = '0.75rem';
            toast.style.animation = 'fadeInUp 0.4s ease';
            
            toast.innerHTML = `
                <span>🌵 เพิ่ม <strong>${productName}</strong> ลงในตะกร้าแล้ว!</span>
            `;
            
            document.body.appendChild(toast);
            
            // Remove toast after 3 seconds
            setTimeout(() => {
                toast.style.animation = 'fadeOutDown 0.4s ease forwards';
                setTimeout(() => {
                    toast.remove();
                }, 400);
            }, 2500);
        });
    });
});

// Extra animation keyframes added dynamically for the fadeout of the toast
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOutDown {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(20px);
        }
    }
`;
document.head.appendChild(style);

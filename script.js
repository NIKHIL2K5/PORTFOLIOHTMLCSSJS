document.addEventListener('DOMContentLoaded', function() {
            // --- Typing Animation ---
            const nameEl = document.getElementById('name-type');
            const name = 'NIKHIL';
            let index = 0;

            function type() {
                if (index < name.length) {
                    nameEl.textContent += name.charAt(index);
                    index++;
                    setTimeout(type, 200);
                }
            }
            type();

            // --- Mobile Menu Toggle ---
            const mobileMenuButton = document.getElementById('mobile-menu-button');
            const mobileMenu = document.getElementById('mobile-menu');
            mobileMenuButton.addEventListener('click', () => {
                mobileMenu.classList.toggle('hidden');
            });
            
            // Close mobile menu when a link is clicked
            mobileMenu.addEventListener('click', (e) => {
                if(e.target.tagName === 'A'){
                    mobileMenu.classList.add('hidden');
                }
            });

            // --- Header Background on Scroll ---
            const header = document.getElementById('header');
            window.addEventListener('scroll', () => {
                if (window.scrollY > 50) {
                    header.classList.add('bg-gray-900/80', 'backdrop-blur-sm', 'shadow-lg');
                } else {
                    header.classList.remove('bg-gray-900/80', 'backdrop-blur-sm', 'shadow-lg');
                }
            });

            // --- Scroll Reveal Animation ---
            const revealElements = document.querySelectorAll('.scroll-reveal');
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1 });

            revealElements.forEach(el => {
                observer.observe(el);
            });

            // --- Contact Form Mailto Link ---
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');
            const sendMessageLink = document.getElementById('send-message-link');

            // IMPORTANT: Replace with your actual email address!
            const yourEmail = 'nikhilx2k5@gmail.com'; 

            function updateMailtoLink() {
                const name = nameInput.value || 'No Name Provided';
                const userEmail = emailInput.value || 'No Email Provided';
                const message = messageInput.value || 'No Message Provided';
                
                const subject = `Portfolio Contact from ${name}`;
                const body = `Hello Nikhil,\n\nMy name is ${name} and my email is ${userEmail}.\n\nMessage:\n${message}`;

                const mailtoHref = `mailto:${yourEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
                
                sendMessageLink.href = mailtoHref;
            }

            // Update the link initially and whenever the user types in the fields
            nameInput.addEventListener('input', updateMailtoLink);
            emailInput.addEventListener('input', updateMailtoLink);
            messageInput.addEventListener('input', updateMailtoLink);
            // Also call it once to set the initial state
            updateMailtoLink();
        });
document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize AOS
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            once: true,
            offset: 80,
            easing: 'ease-out-cubic'
        });
    }

    // 2. Theme Toggle Logic
    const htmlElement = document.documentElement;

    const setTheme = (isDark) => {
        if (isDark) {
            htmlElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
            document.querySelectorAll('#theme-toggle-dark-icon, .theme-toggle-dark-icon').forEach(el => el.classList.add('hidden'));
            document.querySelectorAll('#theme-toggle-light-icon, .theme-toggle-light-icon').forEach(el => el.classList.remove('hidden'));
        } else {
            htmlElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
            document.querySelectorAll('#theme-toggle-light-icon, .theme-toggle-light-icon').forEach(el => el.classList.add('hidden'));
            document.querySelectorAll('#theme-toggle-dark-icon, .theme-toggle-dark-icon').forEach(el => el.classList.remove('hidden'));
        }
    };

    // Check for saved theme preference or use system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        setTheme(true);
    } else {
        setTheme(false);
    }

    // Toggle Theme
    document.querySelectorAll('#theme-toggle, .theme-toggle-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const isDark = htmlElement.classList.contains('dark');
            setTheme(!isDark);
        });
    });

    // 3. RTL Toggle Logic
    const setRTL = (isRTL) => {
        if (isRTL) {
            htmlElement.setAttribute('dir', 'rtl');
            htmlElement.setAttribute('lang', 'ar');
            localStorage.setItem('dir', 'rtl');
        } else {
            htmlElement.setAttribute('dir', 'ltr');
            htmlElement.setAttribute('lang', 'en');
            localStorage.setItem('dir', 'ltr');
        }
    };

    const savedDir = localStorage.getItem('dir');
    if (savedDir === 'rtl') {
        setRTL(true);
    } else {
        setRTL(false);
    }

    document.querySelectorAll('#rtl-toggle, .rtl-toggle-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const isRTL = htmlElement.getAttribute('dir') === 'rtl';
            setRTL(!isRTL);
        });
    });

    // 4. Mobile Menu Logic
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIconOpen = document.getElementById('menu-icon-open');
    const menuIconClose = document.getElementById('menu-icon-close');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            if (menuIconOpen && menuIconClose) {
                menuIconOpen.classList.toggle('hidden');
                menuIconClose.classList.toggle('hidden');
            }
        });
    }

    // 5. Dashboard Sidebar Mobile Toggle
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const dashboardSidebar = document.getElementById('dashboard-sidebar');
    if (sidebarToggle && dashboardSidebar) {
        sidebarToggle.addEventListener('click', () => {
            dashboardSidebar.classList.toggle('-translate-x-full');
            if (htmlElement.getAttribute('dir') === 'rtl') {
                dashboardSidebar.classList.toggle('translate-x-full');
            }
        });
    }

    // 6. Interactive Workshop Booking Form & Modal
    const bookingForm = document.getElementById('workshop-booking-form');
    const bookingModal = document.getElementById('booking-confirmation-modal');
    const modalCloseBtn = document.getElementById('close-booking-modal');

    if (bookingForm) {
        // Age Group Selector Pills
        const ageButtons = document.querySelectorAll('.age-select-btn');
        const ageInput = document.getElementById('booking-age-input');

        ageButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                ageButtons.forEach(b => {
                    b.classList.remove('bg-primary', 'text-white', 'shadow-md', 'border-primary');
                    b.classList.add('bg-white', 'text-gray-700', 'border-gray-200', 'dark:bg-dark-card', 'dark:text-gray-200', 'dark:border-gray-700');
                });
                btn.classList.add('bg-primary', 'text-white', 'shadow-md', 'border-primary');
                btn.classList.remove('bg-white', 'text-gray-700', 'border-gray-200', 'dark:bg-dark-card', 'dark:text-gray-200', 'dark:border-gray-700');
                if (ageInput) {
                    ageInput.value = btn.getAttribute('data-age') || btn.textContent.trim();
                }
            });
        });

        // Form Submission
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const childName = document.getElementById('child-name')?.value || 'Young Performer';
            const parentName = document.getElementById('parent-name')?.value || 'Parent';
            const selectedAge = ageInput?.value || 'Ages 7–10';
            const venue = document.getElementById('booking-venue')?.value || 'Brooklyn Studio';

            const summaryEl = document.getElementById('modal-booking-summary');
            if (summaryEl) {
                summaryEl.innerHTML = `
                    <div class="bg-primary/5 dark:bg-primary/20 p-4 rounded-2xl border border-primary/20 space-y-2 text-left">
                        <p class="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                            <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
                            Reserved for: <span class="text-primary dark:text-secondary">${childName}</span>
                        </p>
                        <p class="text-sm text-gray-600 dark:text-gray-300"><strong>Parent Contact:</strong> ${parentName}</p>
                        <p class="text-sm text-gray-600 dark:text-gray-300"><strong>Program Category:</strong> ${selectedAge}</p>
                        <p class="text-sm text-gray-600 dark:text-gray-300"><strong>Location:</strong> ${venue}</p>
                    </div>
                `;
            }

            if (bookingModal) {
                bookingModal.classList.remove('hidden');
                bookingModal.classList.add('flex');
            }
        });
    }

    if (modalCloseBtn && bookingModal) {
        modalCloseBtn.addEventListener('click', () => {
            bookingModal.classList.add('hidden');
            bookingModal.classList.remove('flex');
            if (bookingForm) bookingForm.reset();
        });
    }

    // Re-trigger Lucide icons for dynamically altered elements
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
});

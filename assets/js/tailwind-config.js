/**
 * Tailwind CSS Configuration via CDN
 */
tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                // 1. Primary (Royal Purple)
                primary: '#6b21a8',
                'primary-dark': '#4c1d95',
                'primary-light': '#9333ea',
                'primary-100': '#f3e8ff',
                // 2. Secondary (Stage Gold & Amber)
                secondary: '#fbbf24',
                'secondary-dark': '#d97706',
                'secondary-light': '#fef3c7',
                // 3. Neutral (Slate Dark & Light)
                dark: '#0f172a',
                'dark-card': '#1e293b',
                light: '#f8fafc',
                // Backward-compatible fallbacks mapped into the 3-color system
                'accent-rose': '#6b21a8',
                'accent-coral': '#fbbf24',
                'accent-teal': '#6b21a8',
                'accent-sky': '#4c1d95',
                'accent-emerald': '#d97706',
            },
            fontFamily: {
                sans: ['Outfit', 'sans-serif'],
                display: ['Playfair Display', 'serif'],
            },
            boxShadow: {
                'theater': '0 10px 40px -10px rgba(107, 33, 168, 0.45)',
                'gold': '0 10px 35px -10px rgba(251, 191, 36, 0.35)',
                'playful': '0 12px 30px -10px rgba(107, 33, 168, 0.2)',
            }
        }
    }
}

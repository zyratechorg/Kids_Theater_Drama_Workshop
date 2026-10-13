/**
 * Tailwind CSS Configuration via CDN
 */
tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: '#6b21a8', // Royal Purple
                'primary-dark': '#4c1d95', // Deep Theater Velvet
                'primary-light': '#9333ea', // Vibrant Purple
                'primary-100': '#f3e8ff', // Soft Purple tint
                secondary: '#fbbf24', // Golden Stage Spotlight
                'secondary-dark': '#d97706', // Warm Amber
                'secondary-light': '#fef3c7', // Soft Buttercup Gold
                'accent-rose': '#f43f5e', // Playful Rose
                'accent-coral': '#fb7185', // Warm Coral
                'accent-teal': '#0d9488', // Stage Teal
                'accent-sky': '#0284c7', // Sky Blue
                'accent-emerald': '#10b981', // Creative Green
                dark: '#0f172a',
                'dark-card': '#1e293b',
                light: '#f8fafc',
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

/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./*.{html,js}"],
    darkMode: 'selector',
    theme: {
        extend: {
            colors: {
                'odoo-purple': '#714B67',
                'odoo-cyan': '#00A09D',
            },
            fontFamily: {
                'handwriting': ['"Patrick Hand"', 'cursive'], // Simulating the handwriting font
            }
        },
    },
    plugins: [],
}

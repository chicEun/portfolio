// tailwind.config.js
module.exports = {
    content: [
        './app/**/*.{js,ts,jsx,tsx}',
        './pages/**/*.{js,ts,jsx,tsx}',
        './components/**/*.{js,ts,jsx,tsx}',
    ],
    theme: {
        extend: {
            keyframes: {
                typing: {
                    from: { width: '0ch' },
                    to: { width: '31ch' },
                },
                slideInLeft: {
                    '0%': { transform: 'translateX(-100%)', opacity: '0' },
                    '100%': { transform: 'translateX(0)', opacity: '1' },
                },
                blink: {
                    '0%, 100%': { opacity: '0' },
                    '50%': { opacity: '1' }, // opacity 값 수정
                },
            },
            animation: {
                typing: 'typing 3s steps(31, end) forwards',
                blink: 'blink 1s step-end infinite',
                slideInLeft: 'slideInLeft 1s ease-out forwards', // 애니메이션 등록 추가
            },
        },
    },
    plugins: [],
};

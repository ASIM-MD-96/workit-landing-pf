module.exports = {
  content: ['./*.html'],
  theme: {
    screens: {
      sm: '375px',
      md: '600px',
      lg: '1150px',
      xl: '1440px',
    },
    extend: {
      colors: {
        darkPurple: '#24053E',
        lightGreen: '#44ffA1',
        davysGray: '#584D62',
        ghostWhite: '#FCF8FF',
      },
      fontFamily: {
        'manrope': ['Manrope', 'sans-serif'],
        'fraunces': ['Fraunces', 'sans-serif']
      },
    },
  },
  plugins: [],
}

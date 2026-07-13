/** @type {import('tailwindcss').Config} */
module.exports = {
  prefix: 'tri-',
  content: ['./src/**/*.{html,vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      container: {
        center: true,
        padding: '0rem',
        screens: {
          '2xl': '1200px',
        },
      },
      screens: {
        mdmax: { max: '767px' },
      },
      colors: {
        primary: '#93268f',
        secondary: '#ffffff',
        accent: '#292f4c',
        'primary-light': '#FFDBFE',

        // TEAL
        tn: {
          50: '#e9f0f1',
          100: '#bad1d5',
          200: '#99bbc0',
          300: '#6a9da3',
          400: '#4d8991',
          500: '#216c76',
          600: '#1e626b',
          700: '#174d54',
          800: '#123b41',
          900: '#0e2d32',
        },
        // GREEN
        gn: {
          50: '#e6f6ef',
          100: '#b2e4cc',
          200: '#8cd7b4',
          300: '#58c592',
          400: '#37b97d',
          500: '#05a85c',
          600: '#059954',
          700: '#047741',
          800: '#035c33',
          900: '#024727',
        },
        // BLUE
        bn: {
          50: '#e7f5fb',
          100: '#b3dff2',
          200: '#8fd0ec',
          300: '#5cbbe3',
          400: '#3caddd',
          500: '#0b99d5',
          600: '#0a8bc2',
          700: '#086d97',
          800: '#065475',
          900: '#054059',
        },
        // RED
        rn: {
          50: '#feedef',
          100: '#fac6ce',
          200: '#f8aab6',
          300: '#f58494',
          400: '#f36c80',
          500: '#f04760',
          600: '#da4157',
          700: '#aa3244',
          800: '#842735',
          900: '#651e28',
        },
        // PURPLE
        pn: {
          50: '#f3ebfd',
          100: '#dbc2fa',
          200: '#caa4f7',
          300: '#b17bf4',
          400: '#a261f1',
          500: '#8b3aee',
          600: '#7e35d9',
          700: '#6329a9',
          800: '#4c2083',
          900: '#3a1864',
        },
        // YELLOW
        yn: {
          50: '#FFF7DB',
          100: '#FAE290',
          200: '#F8D667',
          300: '#F7CC4F',
          400: '#F5C344',
          500: '#F4B63F',
          600: '#F2A43A',
          700: '#F09436',
          800: '#ED772F',
          900: '#D55C27',
        },
        // NEUTRAL
        nn: {
          0: '#ffffff',
          50: '#ECF3F5',
          100: '#d7dee0',
          200: '#c3ced1',
          300: '#a8b7bc',
          400: '#97a9af',
          500: '#7d949b',
          600: '#72878d',
          700: '#59696e',
          800: '#455155',
          900: '#353e41',
          950: '#263135',
          1000: '#162023',
          hover: '#DBE8EA',
        },
      },
    },
  },
  plugins: [],
};

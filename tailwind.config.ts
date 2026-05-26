
import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				},
				// Lilly Custom Colors - HSL format for consistency
				emerald: {
					'50': 'hsl(120 100% 97%)',
					'100': 'hsl(120 60% 94%)',
					'200': 'hsl(120 60% 85%)',
					'300': 'hsl(120 60% 75%)',
					'400': 'hsl(142 69% 58%)',
					'500': 'hsl(160 84% 39%)', // Brand primary
					'600': 'hsl(158 64% 52%)', // Brand primary dark
					'700': 'hsl(158 64% 32%)',
					'800': 'hsl(158 86% 20%)',
					'900': 'hsl(158 84% 15%)',
				},
				stone: {
					'400': 'hsl(28 12% 65%)', // Secondary
					'500': 'hsl(25 7% 47%)',
					'600': 'hsl(24 6% 32%)', // Secondary dark
				},
				sky: {
					'100': 'hsl(194 100% 94%)', 
					'200': 'hsl(194 100% 85%)',
					'300': 'hsl(194 100% 73%)',
					'400': 'hsl(199 89% 61%)',
					'500': 'hsl(200 98% 47%)', // Accent
				},
				purple: {
					'50': 'hsl(var(--purple-50))',
					'100': 'hsl(var(--purple-100))',
					'200': 'hsl(var(--purple-200))',
					'300': 'hsl(var(--purple-300))',
					'400': 'hsl(var(--purple-400))',
					'500': 'hsl(var(--purple-500))',
					'600': 'hsl(var(--purple-600))',
					'700': 'hsl(var(--purple-700))',
				},
				// Brand Guide Colors
				navy: {
					DEFAULT: 'hsl(var(--navy))',
				},
				coral: {
					DEFAULT: 'hsl(var(--coral))',
				},
			},
			fontFamily: {
				sans: ['Outfit', 'sans-serif'],
				serif: ['Merriweather', 'serif']
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)',
				'human': '20px 24px 18px 22px', // Human Touch Radius
			},
			boxShadow: {
				'iso': '-6px 6px 0px rgba(26, 47, 79, 0.1)',
				'iso-hover': '-10px 10px 0px rgba(26, 47, 79, 0.15)',
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				},
				'fade-in': {
					"0%": {
						opacity: "0",
						transform: "translateY(10px)"
					},
					"100%": {
						opacity: "1",
						transform: "translateY(0)"
					}
				},
				'scale-in': {
					"0%": {
						transform: "scale(0.95)",
						opacity: "0"
					},
					"100%": {
						transform: "scale(1)",
						opacity: "1"
					}
				},
				'slide-in-from-right': {
					"0%": {
						transform: "translateX(100%)",
						opacity: "0.6"
					},
					"100%": {
						transform: "translateX(0)",
						opacity: "1"
					}
				},
				'slide-in-from-left': {
					"0%": {
						transform: "translateX(-100%)",
						opacity: "0.6"
					},
					"100%": {
						transform: "translateX(0)",
						opacity: "1"
					}
				},
			},
		animation: {
			'accordion-down': 'accordion-down 0.2s ease-out',
			'accordion-up': 'accordion-up 0.2s ease-out',
			'fade-in': 'fade-in 0.3s ease-out forwards',
			'scale-in': 'scale-in 0.2s ease-out forwards',
			'slide-in-from-right': 'slide-in-from-right 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards',
			'slide-in-from-left': 'slide-in-from-left 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards',
		}
		}
	},
	plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
} satisfies Config;

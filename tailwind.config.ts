import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                primary: "var(--primary)",
                "accent-purple": "var(--accent-purple)",
                "accent-blue": "var(--accent-blue)",
                "accent-pink": "var(--accent-pink)",
            },
        },
    },
    plugins: [],
};
export default config;

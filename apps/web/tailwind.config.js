export default {
    content: ["./index.html", "./src/**/*.{ts,tsx}"],
    theme: {
        extend: {
            colors: {
                kitchen: {
                    bg: "#020617",
                    panel: "#0f172a",
                    success: "#16a34a",
                    warning: "#eab308",
                    danger: "#dc2626",
                },
            },
            boxShadow: {
                touch: "0 0 0 1px rgba(148, 163, 184, 0.12), 0 12px 24px rgba(15, 23, 42, 0.35)",
            },
        },
    },
    plugins: [],
};

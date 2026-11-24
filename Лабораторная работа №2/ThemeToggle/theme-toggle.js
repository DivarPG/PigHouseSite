class ThemeToggle extends HTMLElement {
    constructor() {
        super();
        this.root = document.documentElement;
        this.isDark = false;
    }

    connectedCallback() {
        const saved = localStorage.getItem('theme');
        if (saved === 'dark') {
            this.isDark = true;
        } else if (saved === 'light') {
            this.isDark = false;
        }

        this.applyTheme();
        this.render();

        const btn = this.querySelector('.theme-toggle-btn');
        if (btn) {
            btn.addEventListener('click', () => this.toggleTheme());
        }
    }

    toggleTheme() {
        this.isDark = !this.isDark;
        this.applyTheme();
        localStorage.setItem('theme', this.isDark ? 'dark' : 'light');
        this.updateIcon();
    }

    applyTheme() {
        if (this.isDark) {
            this.root.classList.add('dark-mode');
        } else {
            this.root.classList.remove('dark-mode');
        }
    }

    render() {
        this.innerHTML = `
            <button class="theme-toggle-btn" aria-label="Переключить тему">
                <span class="material-symbols-outlined">
                    ${this.isDark ? 'dark_mode' : 'light_mode'}
                </span>
            </button>
        `;
    }

    updateIcon() {
        const icon = this.querySelector('.material-symbols-outlined');
        if (icon) {
            icon.textContent = this.isDark ? 'dark_mode' : 'light_mode';
        }
    }
}

customElements.define('theme-toggle', ThemeToggle);
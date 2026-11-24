class AccordionItem extends HTMLElement {
    connectedCallback() {
        const titleSource = this.querySelector('.accordion-item-title') || this.querySelector(':scope > *');
        const bodyChildren = Array.from(this.childNodes).filter((node) => node !== titleSource);

        const details = document.createElement('details');
        details.classList.add('accordion-item');
        if (this.hasAttribute('open')) {
            details.open = true;
        }

        const summary = document.createElement('summary');
        summary.classList.add('accordion-header');

        const titleSpan = document.createElement('span');
        titleSpan.classList.add('accordion-title');
        if (titleSource) {
            titleSpan.appendChild(titleSource);
        } else {
            titleSpan.textContent = this.getAttribute('title') || 'Заголовок';
        }

        const icon = document.createElement('span');
        icon.classList.add('accordion-icon', 'material-symbols-outlined');
        icon.textContent = 'expand_more';

        summary.append(titleSpan, icon);

        const content = document.createElement('div');
        content.classList.add('accordion-content');
        bodyChildren.forEach((node) => content.appendChild(node));

        details.append(summary, content);

        this.appendChild(details);

        this._details = details;

        details.addEventListener('toggle', () => {
            this.dispatchEvent(new Event('toggle'));
        });
    }

    get open() {
        return this._details.open;
    }
    set open(value) {
        this._details.open = Boolean(value);
    }
}

class AccordionContainer extends HTMLElement {
    constructor() {
        super();
        this._singleOpen = true;
    }

    connectedCallback() {
        this._singleOpen = !this.hasAttribute('multiple');

        this.addEventListener('toggle', (e) => {
            if (!this._singleOpen) return;
            if (!e.target.open) return;

            const items = this.querySelectorAll('my-accordion-item');
            items.forEach((item) => {
                if (item !== e.target && item.open) {
                    item.open = false;
                }
            });
        });
    }
}

customElements.define('my-accordion-item', AccordionItem);
customElements.define('my-accordion', AccordionContainer);

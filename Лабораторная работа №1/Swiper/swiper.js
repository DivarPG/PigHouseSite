class SimpleCarousel extends HTMLElement {
    constructor() {
        super();
        this._currentIndex = 0;
        this._slideCount = 0;
    }

    connectedCallback() {
        this._slides = Array.from(this.children).filter(child => child.classList.contains('carousel-slide'));
        this._slideCount = this._slides.length;
        if (this._slideCount === 0) return;

        this._track = document.createElement('div');
        this._track.className = 'carousel-track';

        this._prevBtn = document.createElement('button');
        this._prevBtn.className = 'carousel-btn prev';
        this._prevBtn.setAttribute('aria-label', 'Предыдущий слайд');
        this._prevBtn.innerHTML = '<span class="material-symbols-outlined">chevron_left</span>';

        this._nextBtn = document.createElement('button');
        this._nextBtn.className = 'carousel-btn next';
        this._nextBtn.setAttribute('aria-label', 'Следующий слайд');
        this._nextBtn.innerHTML = '<span class="material-symbols-outlined">chevron_right</span>';

        this._pagination = document.createElement('div');
        this._pagination.className = 'carousel-pagination';

        // Перемещаем слайды в трек
        this._slides.forEach(slide => this._track.appendChild(slide));

        // Добавляем трек, кнопки и пагинацию в компонент
        this.appendChild(this._track);
        this.appendChild(this._prevBtn);
        this.appendChild(this._nextBtn);
        this.appendChild(this._pagination);

        this._renderPagination();

        this._prevBtn.addEventListener('click', () => this.prev());
        this._nextBtn.addEventListener('click', () => this.next());

        this._goTo(0);
    }

    _renderPagination() {
        this._pagination.innerHTML = '';
        for (let i = 0; i < this._slideCount; i++) {
            const dot = document.createElement('span');
            dot.classList.add('pagination-dot');
            dot.addEventListener('click', () => this._goTo(i));
            this._pagination.appendChild(dot);
        }
        this._updatePagination();
    }

    _updatePagination() {
        const dots = this._pagination.querySelectorAll('.pagination-dot');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === this._currentIndex);
        });
    }

    _goTo(index) {
        if (this._slideCount === 0) return;
        this._currentIndex = ((index % this._slideCount) + this._slideCount) % this._slideCount; // Циклический индекс
        this._track.style.transform = `translateX(-${this._currentIndex * 100}%)`;
        this._updatePagination();
    }

    next() {
        this._goTo(this._currentIndex + 1);
    }

    prev() {
        this._goTo(this._currentIndex - 1);
    }
}

customElements.define('simple-carousel', SimpleCarousel);
class LottoDisplay extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.colors = ['#ff7675', '#74b9ff', '#55efc4', '#ffeaa7', '#a29bfe', '#fd79a8'];
    }

    static get observedAttributes() {
        return ['numbers'];
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (name === 'numbers') {
            this.render(JSON.parse(newValue));
        }
    }

    render(numbers) {
        this.shadowRoot.innerHTML = '';
        const style = document.createElement('style');
        style.textContent = `
            .lotto-number {
                display: inline-flex;
                justify-content: center;
                align-items: center;
                width: 60px;
                height: 60px;
                border-radius: 50%;
                color: white;
                font-size: 1.5rem;
                font-weight: bold;
                margin: 0 8px;
                box-shadow: 0 4px 8px rgba(0,0,0,0.2);
                text-shadow: 0 1px 2px rgba(0,0,0,0.2);
            }
        `;
        this.shadowRoot.appendChild(style);

        numbers.forEach((number, index) => {
            const numberEl = document.createElement('div');
            numberEl.className = 'lotto-number';
            numberEl.textContent = number;
            numberEl.style.backgroundColor = this.colors[index % this.colors.length];
            this.shadowRoot.appendChild(numberEl);
        });
    }
}

customElements.define('lotto-display', LottoDisplay);

const generateBtn = document.getElementById('generate-btn');
const lottoDisplayContainer = document.getElementById('lotto-display-container');

generateBtn.addEventListener('click', () => {
    generateBtn.disabled = true;
    lottoDisplayContainer.innerHTML = '';
    const numbers = [];
    while (numbers.length < 6) {
        const randomNumber = Math.floor(Math.random() * 45) + 1;
        if (!numbers.includes(randomNumber)) {
            numbers.push(randomNumber);
        }
    }
    numbers.sort((a,b) => a-b);

    const lottoDisplay = document.createElement('lotto-display');
    lottoDisplay.setAttribute('numbers', JSON.stringify(numbers));
    lottoDisplayContainer.appendChild(lottoDisplay);

    setTimeout(() => {
        generateBtn.disabled = false;
    }, 1000); // Prevent spam clicking
});

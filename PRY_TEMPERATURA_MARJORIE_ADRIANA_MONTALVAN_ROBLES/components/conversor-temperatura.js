export class ConversorTemperatura extends HTMLElement {
    constructor() {
        super();
        const shadow = this.attachShadow({ mode: 'open' });
        
        const formato = this.getAttribute('formato') || 'C-F';

        shadow.innerHTML = `
            <link rel="stylesheet" href="./public/vendor/bootstrap/css/bootstrap.min.css">
            <div class="card p-3 shadow-sm">
                <div class="card-header mb-2 p-0 border-0">
                    <input
                        type="number"
                        class="form-control form-control-lg text-end fs-4 bg-light border-0 rounded-3 text-dark"
                        placeholder="Ingrese la temperatura"
                        id="input-temp"
                    />
                </div>
                <div class="mb-2">
                    <select id="select-formato" class="form-control">
                        <option value="C-F" ${formato === 'C-F' ? 'selected' : ''}>Celsius a Fahrenheit (C-F)</option>
                        <option value="F-C" ${formato === 'F-C' ? 'selected' : ''}>Fahrenheit a Celsius (F-C)</option>
                    </select>
                </div>
                <button id="convertir" class="btn btn-primary w-100 py-3 rounded-pill">Convertir</button>
                <div id="resultado" class="mt-3 alert alert-info text-center">Resultado: -</div>
            </div>
        `;

        this.inputTemp = shadow.getElementById('input-temp');
        this.selectFormato = shadow.getElementById('select-formato');
        this.resultado = shadow.getElementById('resultado');
        this.convertirButton = shadow.getElementById('convertir');

        this.convertirButton.addEventListener('click', () => this.convertirTemperatura());
    }

    convertirTemperatura() {
        const inputValue = parseFloat(this.inputTemp.value);
        if (isNaN(inputValue)) {
            this.resultado.textContent = "Por favor ingrese un valor válido";
            return;
        }

        let resultado = 0;
        const formato = this.selectFormato.value;

        if (formato === "C-F") {
            resultado = (inputValue * 9/5) + 32;  // Celsius a Fahrenheit
        } else if (formato === "F-C") {
            resultado = (inputValue - 32) * 5/9;  // Fahrenheit a Celsius
        }

        this.resultado.textContent = `Resultado: ${resultado.toFixed(2)}`;
    }
}

customElements.define('conversor-temperatura', ConversorTemperatura);

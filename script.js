// ===== CALCULATOR STATE =====
let currentDisplay = '0';
let previousValue = null;
let currentOperator = null;
let shouldResetDisplay = false;
let history = [];

// ===== TAB SWITCHING =====
function switchMainTab(tabName) {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.classList.remove('active'));

    // Show selected section
    const targetSection = document.getElementById('tab-' + tabName);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    // Update tab buttons
    const tabs = document.querySelectorAll('.main-tabs .tab');
    tabs.forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
}

function switchMonBazouTab(tabName) {
    // Hide all subsections
    const subsections = document.querySelectorAll('.subsection');
    subsections.forEach(sub => sub.classList.remove('active'));

    // Show selected subsection
    const targetSub = document.getElementById('subtab-' + tabName);
    if (targetSub) {
        targetSub.classList.add('active');
    }

    // Update sub-tab buttons
    const tabs = document.querySelectorAll('.sub-tabs .tab');
    tabs.forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
}

// ===== CALCULATOR FUNCTIONS =====
function updateDisplay() {
    const display = document.getElementById('calc-display');
    display.textContent = currentDisplay;
}

function appendNumber(num) {
    if (shouldResetDisplay) {
        currentDisplay = num;
        shouldResetDisplay = false;
    } else {
        if (currentDisplay === '0' && num !== '.') {
            currentDisplay = num;
        } else if (num === '.' && currentDisplay.includes('.')) {
            return;
        } else {
            currentDisplay += num;
        }
    }
    updateDisplay();
}

function setOperator(op) {
    if (currentOperator !== null && !shouldResetDisplay) {
        calculate();
    }
    previousValue = parseFloat(currentDisplay);
    currentOperator = op;
    shouldResetDisplay = true;
}

function calculate() {
    if (currentOperator === null || previousValue === null) return;

    const current = parseFloat(currentDisplay);
    let result;

    switch (currentOperator) {
        case '+':
            result = previousValue + current;
            break;
        case '-':
            result = previousValue - current;
            break;
        case '×':
            result = previousValue * current;
            break;
        case '÷':
            if (current === 0) {
                currentDisplay = 'Error';
                updateDisplay();
                resetCalculator();
                return;
            }
            result = previousValue / current;
            break;
        default:
            return;
    }

    // Add to history
    const historyEntry = `${previousValue} ${currentOperator} ${current} = ${result}`;
    addToHistory(historyEntry);

    currentDisplay = result.toString();
    currentOperator = null;
    previousValue = null;
    shouldResetDisplay = true;
    updateDisplay();
}

function clearAll() {
    currentDisplay = '0';
    previousValue = null;
    currentOperator = null;
    shouldResetDisplay = false;
    updateDisplay();
}

function clearEntry() {
    currentDisplay = '0';
    updateDisplay();
}

function backspace() {
    if (currentDisplay.length > 1) {
        currentDisplay = currentDisplay.slice(0, -1);
    } else {
        currentDisplay = '0';
    }
    updateDisplay();
}

function resetCalculator() {
    setTimeout(() => {
        currentDisplay = '0';
        previousValue = null;
        currentOperator = null;
        shouldResetDisplay = false;
        updateDisplay();
    }, 1500);
}

// ===== HISTORY FUNCTIONS =====
function addToHistory(entry) {
    history.unshift(entry);
    if (history.length > 10) {
        history.pop();
    }
    displayHistory();
}

function displayHistory() {
    const historyList = document.getElementById('calc-history');
    historyList.innerHTML = '';

    history.forEach(entry => {
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';
        historyItem.textContent = entry;
        historyItem.onclick = function() {
            const resultMatch = entry.match(/= (.+)$/);
            if (resultMatch) {
                currentDisplay = resultMatch[1];
                updateDisplay();
            }
        };
        historyList.appendChild(historyItem);
    });
}

function clearHistory() {
    history = [];
    displayHistory();
}

// ===== RATIO CALCULATOR =====
function calculateRatio() {
    const a = parseFloat(document.getElementById('ratio-a').value) || 1;
    const b = parseFloat(document.getElementById('ratio-b').value) || 1;

    // Clear both result fields
    document.getElementById('ratio-result-a').value = '';
    document.getElementById('ratio-result-b').value = '';

    // Update conversion units
    const unitFrom = document.getElementById('convert-unit-from').value;
    const unitTo = document.getElementById('convert-unit-to').value;
    document.getElementById('convert-need-unit').value = unitTo;

    // Recalculate if values exist
    calculateRatioFromA();
    calculateRatioFromB();
    calculateConversion();
    calculateNeeded();
}

function calculateRatioFromA() {
    const a = parseFloat(document.getElementById('ratio-a').value) || 1;
    const b = parseFloat(document.getElementById('ratio-b').value) || 1;
    const valueA = parseFloat(document.getElementById('ratio-value-a').value);

    if (!isNaN(valueA)) {
        const resultB = (valueA * b) / a;
        document.getElementById('ratio-result-b').value = resultB.toFixed(2);
    } else {
        document.getElementById('ratio-result-b').value = '';
    }
}

function calculateRatioFromB() {
    const a = parseFloat(document.getElementById('ratio-a').value) || 1;
    const b = parseFloat(document.getElementById('ratio-b').value) || 1;
    const valueB = parseFloat(document.getElementById('ratio-value-b').value);

    if (!isNaN(valueB)) {
        const resultA = (valueB * a) / b;
        document.getElementById('ratio-result-a').value = resultA.toFixed(2);
    } else {
        document.getElementById('ratio-result-a').value = '';
    }
}

// ===== CONVERSION CALCULATOR =====
function calculateConversion() {
    const has = parseFloat(document.getElementById('convert-has').value) || 0;
    const ratioFrom = parseFloat(document.getElementById('convert-ratio-from').value) || 1;
    const ratioTo = parseFloat(document.getElementById('convert-ratio-to').value) || 1;
    const unitTo = document.getElementById('convert-unit-to').value;

    const result = (has / ratioFrom) * ratioTo;
    document.getElementById('convert-result').textContent = `${result.toFixed(2)} ${unitTo}`;

    // Update "need unit" field
    document.getElementById('convert-need-unit').value = unitTo;

    // Recalculate needed if value exists
    calculateNeeded();
}

function calculateNeeded() {
    const need = parseFloat(document.getElementById('convert-need').value);
    const ratioFrom = parseFloat(document.getElementById('convert-ratio-from').value) || 1;
    const ratioTo = parseFloat(document.getElementById('convert-ratio-to').value) || 1;
    const unitFrom = document.getElementById('convert-unit-from').value;

    if (!isNaN(need)) {
        const needed = (need / ratioTo) * ratioFrom;
        document.getElementById('convert-need-result').textContent = `${needed.toFixed(2)} ${unitFrom}`;
    } else {
        document.getElementById('convert-need-result').textContent = '0';
    }
}

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', function() {
    updateDisplay();
    calculateRatio();
});

// ===== FS22 PROFIT CALCULATOR =====
const cropDefaults = {
    wheat: { price: 500, seeds: 500, fertilizer: 800, fuel: 300, other: 200 },
    corn: { price: 450, seeds: 600, fertilizer: 900, fuel: 350, other: 250 },
    canola: { price: 650, seeds: 400, fertilizer: 700, fuel: 280, other: 180 },
    sunflower: { price: 600, seeds: 450, fertilizer: 750, fuel: 300, other: 200 },
    soybean: { price: 550, seeds: 500, fertilizer: 800, fuel: 320, other: 220 },
    sugarbeet: { price: 800, seeds: 700, fertilizer: 1000, fuel: 400, other: 300 }
};

function loadCropDefaults() {
    const crop = document.getElementById('fs22-crop').value;
    if (crop === 'custom') return;

    const defaults = cropDefaults[crop];
    document.getElementById('fs22-price').value = defaults.price;
    document.getElementById('fs22-seeds').value = defaults.seeds;
    document.getElementById('fs22-fertilizer').value = defaults.fertilizer;
    document.getElementById('fs22-fuel').value = defaults.fuel;
    document.getElementById('fs22-other').value = defaults.other;

    calculateFS22();
}

function calculateFS22() {
    const harvest = parseFloat(document.getElementById('fs22-harvest').value) || 0;
    const price = parseFloat(document.getElementById('fs22-price').value) || 0;

    const seeds = parseFloat(document.getElementById('fs22-seeds').value) || 0;
    const fertilizer = parseFloat(document.getElementById('fs22-fertilizer').value) || 0;
    const fuel = parseFloat(document.getElementById('fs22-fuel').value) || 0;
    const other = parseFloat(document.getElementById('fs22-other').value) || 0;

    const income = (harvest / 1000) * price;
    const costs = seeds + fertilizer + fuel + other;
    const profit = income - costs;
    const margin = income > 0 ? ((profit / income) * 100) : 0;

    document.getElementById('fs22-income').textContent = `${income.toFixed(0)} €`;
    document.getElementById('fs22-costs').textContent = `${costs.toFixed(0)} €`;
    document.getElementById('fs22-profit').textContent = `${profit.toFixed(0)} €`;
    document.getElementById('fs22-margin').textContent = `${margin.toFixed(1)}%`;
}

// ===== PRODUCTION VS SELL CALCULATOR =====
const productionData = {
    fruit: {
        materials: {
            apples: { name: 'jablká', price: 5 },
            grapes: { name: 'hrozno', price: 8 },
            strawberries: { name: 'jahody', price: 12 }
        },
        products: {
            juice: { name: 'Džús', ratio: 10, price: 80 },
            compote: { name: 'Kompót', ratio: 8, price: 70 },
            cider: { name: 'Cidér', ratio: 12, price: 100 }
        }
    },
    milk: {
        materials: {
            milk: { name: 'mlieko', price: 2 }
        },
        products: {
            cheese: { name: 'Syr', ratio: 5, price: 15 },
            yogurt: { name: 'Jogurt', ratio: 2, price: 6 },
            butter: { name: 'Maslo', ratio: 10, price: 25 }
        }
    },
    crops: {
        materials: {
            wheat: { name: 'pšenica', price: 3 },
            corn: { name: 'kukurica', price: 4 }
        },
        products: {
            flour: { name: 'Múka', ratio: 2, price: 8 },
            bread: { name: 'Chlieb', ratio: 5, price: 15 }
        }
    }
};

function loadProductionCategory() {
    const category = document.getElementById('prod-category').value;
    const materialSelect = document.getElementById('prod-material');
    const productSelect = document.getElementById('prod-product');

    materialSelect.innerHTML = '';
    productSelect.innerHTML = '';

    const data = productionData[category];

    for (let key in data.materials) {
        const option = document.createElement('option');
        option.value = key;
        option.textContent = data.materials[key].name;
        materialSelect.appendChild(option);
    }

    for (let key in data.products) {
        const option = document.createElement('option');
        option.value = key;
        option.textContent = data.products[key].name;
        productSelect.appendChild(option);
    }

    loadProductionMaterial();
}

function loadProductionMaterial() {
    const category = document.getElementById('prod-category').value;
    const material = document.getElementById('prod-material').value;
    const data = productionData[category].materials[material];

    document.getElementById('prod-price').value = data.price;
    loadProductDefaults();
}

function loadProductDefaults() {
    const category = document.getElementById('prod-category').value;
    const product = document.getElementById('prod-product').value;
    const data = productionData[category].products[product];

    document.getElementById('prod-ratio-in').value = data.ratio;
    document.getElementById('prod-product-price').value = data.price;

    calculateProduction();
}

function calculateProduction() {
    const amount = parseFloat(document.getElementById('prod-amount').value) || 0;
    const price = parseFloat(document.getElementById('prod-price').value) || 0;
    const ratioIn = parseFloat(document.getElementById('prod-ratio-in').value) || 1;
    const ratioOut = parseFloat(document.getElementById('prod-ratio-out').value) || 1;
    const productPrice = parseFloat(document.getElementById('prod-product-price').value) || 0;

    const sellRaw = amount * price;
    const makes = (amount / ratioIn) * ratioOut;
    const sellProduct = makes * productPrice;
    const difference = sellProduct - sellRaw;

    document.getElementById('prod-sell-raw').textContent = `${sellRaw.toFixed(0)} €`;
    document.getElementById('prod-makes').textContent = `${makes.toFixed(1)} ks`;
    document.getElementById('prod-sell-product').textContent = `${sellProduct.toFixed(0)} €`;
    document.getElementById('prod-difference').textContent = `${difference >= 0 ? '+' : ''}${difference.toFixed(0)} €`;

    const conclusionLabel = document.getElementById('prod-conclusion-label');
    const tip = document.getElementById('prod-tip');

    if (difference > 0) {
        conclusionLabel.textContent = 'VÝHODA: VÝROBA';
        tip.innerHTML = '<strong>Oplatí sa vyrobiť produkt!</strong> Získaš viac peňazí.';
    } else if (difference < 0) {
        conclusionLabel.textContent = 'VÝHODA: PREDAJ';
        tip.innerHTML = '<strong>Oplatí sa predať surovinu!</strong> Výroba nie je výhodná.';
    } else {
        conclusionLabel.textContent = 'ROVNAKÉ';
        tip.innerHTML = '<strong>Je to jedno.</strong> Zisk je rovnaký.';
    }
}

// ===== MON BAZOU - SYRUP =====
function calcSyrup() {
    const barrels = parseInt(document.getElementById('s-barrels').value) || 0;
    const days = parseInt(document.getElementById('s-days').value) || 0;

    const totalBarrels = barrels * days;

    // Príjem z predaja barelov (jednorazovo)
    const saleIncome = totalBarrels * 200;
    
    // Týždenné bonusy (každá nedeľa +$200 za každý predaný barrel, celkom 5 týždňov)
    const weeklyBonuses = totalBarrels * 200 * 5;
    
    const totalIncome = saleIncome + weeklyBonuses;

    let breakdownHTML = '<h3>Rozpad príjmov</h3>';
    
    // Predaj barelov
    breakdownHTML += `
        <div class="week-row">
            <span class="wlabel">Predaj barelov (${totalBarrels} × $200)</span>
            <span class="wval">$${saleIncome.toFixed(0)}</span>
        </div>
    `;

    // Týždenné bonusy
    breakdownHTML += `
        <div class="week-row">
            <span class="wlabel">Bonusy za 5 týždňov (${totalBarrels} × $200 × 5)</span>
            <span class="wval">$${weeklyBonuses.toFixed(0)}</span>
        </div>
    `;

    // Celkový príjem
    breakdownHTML += `
        <div class="week-row total">
            <span class="wlabel">CELKOVÝ PRÍJEM</span>
            <span class="wval">$${totalIncome.toFixed(0)}</span>
        </div>
    `;

    const resultsHTML = `
        <div class="result-box">
            <div class="label">Predaných barelov celkom</div>
            <div class="value">${totalBarrels}</div>
        </div>
        <div class="result-box">
            <div class="label">Príjem za barrel</div>
            <div class="value">$1,200</div>
        </div>
        <div class="result-box highlight">
            <div class="label">Celkový príjem</div>
            <div class="value">$${totalIncome.toFixed(0)}</div>
        </div>
    `;

    document.getElementById('syrup-results').innerHTML = resultsHTML;
    document.getElementById('syrup-breakdown').innerHTML = breakdownHTML;
}
// ===== MON BAZOU - WINE =====
function calcWine() {
    const kegs = parseInt(document.getElementById('w-kegs').value) || 0;
    const bottles = parseInt(document.getElementById('w-bottles').value) || 12;

    const totalBottles = kegs * bottles;
    const totalIncome = totalBottles * 60;

    const resultsHTML = `
        <div class="result-box">
            <div class="label">Celkový počet fliaš</div>
            <div class="value">${totalBottles}</div>
        </div>
        <div class="result-box highlight">
            <div class="label">Celkový príjem</div>
            <div class="value">$${totalIncome.toFixed(0)}</div>
        </div>
    `;

    document.getElementById('wine-results').innerHTML = resultsHTML;
}

// ===== MON BAZOU - BLACK MARKET =====
function calcBlackMarket() {
    const barrels = parseInt(document.getElementById('bm-barrels').value) || 0;
    const barrelCost = parseInt(document.getElementById('bm-barrel-cost').value) || 200;

    const income = barrels * 2000;
    const costs = barrels * barrelCost;
    const profit = income - costs;

    const resultsHTML = `
        <div class="result-box">
            <div class="label">Príjem (predaj)</div>
            <div class="value">$${income.toFixed(0)}</div>
        </div>
        <div class="result-box">
            <div class="label">Náklady (nové barely)</div>
            <div class="value">$${costs.toFixed(0)}</div>
        </div>
        <div class="result-box highlight">
            <div class="label">Čistý zisk</div>
            <div class="value">$${profit.toFixed(0)}</div>
        </div>
    `;

    document.getElementById('bm-results').innerHTML = resultsHTML;
}
/**
 * ====================================================================
 * Scientific Calculator - Logic & Engine
 * Built with vanilla JavaScript, structured for clarity and ease of learning.
 * ====================================================================
 */

// --- 1. STATE VARIABLES ---
let currentExpression = ""; // Expression being built on display
let expressionHistory = ""; // Previous expression shown in preview
let lastAnswer = 0;         // Value stored from previous calculation (Ans)
let angleMode = "DEG";       // "DEG" (Degrees) or "RAD" (Radians)
let isEvaluated = false;     // Flag to check if '=' was just clicked
let calculationHistory = []; // List of past calculations { expression, result }

// --- 2. DOM ELEMENT REFERENCES ---
const mainDisplay = document.getElementById("main-display");
const previewDisplay = document.getElementById("expression-preview");
const modeIndicator = document.getElementById("mode-indicator");
const angleModeBtn = document.getElementById("angle-mode-btn");
const angleModeText = document.getElementById("angle-mode-text");
const btnClear = document.getElementById("btn-clear");
const btnDel = document.getElementById("btn-del");
const btnEquals = document.getElementById("btn-equals");

// History elements
const historyPanel = document.getElementById("history-panel");
const historyToggleBtn = document.getElementById("history-toggle-btn");
const closeHistoryBtn = document.getElementById("close-history-btn");
const clearHistoryBtn = document.getElementById("clear-history-btn");
const historyList = document.getElementById("history-list");

// --- 3. INITIALIZATION ---
function init() {
    // Load history from localStorage if available
    const saved = localStorage.getItem("scientific_calc_history");
    if (saved) {
        try {
            calculationHistory = JSON.parse(saved);
            renderHistoryList();
        } catch (e) {
            calculationHistory = [];
        }
    }
    updateDisplay();
    attachEventListeners();
}

// --- 4. DISPLAY UPDATE FUNCTION ---
function updateDisplay() {
    if (currentExpression === "") {
        mainDisplay.value = "0";
    } else {
        mainDisplay.value = currentExpression;
    }
    previewDisplay.textContent = expressionHistory;

    // Adjust font size dynamically if expression gets very long
    if (mainDisplay.value.length > 16) {
        mainDisplay.style.fontSize = "20px";
    } else if (mainDisplay.value.length > 11) {
        mainDisplay.style.fontSize = "26px";
    } else {
        mainDisplay.style.fontSize = "32px";
    }
}

// --- 5. INPUT HANDLING ---

/**
 * Appends a number, constant, or bracket to the expression
 */
function appendValue(val) {
    // If last action was evaluation and user types a number/bracket, start fresh
    if (isEvaluated) {
        if (!isOperator(val)) {
            currentExpression = "";
        }
        isEvaluated = false;
    }

    // Prevent consecutive invalid decimals (e.g. "3.5.2")
    if (val === ".") {
        const parts = currentExpression.split(/[\+\−\×\÷\^\(\)]/);
        const lastPart = parts[parts.length - 1];
        if (lastPart.includes(".")) return;
    }

    currentExpression += val;
    updateDisplay();
}

/**
 * Appends an arithmetic operator (+, −, ×, ÷, ^)
 */
function appendOperator(op) {
    if (isEvaluated) {
        isEvaluated = false;
    }

    if (currentExpression === "") {
        // If empty and minus is clicked, allow negative number
        if (op === "−") {
            currentExpression = "−";
            updateDisplay();
        }
        return;
    }

    const lastChar = currentExpression.slice(-1);

    // If last character is already an operator, replace it
    if (isOperator(lastChar)) {
        currentExpression = currentExpression.slice(0, -1) + op;
    } else {
        currentExpression += op;
    }
    updateDisplay();
}

/**
 * Appends scientific function with opening bracket (e.g., sin(, cos()
 */
function appendFunction(funcName) {
    if (isEvaluated) {
        currentExpression = "";
        isEvaluated = false;
    }

    switch (funcName) {
        case "sin":
        case "cos":
        case "tan":
        case "log":
        case "ln":
            currentExpression += funcName + "(";
            break;
        case "sqrt":
            currentExpression += "√(";
            break;
        case "square":
            currentExpression += "^(2)";
            break;
        case "power":
            currentExpression += "^";
            break;
        case "reciprocal":
            currentExpression += "^(-1)";
            break;
        case "factorial":
            currentExpression += "!";
            break;
        case "ans":
            currentExpression += "Ans";
            break;
        case "toggle-sign":
            toggleSign();
            return;
        default:
            break;
    }
    updateDisplay();
}

/**
 * Checks if a character is an operator
 */
function isOperator(char) {
    return ["+", "−", "×", "÷", "^", "%"].includes(char);
}

/**
 * Toggles the sign (positive/negative) of the current number
 */
function toggleSign() {
    if (currentExpression === "" || currentExpression === "0") return;

    // Match the last number or parenthesis in the expression
    const regex = /([−\-]?\d+\.?\d*)$/;
    const match = currentExpression.match(regex);

    if (match) {
        const num = match[0];
        if (num.startsWith("−") || num.startsWith("-")) {
            const positive = num.replace(/^[−\-]/, "");
            currentExpression = currentExpression.slice(0, -num.length) + positive;
        } else {
            currentExpression = currentExpression.slice(0, -num.length) + "−" + num;
        }
        updateDisplay();
    }
}

/**
 * Delete last character (DEL)
 */
function deleteLast() {
    if (isEvaluated) {
        clearAll();
        return;
    }
    // If deleting function like "sin(", remove full function name
    const funcMatch = currentExpression.match(/(sin\(|cos\(|tan\(|log\(|ln\(|√\()$/);
    if (funcMatch) {
        currentExpression = currentExpression.slice(0, -funcMatch[0].length);
    } else if (currentExpression.endsWith("Ans")) {
        currentExpression = currentExpression.slice(0, -3);
    } else {
        currentExpression = currentExpression.slice(0, -1);
    }
    updateDisplay();
}

/**
 * Clear everything (AC)
 */
function clearAll() {
    currentExpression = "";
    expressionHistory = "";
    isEvaluated = false;
    updateDisplay();
}

// --- 6. SCIENTIFIC MATH EVALUATION ENGINE ---

/**
 * Calculates the factorial of an integer n!
 */
function factorial(n) {
    if (n < 0 || !Number.isInteger(n)) return NaN;
    if (n === 0 || n === 1) return 1;
    if (n > 170) return Infinity; // Prevent overflow
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

/**
 * Sanitizes and calculates the math expression
 */
function calculate() {
    if (currentExpression === "") return;

    let expr = currentExpression;
    expressionHistory = currentExpression + " =";

    try {
        // Auto-close missing unclosed parentheses
        const openBrackets = (expr.match(/\(/g) || []).length;
        const closeBrackets = (expr.match(/\)/g) || []).length;
        if (openBrackets > closeBrackets) {
            expr += ")".repeat(openBrackets - closeBrackets);
        }

        // 1. Replace constants
        expr = expr.replace(/π/g, `(${Math.PI})`);
        expr = expr.replace(/e/g, `(${Math.E})`);
        expr = expr.replace(/Ans/g, `(${lastAnswer})`);

        // 2. Replace visual operators with standard JS math operators
        expr = expr.replace(/×/g, "*");
        expr = expr.replace(/÷/g, "/");
        expr = expr.replace(/−/g, "-");

        // 3. Handle Factorial: e.g. 5! or (3+2)!
        expr = expr.replace(/(\d+)!/g, (match, n) => {
            return factorial(parseInt(n, 10));
        });

        // 4. Handle Square Root: √(x) -> Math.sqrt(x)
        expr = expr.replace(/√\(/g, "Math.sqrt(");

        // 5. Handle Logarithms:
        // log(x) is base 10 -> Math.log10(x)
        // ln(x) is natural log -> Math.log(x)
        expr = expr.replace(/log\(/g, "Math.log10(");
        expr = expr.replace(/ln\(/g, "Math.log(");

        // 6. Handle Trigonometry (Degree vs Radian conversion):
        // If DEG mode is active, wrap angle x with (x * Math.PI / 180)
        if (angleMode === "DEG") {
            expr = expr.replace(/sin\(/g, "calcSinDeg(");
            expr = expr.replace(/cos\(/g, "calcCosDeg(");
            expr = expr.replace(/tan\(/g, "calcTanDeg(");
        } else {
            expr = expr.replace(/sin\(/g, "Math.sin(");
            expr = expr.replace(/cos\(/g, "Math.cos(");
            expr = expr.replace(/tan\(/g, "Math.tan(");
        }

        // 7. Handle Power: a^b -> Math.pow(a, b) or ** operator
        expr = expr.replace(/\^/g, "**");

        // 8. Handle Percentage: e.g. 50% -> (50/100)
        expr = expr.replace(/(\d+(\.\d+)?)%/g, "($1/100)");

        // 9. Evaluate safely
        // Expose safe math helper functions in scope
        const calcSinDeg = (deg) => {
            const rad = (deg % 360) * (Math.PI / 180);
            const val = Math.sin(rad);
            return Math.abs(val) < 1e-12 ? 0 : val;
        };
        const calcCosDeg = (deg) => {
            const normalized = ((deg % 360) + 360) % 360;
            if (normalized === 90 || normalized === 270) return 0;
            const rad = deg * (Math.PI / 180);
            const val = Math.cos(rad);
            return Math.abs(val) < 1e-12 ? 0 : val;
        };
        const calcTanDeg = (deg) => {
            const normalized = ((deg % 360) + 360) % 360;
            if (normalized === 90 || normalized === 270) {
                throw new Error("Undefined (tan 90°)");
            }
            const rad = deg * (Math.PI / 180);
            const val = Math.tan(rad);
            return Math.abs(val) < 1e-12 ? 0 : val;
        };

        // Check for direct division by 0
        if (/\/\s*0(?![.\d])/.test(expr)) {
            throw new Error("Cannot divide by 0");
        }

        // Safe Function constructor evaluation instead of raw eval
        const evaluateFn = new Function(
            "calcSinDeg", "calcCosDeg", "calcTanDeg", "Math",
            `"use strict"; return (${expr});`
        );

        let result = evaluateFn(calcSinDeg, calcCosDeg, calcTanDeg, Math);

        // Check for NaN or Infinite
        if (Number.isNaN(result)) {
            throw new Error("Invalid Input");
        }
        if (!Number.isFinite(result)) {
            throw new Error("Value out of range");
        }

        // Clean up floating point precision issues (e.g., 0.1 + 0.2 = 0.30000000000000004 -> 0.3)
        result = cleanPrecision(result);

        // Save to History
        addToHistory(currentExpression, result);

        lastAnswer = result;
        currentExpression = String(result);
        isEvaluated = true;
    } catch (err) {
        currentExpression = err.message.includes("Undefined") || err.message.includes("divide")
            ? err.message
            : "Error";
        isEvaluated = true;
    }

    updateDisplay();
}

/**
 * Rounds tiny floating point inaccuracies while preserving scientific precision
 */
function cleanPrecision(num) {
    if (typeof num !== "number") return num;
    // Round to 10 decimal places to eliminate standard JS IEEE-754 precision artifacts
    return parseFloat(num.toFixed(10));
}

// --- 7. DEGREE / RADIAN MODE TOGGLE ---
function toggleAngleMode() {
    if (angleMode === "DEG") {
        angleMode = "RAD";
        angleModeText.textContent = "RAD";
        modeIndicator.textContent = "RAD";
    } else {
        angleMode = "DEG";
        angleModeText.textContent = "DEG";
        modeIndicator.textContent = "DEG";
    }
}

// --- 8. CALCULATION HISTORY ---
function addToHistory(expr, result) {
    calculationHistory.unshift({ expr, result });
    // Keep maximum 20 entries
    if (calculationHistory.length > 20) {
        calculationHistory.pop();
    }
    // Save to localStorage
    localStorage.setItem("scientific_calc_history", JSON.stringify(calculationHistory));
    renderHistoryList();
}

function renderHistoryList() {
    if (!historyList) return;

    if (calculationHistory.length === 0) {
        historyList.innerHTML = '<div class="empty-history">No calculations yet</div>';
        return;
    }

    historyList.innerHTML = calculationHistory.map((item, index) => `
        <div class="history-item" data-index="${index}" title="Click to use this result">
            <div class="history-expr">${escapeHtml(item.expr)} =</div>
            <div class="history-res">${item.result}</div>
        </div>
    `).join("");

    // Add click event to each history item to recall result
    document.querySelectorAll(".history-item").forEach(item => {
        item.addEventListener("click", () => {
            const idx = parseInt(item.getAttribute("data-index"), 10);
            if (calculationHistory[idx]) {
                currentExpression = String(calculationHistory[idx].result);
                isEvaluated = true;
                updateDisplay();
                historyPanel.classList.remove("open");
            }
        });
    });
}

function clearHistory() {
    calculationHistory = [];
    localStorage.removeItem("scientific_calc_history");
    renderHistoryList();
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

// --- 9. EVENT LISTENERS ---
function attachEventListeners() {
    // Mode toggle
    angleModeBtn.addEventListener("click", toggleAngleMode);

    // Clear and Delete
    btnClear.addEventListener("click", clearAll);
    btnDel.addEventListener("click", deleteLast);
    btnEquals.addEventListener("click", calculate);

    // Number & Operator buttons via Event Delegation
    document.querySelector(".keypad-grid").addEventListener("click", (e) => {
        const btn = e.target.closest("button");
        if (!btn) return;

        // Button active click effect
        btn.classList.add("btn-active");
        setTimeout(() => btn.classList.remove("btn-active"), 120);

        const val = btn.getAttribute("data-value");
        const action = btn.getAttribute("data-action");

        if (val) {
            if (isOperator(val)) {
                appendOperator(val);
            } else {
                appendValue(val);
            }
        } else if (action) {
            if (action === "percent") {
                appendOperator("%");
            } else {
                appendFunction(action);
            }
        }
    });

    // History panel toggling
    historyToggleBtn.addEventListener("click", () => {
        historyPanel.classList.toggle("open");
    });

    closeHistoryBtn.addEventListener("click", () => {
        historyPanel.classList.remove("open");
    });

    clearHistoryBtn.addEventListener("click", clearHistory);

    // --- 10. KEYBOARD SUPPORT ---
    window.addEventListener("keydown", (e) => {
        // Prevent default action for specific calculator keys
        if (["Enter", "Backspace", "Escape", "/"].includes(e.key)) {
            e.preventDefault();
        }

        if (e.key >= "0" && e.key <= "9") {
            appendValue(e.key);
        } else if (e.key === ".") {
            appendValue(".");
        } else if (e.key === "+" || e.key === "-") {
            appendOperator(e.key === "-" ? "−" : "+");
        } else if (e.key === "*") {
            appendOperator("×");
        } else if (e.key === "/") {
            appendOperator("÷");
        } else if (e.key === "^") {
            appendOperator("^");
        } else if (e.key === "%") {
            appendOperator("%");
        } else if (e.key === "(" || e.key === ")") {
            appendValue(e.key);
        } else if (e.key === "Enter" || e.key === "=") {
            calculate();
        } else if (e.key === "Backspace") {
            deleteLast();
        } else if (e.key === "Escape" || e.key.toLowerCase() === "c") {
            clearAll();
        } else if (e.key.toLowerCase() === "s") {
            appendFunction("sin");
        } else if (e.key.toLowerCase() === "t") {
            appendFunction("tan");
        } else if (e.key.toLowerCase() === "l") {
            appendFunction("log");
        }
    });
}

// Start application when DOM is ready
document.addEventListener("DOMContentLoaded", init);

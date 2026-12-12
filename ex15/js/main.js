(function () {
  "use strict";

  const exprEl = document.getElementById("calc-expression");
  const resultEl = document.getElementById("calc-result");
  const keypad = document.querySelector(".calc-keypad");

  let expression = "12 + 8 * 3";
  let justEvaluated = true;

  function formatExpression(raw) {
    return raw
      .replace(/\*/g, " × ")
      .replace(/\//g, " ÷ ")
      .replace(/\+/g, " + ")
      .replace(/-/g, " − ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function safeEvaluate(raw) {
    const cleaned = raw.replace(/\s+/g, "").replace(/%/g, "/100");
    if (!cleaned) return "0";
    if (!/^[0-9+\-*/().]+$/.test(cleaned)) {
      throw new Error("Biểu thức không hợp lệ");
    }
    const fn = new Function('"use strict"; return (' + cleaned + ");");
    const value = fn();
    if (typeof value !== "number" || !Number.isFinite(value)) {
      throw new Error("Lỗi phép tính");
    }
    return String(Math.round(value * 1e10) / 1e10);
  }

  function updateDisplay(resultText) {
    exprEl.textContent = formatExpression(expression) || "0";
    if (resultText !== undefined) {
      resultEl.textContent = resultText;
    }
  }

  function appendValue(val) {
    const isOp = "+-*/%".includes(val);
    if (justEvaluated) {
      if (isOp) {
        expression = resultEl.textContent === "Lỗi" ? "0" : resultEl.textContent;
      } else {
        expression = "";
      }
      justEvaluated = false;
    }
    expression += val;
    updateDisplay(expression);
  }

  function toggleParenthesis() {
    if (justEvaluated) {
      expression = "";
      justEvaluated = false;
    }
    const openCount = (expression.match(/\(/g) || []).length;
    const closeCount = (expression.match(/\)/g) || []).length;
    const lastChar = expression.slice(-1);
    if (openCount > closeCount && /[0-9)]/.test(lastChar)) {
      expression += ")";
    } else {
      if (/[0-9)]/.test(lastChar)) {
        expression += "*(";
      } else {
        expression += "(";
      }
    }
    updateDisplay(expression);
  }

  function clearAll() {
    expression = "";
    justEvaluated = false;
    exprEl.textContent = "";
    resultEl.textContent = "0";
  }

  function evaluateNow() {
    if (!expression.trim()) return;
    try {
      const answer = safeEvaluate(expression);
      updateDisplay(answer);
      justEvaluated = true;
    } catch (_err) {
      resultEl.textContent = "Lỗi";
      justEvaluated = true;
    }
  }

  keypad.addEventListener("click", function (event) {
    const btn = event.target.closest("button");
    if (!btn) return;
    const action = btn.dataset.action;
    const value = btn.dataset.value;

    if (action === "clear") {
      clearAll();
    } else if (action === "paren") {
      toggleParenthesis();
    } else if (action === "equals") {
      evaluateNow();
    } else if (value) {
      appendValue(value);
    }
  });

  document.addEventListener("keydown", function (event) {
    if (/^[0-9.+\-*/%()]$/.test(event.key)) {
      appendValue(event.key);
    } else if (event.key === "Enter" || event.key === "=") {
      event.preventDefault();
      evaluateNow();
    } else if (event.key === "Escape" || event.key === "c" || event.key === "C") {
      clearAll();
    } else if (event.key === "Backspace") {
      if (!justEvaluated && expression.length > 0) {
        expression = expression.slice(0, -1);
        updateDisplay(expression || "0");
      }
    }
  });
})();

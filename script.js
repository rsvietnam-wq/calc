document.addEventListener('DOMContentLoaded', function() {
    const display = document.getElementById('display');
    const keys = document.querySelectorAll('button');
    
    let currentInput = '';
    let currentOperation = null;
    let previousInput = '';
    
    // Thêm sự kiện click cho tất cả các nút
    keys.forEach(key => {
        key.addEventListener('click', function() {
            const keyValue = this.textContent;
            
            // Xử lý khi nhấn số
            if (this.classList.contains('key-number')) {
                currentInput += keyValue;
                updateDisplay();
            }
            
            // Xử lý khi nhấn dấu thập phân
            if (this.id === 'decimal') {
                if (!currentInput.includes('.')) {
                    currentInput += keyValue;
                    updateDisplay();
                }
            }
            
            // Xử lý khi nhấn phím xóa tất cả
            if (this.id === 'clear') {
                clear();
            }
            
            // Xử lý khi nhấn phím backspace
            if (this.id === 'backspace') {
                if (currentInput.length > 0) {
                    currentInput = currentInput.slice(0, -1);
                    updateDisplay();
                }
            }
            
            // Xử lý khi nhấn các phép toán
            if (this.classList.contains('key-operator') && this.id !== 'backspace') {
                if (currentInput !== '') {
                    if (previousInput !== '') {
                        calculate();
                    } else {
                        previousInput = currentInput;
                        currentInput = '';
                    }
                }
                
                switch(this.id) {
                    case 'add':
                        currentOperation = '+';
                        break;
                    case 'subtract':
                        currentOperation = '-';
                        break;
                    case 'multiply':
                        currentOperation = '*';
                        break;
                    case 'divide':
                        currentOperation = '/';
                        break;
                }
            }
            
            // Xử lý khi nhấn dấu bằng
            if (this.id === 'equals') {
                if (currentInput !== '' && previousInput !== '') {
                    calculate();
                    currentOperation = null;
                    previousInput = '';
                }
            }
        });
    });
    
    // Hàm cập nhật hiển thị
    function updateDisplay() {
        display.value = currentInput;
    }
    
    // Hàm xóa tất cả
    function clear() {
        currentInput = '';
        previousInput = '';
        currentOperation = null;
        updateDisplay();
    }
    
    // Hàm tính toán
    function calculate() {
        let result;
        const prev = parseFloat(previousInput);
        const current = parseFloat(currentInput);
        
        if (isNaN(prev) || isNaN(current)) return;
        
        switch(currentOperation) {
            case '+':
                result = prev + current;
                break;
            case '-':
                result = prev - current;
                break;
            case '*':
                result = prev * current;
                break;
            case '/':
                if (current === 0) {
                    result = 'Lỗi';
                } else {
                    result = prev / current;
                }
                break;
            default:
                return;
        }
        
        currentInput = result.toString();
        updateDisplay();
    }
    
    // Khởi tạo hiển thị
    updateDisplay();
});
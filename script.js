const add = function(num1, num2) {
    return num1 + num2;
};

const subtract = function(num1, num2) {
    return num1 - num2;
};

const multiply = function(num1, num2) {
	return num1 * num2;
};

const divide = function(num1, num2) {
    return num1 / num2;
}

let num1;
let num2;
let operator;

const operate = function(num1, num2, operator){
    switch(operator){
        case '+':
            return add(num1, num2);
        case '-':
            return subtract(num1, num2);
        case '*':
            return multiply(num1, num2);
        case '/':
            return divide(num1, num2);
        default:
            return 'Error: Invalid operator'
    }
}

const calculator = document.querySelector('.calculator')
const keys = document.querySelector('.calculator__keys')

keys.addEventListener('click', function(e){
    if(e.target.matches('button')){
        //do something
        const key = e.target
        const action = key.dataset.action

        if(!action){
            console.log('number key!')
        }

        if(
            action === 'add' ||
            action === 'subtract' ||
            action === 'multiply' ||
            action === 'divide' 
        ){
            console.log('operator key!')
        }

        if (action === 'decimal') {
        console.log('decimal key!')
        }

        if (action === 'clear') {
        console.log('clear key!')
        }

        if (action === 'calculate') {
        console.log('equal key!')
        }
    }
})

const output = document.querySelector('.calculator__output')

keys.addEventListener('click', e =>{
    if (e.target.matches('button')){
        const key = e.target
        const action = key.dataset.action
        const keyContent = key.textContent
        const displayedNum = output.textContent
    }
})

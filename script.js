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

const display = document.querySelector('.calculator__output')

keys.addEventListener('click', e =>{
    if (e.target.matches('button')){
        const key = e.target //the clicked key
        const action = key.dataset.action
        const keyContent = key.textContent
        const displayedNum = display.textContent
        const previousKeyType = calculator.dataset.previousKeyType

        //if user clicked number key (i.e. keys with no data-action)
        if(!action){ 
            //replace the displayed number if the calculator show '0' or if the previous key pressed is 'operator'
            if(displayedNum === '0' || previousKeyType === 'operator'){ 
                display.textContent = keyContent //If the calculator shows 0, we want to replace the calculator’s display with the textContent of the clicked key.
            } else {
                display.textContent = displayedNum + keyContent //If the calculator shows a non-zero number, we want to append the clicked key to the displayed number
            }
        }

        //if user clicked decimal key 
        if(action === 'decimal'){
            display.textContent = displayedNum + '.' //to-do: check later if there are already decimal or not on the number, if so block the usage of deciaml key
        }

        //if user clicked one of the operator keys
        if(
            action === 'add' ||
            action === 'subtract' ||
            action === 'multiply' ||
            action === 'divide' 
        ){
            //user pressed operator keys; add 'is-depressed' class to subsequent keys
            key.classList.add('.is-depressed') 
            
            //add custom attribute to tell if the previous key pressed is operator key
            calculator.dataset.previousKeyType = 'operator' 
        }

        // Remove .is-depressed class from all keys
        Array.from(key.parentNode.chilren).forEach(k=>(
            k.classList.remove('.is-depressed')
        )
    )
    }

})

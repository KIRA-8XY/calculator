const add = function(num1, num2) {
    return parseFloat(num1) + parseFloat(num2);
};

const subtract = function(num1, num2) {
    return parseFloat(num1) - parseFloat(num2);
};

const multiply = function(num1, num2) {
	return parseFloat(num1) * parseFloat(num2);
};

const divide = function(num1, num2) {
    if (parseFloat(num2) === 0) return "Can't divide by zero!"
    return parseFloat(num1) / parseFloat(num2);
}

let num1;
let num2;
let operator;

// const operate = function(num1, num2, operator){
//     switch(operator){
//         case '+':
//             return add(num1, num2);
//         case '-':
//             return subtract(num1, num2);
//         case '*':
//             return multiply(num1, num2);
//         case '/':
//             return divide(num1, num2);
//         default:
//             return 'Error: Invalid operator'
//     }
// }

const calculator = document.querySelector('.calculator')
const keys = document.querySelector('.calculator__keys')

// keys.addEventListener('click', function(e){
//     if(e.target.matches('button')){
//         //do something
//         const key = e.target
//         const action = key.dataset.action

//         if(!action){
//             console.log('number key!')
//         }

//         if(
//             action === 'add' ||
//             action === 'subtract' ||
//             action === 'multiply' ||
//             action === 'divide' 
//         ){
//             console.log('operator key!')
//         }

//         if (action === 'decimal') {
//         console.log('decimal key!')
//         }

//         if (action === 'clear') {
//         console.log('clear key!')
//         }

//         if (action === 'calculate') {
//         console.log('equal key!')
//         }
//     }
// })

const calculate = function(n1, operator, n2){

    switch (operator){
        case 'add':
            return add(n1, n2)
        case 'subtract':
            return subtract(n1, n2)
        case 'multiply':
            return multiply(n1, n2)
        case 'divide':
            return divide(n1, n2)
    }
}

const formatResult = function(result){
    if (typeof result === 'number' && Number.isFinite(result)) {
        return Number(result.toFixed(5))
    }
    return result
}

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
            if(
                displayedNum === '0' || 
                previousKeyType === 'operator' ||
                previousKeyType === 'calculate' 
            ){ 
                display.textContent = keyContent //If the calculator shows 0, we want to replace the calculator’s display with the textContent of the clicked key.
            } else {
                display.textContent = displayedNum + keyContent //If the calculator shows a non-zero number, we want to append the clicked key to the displayed number
            }
            calculator.dataset.previousKeyType = 'number'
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

            // Get all the keypad's buttons and remove the highlight from each one.
            Array.from(key.parentNode.children).forEach(k=>(
                k.classList.remove('is-depressed')
            )
        )
            // Highlight the button that was just clicked.
            key.classList.add('is-depressed') 

            if (previousKeyType === 'number' && calculator.dataset.operator){
                const result = calculate(
                    calculator.dataset.firstValue,
                    calculator.dataset.operator,
                    displayedNum
                    
                )
                display.textContent = formatResult(result)
                calculator.dataset.firstValue = result
            } else {
                calculator.dataset.firstValue = displayedNum
            }
            
            // Remember that the latest key was an operator.
            calculator.dataset.previousKeyType = 'operator' 

            // //store the operator as well
            calculator.dataset.operator = action

            // //store the calculator's displayed value as the first number before we erase it!
            // calculator.dataset.firstValue = displayedNum


        }

        //if user clicked the equal button
        if(action === 'calculate'){
            const firstNum = calculator.dataset.firstValue
            const savedOperator = calculator.dataset.operator
            const secondNum = displayedNum
            
            // prohibit incomplete equation such as '2 + =' 
            const hasCompleteEquation =
                previousKeyType === 'number' && //not operator but a number e.g. 2 + '2' not 2 + '='
                firstNum !== undefined && 
                savedOperator !== undefined;

            if (hasCompleteEquation){
                //finally we operate using the above data that we have
                display.textContent = formatResult(calculate(firstNum, savedOperator, secondNum))

                calculator.dataset.previousKeyType = 'calculate' 
            }
            
        }

        if (action === 'clear') {
            display.textContent = '0'
            delete calculator.dataset.firstValue
            delete calculator.dataset.operator
            delete calculator.dataset.previousKeyType
        }


    }

})

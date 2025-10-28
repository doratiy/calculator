function get_numbers(){
    const form = document.getElementById('numbers');
    const first_number = Number(form.first_number.value);
    const second_number = Number(form.second_number.value);
    return [first_number, second_number];
}

function addition(){
    const [first_number, second_number] = get_numbers();
    const result = first_number + second_number;
    const resultElement = document.getElementById('result');
    resultElement.innerHTML = result;
}

function substraction(){
    const [first_number, second_number] = get_numbers();
    const result = first_number - second_number;
    const resultElement = document.getElementById('result');
    resultElement.innerHTML = result;
}

function multiplication(){
    const [first_number, second_number] = get_numbers();
    const result = first_number * second_number;
    const resultElement = document.getElementById('result');
    resultElement.innerHTML = result;
}

function dividion(){
    const [first_number, second_number] = get_numbers();
    if (second_number===0){
        const resultElement = document.getElementById('result');
        resultElement.innerHTML = "ошибка деление на 0!";
        return;
    };
    const result = first_number / second_number;
    const resultElement = document.getElementById('result');
    resultElement.innerHTML = result;
}

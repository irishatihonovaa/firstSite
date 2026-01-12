let firstName = document.querySelector('[name = "first_name"]');
let surname = document.querySelector('[name = "surname"]');
let submitElement = document.querySelector("#order");
let resetElement = document.querySelector('[type = "reset"]');
let textElement = document.querySelector(".result");
let checkboxes = document.querySelectorAll('[type="checkbox"]');
let radioButtons = document.querySelectorAll('[type="radio"]');
let counters = document.querySelectorAll(".counter");
let events = document.querySelectorAll('[data-group="event"]');
let selectedItems = [];
let selectedItemsNames = [];
let selectedCounterValues = [];
let sum = 0;
let activeButtonValue;
let activeButtonName = "";
let fixedSum = 0;
const user = {
    first_name : "",
    surname : "",
};
const priceButtons = Array.from(radioButtons);
const priceCheckboxes = Array.from(checkboxes);
const priceCounters = Array.from(counters);
const priceEvents = Array.from(events);


firstName.addEventListener("keyup", function(){
    this.value = this.value.replace(/[\n0-9_!¡?÷?¿\/\\+=@#$%ˆ&*(){}|~<>;:[\]]/g, "");
});
surname.addEventListener("keyup", function(){
    this.value = this.value.replace(/[\n0-9_!¡?÷?¿\/\\+=@# $%ˆ&*(){}|~<>;:[\]]/g, "");
});


checkboxes.forEach(element => {
    element.addEventListener("change", function(){
        let coffee__name = element.id;
        let searchObject = priceButtons.find(item => item.id == `${coffee__name}__medium`);
        let searchCounter = priceCounters.find(item => item.id == `${coffee__name}__counter`);
        let elementValue = parseFloat(element.value);

        if(element.checked){
            if (element.value != "") {
                selectedItems.push(elementValue);
                selectedItemsNames.push(element.dataset.name);
                searchCounter.value = 1;
                selectedCounterValues.push(searchCounter.value);
            }
            else{
            let searchObjectValue = parseFloat(searchObject.value);
            searchObject.checked = true;
            selectedItems.push(searchObjectValue);
            selectedItemsNames.push(searchObject.dataset.name);
            searchCounter.value = 1;
            selectedCounterValues.push(searchCounter.value);
            }
        } 

        else {
            if (element.value != "") {
            selectedItems.splice(selectedItemsNames.indexOf(element.dataset.name),1);
            selectedCounterValues.splice(selectedItemsNames.indexOf(element.dataset.name),1);
            selectedItemsNames.splice(selectedItemsNames.indexOf(element.dataset.name),1);
            searchCounter.value = null;
            }
            else{
                let searchButtons = priceButtons.filter(item => item.name == `${coffee__name}`);
                searchButtons.forEach(searchButton => {
                    if (searchButton.checked){
                    searchButton.checked = false;
                    selectedItems.splice(selectedItemsNames.indexOf(searchButton.dataset.name),1);
                    selectedCounterValues.splice(selectedItemsNames.indexOf(searchButton.dataset.name),1);
                    selectedItemsNames.splice(selectedItemsNames.indexOf(searchButton.dataset.name),1);
                    }
                });
                searchCounter.value = null;
            }
        }
    });
});


priceButtons.forEach(button => {
    button.addEventListener("change", function(){
        let coffee__id = button.name;
        let searchItem = priceCheckboxes.find(item => item.id == `${coffee__id}`);
        let buttonValue = parseFloat(button.value);
        let buttonCounter = priceCounters.find(item => item.id == `${coffee__id}__counter`);

        if (button.checked){
            let selectedButtonsGroup = priceButtons.filter(item => item.name == `${coffee__id}`);
            selectedButtonsGroup.forEach(button =>{
                if (button.checked === false){
                    if (selectedItemsNames.includes(button.dataset.name)) {
                        let searchIndex = selectedItemsNames.indexOf(button.dataset.name);
                        selectedItems.splice(searchIndex,1);
                        selectedCounterValues.splice(searchIndex,1);
                        selectedItemsNames.splice(searchIndex,1);
                    }
                }
            });
            if (searchItem.checked) {
                let finalValue = buttonValue*parseFloat(buttonCounter.value);
                selectedItems.push(finalValue);
                selectedItemsNames.push(button.dataset.name);
                selectedCounterValues.push(buttonCounter.value);
                }
            else {
                searchItem.checked = true;
                buttonCounter.value = 1;
                selectedItems.push(buttonValue);
                selectedItemsNames.push(button.dataset.name);
                selectedCounterValues.push(buttonCounter.value);
            }  
        }
    });
});


priceCounters.forEach(counter => {
    counter.addEventListener("keyup", function(){
        this.value = this.value.replace(/[^0-9\n]/g, "");
    });
    counter.addEventListener("change", function(){
        let counterTag = counter.dataset.tag;
        let checkboxTrigger = priceCheckboxes.find(item => item.id == `${counterTag}`);
        let buttonTrigger = priceButtons.find(item => item.id == `${counterTag}__medium`);
        let counterValue = parseFloat(counter.value);
        
        if (checkboxTrigger.value != "") {      
            let finalValue = parseFloat(checkboxTrigger.value)*counterValue;
            if (counter.value != null && counter.value != 0 && Number.isNaN(counter.value) === false) {
                if (checkboxTrigger.checked) {     
                    if (selectedItemsNames.includes(checkboxTrigger.dataset.name)){
                        let searchIndex = selectedItemsNames.indexOf(checkboxTrigger.dataset.name);
                        selectedItems.splice(searchIndex,1);
                        selectedCounterValues.splice(searchIndex,1);
                        selectedItemsNames.splice(searchIndex,1);
                    }
                }
                checkboxTrigger.checked = true;
                selectedItems.push(finalValue);
                selectedItemsNames.push(checkboxTrigger.dataset.name);
                selectedCounterValues.push(counter.value);
            }
            else {
                selectedItems.splice(selectedItemsNames.indexOf(checkboxTrigger.dataset.name),1);
                selectedCounterValues.splice(selectedItemsNames.indexOf(checkboxTrigger.dataset.name),1);
                selectedItemsNames.splice(selectedItemsNames.indexOf(checkboxTrigger.dataset.name),1);
                checkboxTrigger.checked = false;
                counter.value = null;
            }
        }

        else{        
            let buttonTriggerValue = parseFloat(buttonTrigger.value)*counterValue;
            let selectedButtonsGroup = priceButtons.filter(item => item.name == `${counterTag}`);
            activeButtonValue = 0;

            if (counter.value != null && counter.value != 0 && Number.isNaN(counter.value) === false){    
                if (checkboxTrigger.checked) {      
                    selectedButtonsGroup.forEach(button =>{
                        if (selectedItemsNames.includes(button.dataset.name)){
                            let searchIndex = selectedItemsNames.indexOf(button.dataset.name);
                            selectedItems.splice(searchIndex,1);
                            selectedCounterValues.splice(searchIndex,1);
                            selectedItemsNames.splice(searchIndex,1);
                        }
                        if (button.checked){
                            activeButtonValue = parseFloat(button.value);
                            activeButtonName = button.dataset.name;
                        }
                    });
                    let finalValue = parseFloat(activeButtonValue*counterValue);
                    selectedItems.push(finalValue);
                    selectedItemsNames.push(activeButtonName);
                    selectedCounterValues.push(counter.value);
                }

                else {     
                checkboxTrigger.checked = true;
                buttonTrigger.checked = true;
                selectedItems.push(buttonTriggerValue);
                selectedItemsNames.push(buttonTrigger.dataset.name);
                selectedCounterValues.push(counter.value);
                }
            }

            else {              
                checkboxTrigger.checked = false;
                counter.value = null;
                let searchButtons = priceButtons.filter(item => item.name == `${counterTag}`);
                searchButtons.forEach(searchButton => {
                    if (searchButton.checked){
                    searchButton.checked = false;
                    selectedItems.splice(selectedItemsNames.indexOf(searchButton.dataset.name),1);
                    selectedCounterValues.splice(selectedItemsNames.indexOf(searchButton.dataset.name),1);
                    selectedItemsNames.splice(selectedItemsNames.indexOf(searchButton.dataset.name),1);
                    }
                });
            }
        }
    });
});


events.forEach(element => {
    element.addEventListener("change", function(){
        if (selectedItems.length <= 0) {
            sum = 0;
            textElement.textContent = "Итог: 0 Р";
        }
        else {
            sum = 0;
            for (const price of selectedItems){
                sum = parseFloat(sum) + parseFloat(price);
                fixedSum = sum;
            }
            textElement.textContent = `Итого: ${fixedSum} Р`;
        }
        console.log(selectedItems);
        console.log(selectedItemsNames);
        console.log(selectedCounterValues);
    });
});


submitElement.addEventListener("click", function (){
    if (firstName.value === '' && surname.value === '') {
        firstName.style.borderColor = "#a61515";
        surname.style.borderColor = "#a61515";        
        alert("Вы не ввели фамилию и имя.");
    }
    else if (firstName.value === '') {
        firstName.style.borderColor = "#a61515";
        surname.style.borderColor = "initial";        
        alert("Вы не ввели Имя.");
    }
    else if (surname.value === '') {
        firstName.style.borderColor = "initial";        
        surname.style.borderColor = "#a61515";
        alert("Вы не ввели фамилию.");
    }
    else if (selectedItems.length === 0) {
        alert("Чтобы заказать, выберите что-нибудь.");
    }
    else {
        firstName.style.borderColor = "initial";
        surname.style.borderColor = "initial";
        user.first_name = firstName.value;
        user.surname = surname.value;
        let resultArray = selectedCounterValues.map((elem, index) => `${elem}x ${selectedItemsNames[index]} - ${selectedItems[index]} Р`);
        alert (`Заказчик: ${firstName.value} ${surname.value}

Заказ: 
${resultArray.join(`
`)}

Итого: ${fixedSum} Р`);
    }
});

resetElement.addEventListener("click", function (){
    selectedItems = [];
    selectedItemsNames = [];
    selectedCounterValues = [];
    orderList = [];
    sum = 0;
    for (let radioButton of radioButtons){
        if(radioButton.checked){
            radioButton.checked = false;
        }
    }
    for (let checkbox of checkboxes){
        if(checkbox.checked){
            checkbox.checked = false;
        }
    }
    for (let counter of counters){
        counter.value = null;
    }
    firstName.value = '';
    surname.value = '';
    firstName.style.borderColor = "initial";
    surname.style.borderColor = "initial";
    textElement.textContent = 'Итого: 0 Р';
});

// USER INTERFACE - The view
    // The sole owner of the DOM and the CSS screen layers
    // The only file allowed to query the DOM
    // It controls showing and hiding the CSS layers, rendering text to the screen, showing text in console
    // It takes data passed to it and displays it
//////////////////////////////////


// SITEWIDE
//////////////////////////////////
    
    // Show the UI layer
    export function showLayer(layerName) {

        // Get all elements with the class 'layer' and hide them
        const layers = document.querySelectorAll('.layer');

            layers.forEach(layer => {
            
                layer.style.visibility = "hidden";
        });

        // Find the specific target layer and make it visible
        const targetLayer = document.getElementById(layerName);

        if (targetLayer){

            targetLayer.style.visibility = "visible";

        }
        
        else {

            console.error(`Layer with ID "${layerName}" not found!`);
            
        }

    }

    // Display information in the console window
    export function showInConsole(information){
        console.log(information);
    }


// SETUP
//////////////////////////////////

    // Get input value from input
    export function getInputValue(elementID){

        let inputValue = document.getElementById(elementID).value;
        
        return inputValue;
    }

    // Set the 'Place Ship' button as enabled
    export function enablePlaceShipButton(ship){

        const buttonId = "setup_" + ship + "_place";
        const placeButton = document.getElementById(buttonId);

        placeButton.classList.remove("disabled");
    }
    
    // Set the 'Place Ship' button as disabled
    export function disablePlaceShipButton(ship){

        const buttonId = "setup_" + ship + "_place";
        const placeButton = document.getElementById(buttonId);

        placeButton.classList.add("disabled");
    }

    // Set the 'Edit' button as enabled (only for Ships that have been placed)
    export function enableEditPlacedShipButton(ship){

        const buttonId = "setup_" + ship + "_edit";
        const placeButton = document.getElementById(buttonId);

        placeButton.classList.remove("disabled");
    }

    // Set the 'Edit' button as disabled (only for Ships that have been placed)
    export function disableEditPlacedShipButton(ship){

        const buttonId = "setup_" + ship + "_edit";
        const placeButton = document.getElementById(buttonId);

        placeButton.classList.add("disabled");
    }

    // Enable all of the inputs for a Ship
    export function enableInputs(ship){

        // name
        const nameId = "setup_" + ship + "_name";
        const nameInput = document.getElementById(nameId);
        nameInput.classList.remove("disabled");

        // X coordinate
        const xId = "setup_" + ship + "_x";
        const xInput = document.getElementById(xId);
        xInput.classList.remove("disabled");

        // Y coordinate
        const yId = "setup_" + ship + "_y";
        const yInput = document.getElementById(yId);
        yInput.classList.remove("disabled");

        // Orientation
        const orientationId = "setup_" + ship + "_orientation";
        const orientationInput = document.getElementById(orientationId);
        orientationInput.classList.remove("disabled");

    }

    // Disable all of the inputs for a Ship
    export function disableInputs(ship){

        // name
        const nameId = "setup_" + ship + "_name";
        const nameInput = document.getElementById(nameId);
        nameInput.classList.add("disabled");

        // X coordinate
        const xId = "setup_" + ship + "_x";
        const xInput = document.getElementById(xId);
        xInput.classList.add("disabled");

        // Y coordinate
        const yId = "setup_" + ship + "_y";
        const yInput = document.getElementById(yId);
        yInput.classList.add("disabled");

        // Orientation
        const orientationId = "setup_" + ship + "_orientation";
        const orientationInput = document.getElementById(orientationId);
        orientationInput.classList.add("disabled");

    }

    // Show the X coordinate as a letter not a number
    export function calculateXCoordinateAsLetter(x){
    
        let value;
        
        switch(x){
            case 0:
                value = "A";
                break;

            case 1:
                value = "B";
                break;
                
            case 2:
                value = "C";
                break;

            case 3:
                value = "D";
                break;

            case 4:
                value = "E";
                break;

            case 5:
                value = "F";
                break;

            case 6:
                value = "G";
                break;

            case 7:
                value = "H";
                break;

            case 8:
                value = "I";
                break;
                
            case 9:
                value = "J";
                break;

        }

        return value;

    }
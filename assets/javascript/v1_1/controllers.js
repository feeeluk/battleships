// CONTROLLERS - Player inputs and actions
//////////////////////////////////


// IMPORT
//////////////////////////////////

    import * as flow from './flow.js'


// INITILISATION
//////////////////////////////////
    
    const initialisationStartGameButton = document.getElementById("initialisationStartGameButton");

    // Add event listener to the 'start game' button
    export function addStartGameListener(){
        
        initialisationStartGameButton.addEventListener('click', flow.startGame);

    }

    
// SETUP
//////////////////////////////////

    //  Event listener wrapper for inputs
    export function addSetupInputEventListener(ship, inputName, elementId, dataType, callback1, callback2){

        // store the input location as a variable
        const inputElement = document.getElementById(elementId);

        // if inputElement is a valid element in the DOM, when it is changed, fire the callback functions
        if(inputElement){
            inputElement.addEventListener("change", (event) => {
                callback1(ship, inputName, event.target.value, dataType);
                callback2(ship);
            });
        }

    }

    // Buttons
    export function addSetupButtonEventListener(ship, elementId, callback){

        // store the button location as a variable
        const buttonElement = document.getElementById(elementId);

        // if buttonElement is a valid element in the DOM, when it is clicked, fire the callback function
        if(buttonElement){
            buttonElement.addEventListener("click", () => {
                callback(ship);
            });
        }

    }
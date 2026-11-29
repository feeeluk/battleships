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

     //  Event listener for inputs
    export function addSetupInputEventListener(ship, name, elementId, dataType, callback1, callback2, callback3){

        // Add the event listener
        document.getElementById(elementId).addEventListener("change", (event) => {
                
            // Store the input location as a variable
            const inputValue = callback1(elementId);
            
            // Update the shipPlacement object with the input value
            callback2(ship, name, inputValue, dataType);

            // Check if all the inputs have been selected
            callback3(ship);
            
        });

        

    }

    // Event listener for buttons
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
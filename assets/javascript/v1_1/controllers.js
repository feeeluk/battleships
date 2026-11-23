// CONTROLLERS - Player inputs and actions

// IMPORT FROM FLOW
    import * as flow from './flow.js'

//  assign variables

    // Initilisation
    
        const initialisationStartGameButton = document.getElementById("initialisationStartGameButton");

    // Setup

        // const setupCarrierName = document.getElementById("setup_carrier_name");
        // const setupCarrierXCord = document.getElementById("setup_carrier_x");
        // const setupCarrierYCord = document.getElementById("setup_carrier_y");
        // const setupCarrierOrientation = document.getElementById("setup_carrier_orientation");
        // const setupCarrierEdit = document.getElementById("setup_carrier_edit");
        // const setupCarrierPlace = document.getElementById("setup_carrier_place");

        // const setupBattleshipName = document.getElementById("setup_battleship_name");
        // const setupBattleshipXCord = document.getElementById("setup_battleship_x");
        // const setupBattleshipYCord = document.getElementById("setup_battleship_y");
        // const setupBattleshipOrientation = document.getElementById("setup_battleship_orientation");
        // const setupBattleshipEdit = document.getElementById("setup_battleship_edit");
        // const setupBattleshipPlace = document.getElementById("setup_battleship_place");

        // const setupDestroyerName = document.getElementById("setup_destroyer_name");
        // const setupDestroyerXCord = document.getElementById("setup_destroyer_x");
        // const setupDestroyerYCord = document.getElementById("setup_destroyer_y");
        // const setupDestroyerOrientation = document.getElementById("setup_destroyer_orientation");
        // const setupDestroyerEdit = document.getElementById("setup_destroyer_edit");
        // const setupDestroyerPlace = document.getElementById("setup_destroyer_place");

        // const setupCruiserName = document.getElementById("setup_cruiser_name");
        // const setupCruiserXCord = document.getElementById("setup_cruiser_x");
        // const setupCruiserYCord = document.getElementById("setup_cruiser_y");
        // const setupCruiserOrientation = document.getElementById("setup_cruiser_orientation");
        // const setupCruiserEdit = document.getElementById("setup_cruiser_edit");
        // const setupCruiserPlace = document.getElementById("setup_cruiser_place");

        // const setupPatrolBoatName = document.getElementById("setup_patrolBoat_name");
        // const setupPatrolBoatXCord = document.getElementById("setup_patrolBoat_x");
        // const setupPatrolBoatYCord = document.getElementById("setup_patrolBoat_y");
        // const setupPatrolBoatOrientation = document.getElementById("setup_patrolBoat_orientation");
        // const setupPatrolBoatEdit = document.getElementById("setup_patrolBoat_edit");
        // const setupPatrolBoatPlace = document.getElementById("setup_patrolBoat_place");

        // place fleet button

    

//  assign inputs to variables

    // INITIALISATION

        

    // SETUP
        
        // place Ship button
        


        // edit Ship button

        
    
        // place Ship


    // ACTIVE PLAY
        

// event listeners

    export function addStartGameListener(){
        
        initialisationStartGameButton.addEventListener('click', flow.startGame);

    }

    export function addSetupInputEventListener(ship, inputName, elementId, callback1, callback2){

        // store the input location as a variable
        const inputElement = document.getElementById(elementId);

        // if inputElement is a valid element in the DOM, when it is changed, fire the callback functions
        if(inputElement){
            inputElement.addEventListener("change", (event) => {
                callback1(ship, inputName, event.target.value);
                callback2(ship);
            });
        }

    }

    export function addSetupButtonEventListener(ship, elementId, callback){

        // store the button location as a variable
        const buttonElement = document.getElementById(elementId);

        // if buttonElement is a valid element in the DOM, when it is clicked, fire the callback function
        if(buttonElement){
            buttonElement.addEventListener("click", () => {
                callback();
            });
        }

    }
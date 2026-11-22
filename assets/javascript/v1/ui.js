// USER INTERFACES - The view. The sole owner of the DOM and the 4 CSS screen layers. The only file allowed to query the DOM. It controls showing and hiding the CSS layers and rendering text to the screen. It takes data passed to it and displays it.

// RESET

    export function resetUI(){
        console.clear();
    }

// IMPORT VARIABLES & FUNCTIONS

    import { whatIsTheNextShip } from "./logic.js";
    import { gameState } from "./state.js";
    import { calculateXCoordinateAsLetter } from "./logic.js";

// GAME WIDE

    export function showGameStateDetails(){
        console.log(`current state: ${gameState.layer}`)
        console.log(`current turn: ${gameState.currentTurn}`)
    }

    export function showLayer(layerName) {

        // Get all elements with the class 'layer' and hide them
        const layers = document.querySelectorAll('.layer');
        layers.forEach(layer => {
            layer.style.visibility = "hidden";
        });

        // Find the specific target layer and make it visible
        const targetLayer = document.getElementById(layerName);
        if (targetLayer) {
            targetLayer.style.visibility = "visible";
        } else {
            console.error(`Layer with ID "${layerName}" not found!`);
        }

        // Update the gameState object 'layer' value.. gameState.layer = value;
        
    }

// INITIALISATION

// SETUP

    export function enableEditButton(ship) {
        shipPlacementData[ship].editButton.classList.remove("disabled");
    }

    export function disableEditButton(ship) {
        shipPlacementData[ship].editButton.classList.add("disabled");
    }

    export function enablePlaceButton(ship) {

        disableEditButton(ship);
        
        const controls = shipPlacementData[ship];

        if (
            controls.x.value !== "" &&
            controls.y.value !== "" &&
            controls.orientation.value !== ""
        )
        {
            controls.placeButton.classList.remove("disabled");
        }
    }

    export function enablePlaceShipInputsForCurrentShip(ship){
        let inputs = document.querySelectorAll(`.${ship}`);

            inputs.forEach(input => {
                input.classList.remove("disabled");
            });
    }

    export function disablePlaceShipInputsForCurrentShip(ship) {
        let inputs =document.querySelectorAll(`.${ship}`);
        inputs.forEach(input => {
            input.classList.add("disabled");
        });
        shipPlacementData[ship].placeButton.classList.add("disabled");
    }

    export function enablePlaceShipInputsForNextShip(ship)
    {
        let nextShip = whatIsTheNextShip(ship);

        if(nextShip == "" || !shipPlacementData[nextShip].editButton.classList.contains("disabled")){}
        else{

            let inputs = document.querySelectorAll(`.${nextShip}`);

            inputs.forEach(input => {
                input.classList.remove("disabled");
            });

        }
    }

    export function disablePlaceShipInputsForNextShip(ship){
        let nextShip = whatIsTheNextShip(ship);

        if(nextShip == ""){}
        else{

            let inputs = document.querySelectorAll(`.${nextShip}`);

            inputs.forEach(input => {
                input.classList.add("disabled");
            });
        }
    }

    export function showPlacedShipInputValuesInTheConsole(ship){
        console.log(`${ship} - Place ship at: (X:${calculateXCoordinateAsLetter(Number(shipPlacementData[ship].x.value))}, Y:${shipPlacementData[ship].y.value})`);
        console.log(`${ship} - Orientation: "${shipPlacementData[ship].orientation.value}"`);
    }

    export function showTheNextShipInTheConsole(ship){
        if(ship == "patrolBoat"){}
        else{
            console.log(`The next ship to be placed is the ${whatIsTheNextShip(ship)}`);
        }
    }


// ACTIVEPLAY

// EVALUATERESULT

// GAMEOVER
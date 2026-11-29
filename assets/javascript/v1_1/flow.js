// FLOW - The controller
    // It listens for user actions via controller.js.
    // Passes those actions through logic.js or state.js and tells ui.js when to re-render.
    // It doesn't directly ACTION anything, instead it calls other functions that DO
//////////////////////////////////


// IMPORT
//////////////////////////////////

    import * as controllers from './controllers.js';
    import * as state from './state.js';
    import * as logic from './logic.js';
    import * as ui from './ui.js';


// INITIALISATION
//////////////////////////////////

    // Enable the 'splash screen' and add the 'start game' event listener
    export function initialiseApp(){
        
        // set appState UI layer to 'initialisation'
        ui.showLayer("initialisation");
        ui.showInConsole("change UI to 'initialisation'");

        // add event listeners
        controllers.addStartGameListener();
        ui.showInConsole("add event listeners");

    }

    // Create the various states, Grids, and Ships. Move the player to the 'Setup' UI 
    export function startGame(){

        // Edit appState object

            // Set appState 'activeGame' to true
            state.setGameAsActive();

            // Set appState UI layer to 'setup'
            ui.showLayer("setup");

        // Edit gameState object

            // Initialise Grids for each player
            state.initialiseGrids();

            // Initialise Fleet for each player
            state.initialiseFleet();
            
            // Change 'turn' to User's turn
            state.changeStateOfPlayerTurnToUser();

        // Edit shipPlacement object

            // Initialise representation of Fleet
            state.initialisePlacementDetailsForFleet();

        // Add event listeners to the Setup UI
        addSetupEventListeners();            

    }


// SETUP
//////////////////////////////////

    // Add event listeners for the 'Setup' UI layer
    function addSetupEventListeners(){

        controllers.addSetupInputEventListener("carrier", "x", "setup_carrier_x", "number", ui.getInputValue, state.updateShipPlacementDetailsWithInputValue, checkInputsAndEnablePlaceButton);
        controllers.addSetupInputEventListener("carrier", "y", "setup_carrier_y", "number", ui.getInputValue, state.updateShipPlacementDetailsWithInputValue, checkInputsAndEnablePlaceButton);
        controllers.addSetupInputEventListener("carrier", "orientation", "setup_carrier_orientation", "string", ui.getInputValue, state.updateShipPlacementDetailsWithInputValue, checkInputsAndEnablePlaceButton);
        controllers.addSetupButtonEventListener("carrier", "setup_carrier_edit", editPlacedShip);
        controllers.addSetupButtonEventListener("carrier", "setup_carrier_place", placeShip);
        
        controllers.addSetupInputEventListener("battleship", "x", "setup_battleship_x", "number", ui.getInputValue, state.updateShipPlacementDetailsWithInputValue, checkInputsAndEnablePlaceButton);
        controllers.addSetupInputEventListener("battleship", "y", "setup_battleship_y", "number", ui.getInputValue, state.updateShipPlacementDetailsWithInputValue, checkInputsAndEnablePlaceButton);
        controllers.addSetupInputEventListener("battleship", "orientation", "setup_battleship_orientation", "string", ui.getInputValue, state.updateShipPlacementDetailsWithInputValue, checkInputsAndEnablePlaceButton);
        controllers.addSetupButtonEventListener("battleship", "setup_battleship_edit", editPlacedShip);
        controllers.addSetupButtonEventListener("battleship", "setup_battleship_place", placeShip);
        
        controllers.addSetupInputEventListener("destroyer", "x", "setup_destroyer_x", "number", ui.getInputValue, state.updateShipPlacementDetailsWithInputValue, checkInputsAndEnablePlaceButton);
        controllers.addSetupInputEventListener("destroyer", "y", "setup_destroyer_y", "number", ui.getInputValue, state.updateShipPlacementDetailsWithInputValue, checkInputsAndEnablePlaceButton);
        controllers.addSetupInputEventListener("destroyer", "orientation", "setup_destroyer_orientation", "string", ui.getInputValue, state.updateShipPlacementDetailsWithInputValue, checkInputsAndEnablePlaceButton);
        controllers.addSetupButtonEventListener("destroyer", "setup_destroyer_edit", editPlacedShip);
        controllers.addSetupButtonEventListener("destroyer", "setup_destroyer_place", placeShip);
        
        controllers.addSetupInputEventListener("cruiser", "x", "setup_cruiser_x", "number", ui.getInputValue, state.updateShipPlacementDetailsWithInputValue, checkInputsAndEnablePlaceButton);
        controllers.addSetupInputEventListener("cruiser", "y", "setup_cruiser_y", "number", ui.getInputValue, state.updateShipPlacementDetailsWithInputValue, checkInputsAndEnablePlaceButton);
        controllers.addSetupInputEventListener("cruiser", "orientation", "setup_cruiser_orientation", "string", ui.getInputValue, state.updateShipPlacementDetailsWithInputValue, checkInputsAndEnablePlaceButton);
        controllers.addSetupButtonEventListener("cruiser", "setup_cruiser_edit", editPlacedShip);
        controllers.addSetupButtonEventListener("cruiser", "setup_cruiser_place", placeShip);
        
        controllers.addSetupInputEventListener("patrolBoat", "x", "setup_patrolBoat_x", "number", ui.getInputValue, state.updateShipPlacementDetailsWithInputValue, checkInputsAndEnablePlaceButton);
        controllers.addSetupInputEventListener("patrolBoat", "y", "setup_patrolBoat_y", "number", ui.getInputValue, state.updateShipPlacementDetailsWithInputValue, checkInputsAndEnablePlaceButton);
        controllers.addSetupInputEventListener("patrolBoat", "orientation", "setup_patrolBoat_orientation", "string", ui.getInputValue, state.updateShipPlacementDetailsWithInputValue, checkInputsAndEnablePlaceButton);
        controllers.addSetupButtonEventListener("patrolBoat", "setup_patrolBoat_edit", editPlacedShip);
        controllers.addSetupButtonEventListener("patrolBoat", "setup_patrolBoat_place", placeShip);
        
    }

    // Enable 'Place Ship' button when all inputs for a Ship have a value
    function checkInputsAndEnablePlaceButton(ship) {
            
            const shipData = state.shipPlacement[ship];
    
            if (
                shipData.x !== null &&
                shipData.y !== null &&
                shipData.orientation !== null
            )
            {
                ui.enablePlaceShipButton(ship);
            }
    }

    // Execute actions when the 'Place Ship' button is clicked 
    function placeShip(ship){
        
        // Disable 'Place Ship' button
        ui.disablePlaceShipButton(ship);

        // Disable inputs
        ui.disableInputs(ship);
        
        // Enable 'Edit' button
        ui.enableEditPlacedShipButton(ship);

        // Confirm Ship is 'placed'
        state.confirmShipPlacement(ship);

        // Get shipPlacement values
        const shipPlacementX = state.shipPlacement[ship].x;
        const shipPlacementY = state.shipPlacement[ship].y;
        const shipPlacementOrientation = state.shipPlacement[ship].orientation;
        const shipPlacementPlaced = state.shipPlacement[ship].placed;

        // Change gameState's coordinates to be the same as shipPlacement's
        state.updateGameStateShipPlacementDetails(ship, shipPlacementX, shipPlacementY, shipPlacementOrientation);

        // Get the gameState values
        const gameStateX = state.gameState.user.fleet[ship].x;
        const gameStateY = state.gameState.user.fleet[ship].y;
        const gameStateOrientation = state.gameState.user.fleet[ship].orientation;

        // Show gameState values in the console
        ui.showInConsole(`${ship}: 'Place Ship' button clicked\n` +
            `Grid coordinates:\n`+
            `X: ${ui.calculateXCoordinateAsLetter(gameStateX)}\n` +
            `Y: ${gameStateY}\n` +
            `Orientation: ${gameStateOrientation}\n` +
            `Placed: ${shipPlacementPlaced}`
        );

        // Calculate Section Coordinates
        state.calculatePlacedShipSections(ship);

        // Display sections in the console

        // Enable next Ship's inputs (unless they have already been placed)
        let nextShip = logic.whatIsTheNextShip(ship);
        if(hasNextShipBeenPlaced(nextShip) == false)
        {
            ui.enableInputs(nextShip);
        }
    }

    // Edit an already placed Ship
    function editPlacedShip(ship){

        // Remove Ship placement coordinates from gameState
        state.removeGameStateShipPlacementDetails(ship);

        // Disable 'Edit' button
        ui.disableEditPlacedShipButton(ship);

        // Disable next Ship's inputs
        let nextShip = logic.whatIsTheNextShip(ship);
        if(hasNextShipBeenPlaced(nextShip) === false)
        {
            ui.disableInputs(nextShip);
        }
        else
        {
            // Do nothing
        }

        // Enable current inputs
        ui.enableInputs(ship);

        // Cancel Ship is 'placed'
        state.cancelShipPlacement(ship);

    }

    // Check if the next Ship has already been placed
    function hasNextShipBeenPlaced(nextShip){

        let placed;

        if(nextShip === "none")
        {
            placed = null;
        }

        else if(state.shipPlacement[nextShip].placed)
        {
            placed = true;
        }
        
        else
        {
            placed = false;
        }

        return placed;
    }
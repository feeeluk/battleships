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

    export function initialiseApp(){
        
        // set appState UI layer to 'initialisation'
        ui.showLayer("initialisation");
            console.log("change UI to 'initialisation'");

        // add event listeners
        controllers.addStartGameListener();
            console.log("add event listeners");

    }

    export function startGame(){

        // edit appState object

            // set appState 'activeGame' to true - DO NOT MUTATE STATE DIRECTLY!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
            state.changeStateOfActiveGame(true);
                console.log("Game active: " + state.appState.activeGame);

            // set appState UI layer to 'setup'
            ui.showLayer("setup");
                console.log("change UI to 'setup'");  // USE UI HELPER !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

        // edit gameState object

            // initialise Grids for each player
            state.initialiseGrids();
                // console.log(state.gameState.user.homeGrid);
                // console.log(state.gameState.user.homeGrid);
                // console.log(state.gameState.computer.homeGrid);
                // console.log(state.gameState.computer.homeGrid);

            // initialise Fleet for each player
            state.initialiseFleet();
                // console.log("Initialise Fleet"); // USE UI HELPER !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
                // console.log(state.gameState.user.fleet); // USE UI HELPER !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
                // console.log(state.gameState.computer.fleet); // USE UI HELPER !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
            
            // change 'turn' to User  - DO NOT MUTATE STATE DIRECTLY!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
            state.changeStateOfPlayerTurn("user");
                console.log("Current turn: " + state.gameState.currentTurn); // USE UI HELPER !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

        // add event listeners to the Setup UI
        addSetupEventListeners();            

    }


// SETUP
//////////////////////////////////

    // Add event listeners for the 'Setup' UI layer
    function addSetupEventListeners(){

        controllers.addSetupInputEventListener("carrier", "x", "setup_carrier_x", "number", state.updateShipPlacementWithInputValue, checkAndEnablePlaceButton);
        controllers.addSetupInputEventListener("carrier", "y", "setup_carrier_y", "number", state.updateShipPlacementWithInputValue, checkAndEnablePlaceButton);
        controllers.addSetupInputEventListener("carrier", "orientation", "setup_carrier_orientation", "string", state.updateShipPlacementWithInputValue, checkAndEnablePlaceButton);
        controllers.addSetupButtonEventListener("carrier", "setup_carrier_edit", editPlacedShip);
        controllers.addSetupButtonEventListener("carrier", "setup_carrier_place", placeShip);
        
        controllers.addSetupInputEventListener("battleship", "x", "setup_battleship_x", "number", state.updateShipPlacementWithInputValue, checkAndEnablePlaceButton);
        controllers.addSetupInputEventListener("battleship", "y", "setup_battleship_y", "number", state.updateShipPlacementWithInputValue, checkAndEnablePlaceButton);
        controllers.addSetupInputEventListener("battleship", "orientation", "setup_battleship_orientation", "string", state.updateShipPlacementWithInputValue, checkAndEnablePlaceButton);
        controllers.addSetupButtonEventListener("battleship", "setup_battleship_edit", editPlacedShip);
        controllers.addSetupButtonEventListener("battleship", "setup_battleship_place", placeShip);
        
        controllers.addSetupInputEventListener("destroyer", "x", "setup_destroyer_x", "number", state.updateShipPlacementWithInputValue, checkAndEnablePlaceButton);
        controllers.addSetupInputEventListener("destroyer", "y", "setup_destroyer_y", "number", state.updateShipPlacementWithInputValue, checkAndEnablePlaceButton);
        controllers.addSetupInputEventListener("destroyer", "orientation", "setup_destroyer_orientation", "string", state.updateShipPlacementWithInputValue, checkAndEnablePlaceButton);
        controllers.addSetupButtonEventListener("destroyer", "setup_destroyer_edit", editPlacedShip);
        controllers.addSetupButtonEventListener("destroyer", "setup_destroyer_place", placeShip);
        
        controllers.addSetupInputEventListener("cruiser", "x", "setup_cruiser_x", "number", state.updateShipPlacementWithInputValue, checkAndEnablePlaceButton);
        controllers.addSetupInputEventListener("cruiser", "y", "setup_cruiser_y", "number", state.updateShipPlacementWithInputValue, checkAndEnablePlaceButton);
        controllers.addSetupInputEventListener("cruiser", "orientation", "setup_cruiser_orientation", "string", state.updateShipPlacementWithInputValue, checkAndEnablePlaceButton);
        controllers.addSetupButtonEventListener("cruiser", "setup_cruiser_edit", editPlacedShip);
        controllers.addSetupButtonEventListener("cruiser", "setup_cruiser_place", placeShip);
        
        controllers.addSetupInputEventListener("patrolBoat", "x", "setup_patrolBoat_x", "number", state.updateShipPlacementWithInputValue, checkAndEnablePlaceButton);
        controllers.addSetupInputEventListener("patrolBoat", "y", "setup_patrolBoat_y", "number", state.updateShipPlacementWithInputValue, checkAndEnablePlaceButton);
        controllers.addSetupInputEventListener("patrolBoat", "orientation", "setup_patrolBoat_orientation", "string", state.updateShipPlacementWithInputValue, checkAndEnablePlaceButton);
        controllers.addSetupButtonEventListener("patrolBoat", "setup_patrolBoat_edit", editPlacedShip);
        controllers.addSetupButtonEventListener("patrolBoat", "setup_patrolBoat_place", placeShip);
        
    }

    // Enable 'Place Ship' button when all inputs for a Ship have been selected
    function checkAndEnablePlaceButton(ship) {
            
            const shipData = state.shipPlacement[ship];
    
            if (
                shipData.x.value !== "" &&
                shipData.y.value !== "" &&
                shipData.orientation.value !== ""
            )
            {
                ui.toggleEnablePlaceShipButton(ship);
            }
    }

    // Execute actions when the 'Place Ship' button is clicked 
    function placeShip(ship){
        
        // Disable 'Place Ship' button
        ui.toggleEnablePlaceShipButton(ship);

        // Disable inputs
        ui.disableInputs(ship);
        
        // Enable 'Edit' button
        ui.toggleEnableEditPlacedShipButton(ship);

        // Confirm Ship is 'placed'
        state.confirmShipPlacement(ship);

        // Get shipPlacement values
        const spX = state.shipPlacement[ship].x;
        const spY = state.shipPlacement[ship].y;
        const spOrientation = state.shipPlacement[ship].orientation;
        const spPlaced = state.shipPlacement[ship].placed;

        // Change gameState's coordinates to be the same as shipPlacement's
        state.editGameStateShipDetails(ship, "x", spX);
        state.editGameStateShipDetails(ship, "y", spY);
        state.editGameStateShipDetails(ship, "orientation", spOrientation);

        // Get the gameState values
        const gsX = state.gameState.user.fleet[ship].x;
        const gsY = state.gameState.user.fleet[ship].y;
        const gsOrientation = state.gameState.user.fleet[ship].orientation;

        // Show gameState values in the console
        ui.showInConsole(`${ship}: 'Place Ship' button clicked\n` +
            `Grid coordinates:\n`+
            `X: ${ui.calculateXCoordinateAsLetter(gsX)}\n` +
            `Y: ${gsY}\n` +
            `Orientation: ${gsOrientation}\n` +
            `Placed: ${spPlaced}`
        );

        // Calculate Section Coordinates
        state.calculatePlacedShipSections(ship);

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
        state.removeShipPlacementFromGameState(ship, "x", "");
        state.removeShipPlacementFromGameState(ship, "y", "");
        state.removeShipPlacementFromGameState(ship, "orientation", null);
        state.removeShipPlacementFromGameState(ship, "sections", []);

        // Disable 'Edit' button
        ui.toggleEnableEditPlacedShipButton(ship);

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
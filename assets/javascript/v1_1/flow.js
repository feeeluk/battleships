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

    // add event listeners for the 'Setup' UI layer
    function addSetupEventListeners(){

        controllers.addSetupInputEventListener("carrier", "x", "setup_carrier_x", "number", state.updateShipPlacementWithInputValue, checkAndEnablePlaceButton);
        controllers.addSetupInputEventListener("carrier", "y", "setup_carrier_y", "number", state.updateShipPlacementWithInputValue, checkAndEnablePlaceButton);
        controllers.addSetupInputEventListener("carrier", "orientation", "setup_carrier_orientation", "string", state.updateShipPlacementWithInputValue, checkAndEnablePlaceButton);
        controllers.addSetupButtonEventListener("carrier", "setup_carrier_edit", editPlacedShip);
        controllers.addSetupButtonEventListener("carrier", "setup_carrier_place", placeShip);
        
        controllers.addSetupInputEventListener("battleship", "x", "setup_battleship_x", "number", state.updateShipPlacementWithInputValue);
        controllers.addSetupInputEventListener("battleship", "y", "setup_battleship_y", "number", state.updateShipPlacementWithInputValue);
        controllers.addSetupInputEventListener("battleship", "orientation", "setup_battleship_orientation", "string", state.updateShipPlacementWithInputValue);
        controllers.addSetupInputEventListener("battleship", "setup_battleship_edit", editPlacedShip);
        controllers.addSetupInputEventListener("battleship", "setup_battleship_place", placeShip);
        
        controllers.addSetupInputEventListener("destroyer", "x", "setup_destroyer_x", "number", state.updateShipPlacementWithInputValue);
        controllers.addSetupInputEventListener("destroyer", "y", "setup_destroyer_y", "number", state.updateShipPlacementWithInputValue);
        controllers.addSetupInputEventListener("destroyer", "orientation", "setup_destroyer_orientation", "string", state.updateShipPlacementWithInputValue);
        controllers.addSetupInputEventListener("destroyer", "setup_destroyer_edit", editPlacedShip);
        controllers.addSetupInputEventListener("destroyer", "setup_destroyer_place", placeShip);
        
        controllers.addSetupInputEventListener("cruiser", "x", "setup_cruiser_x", "number", state.updateShipPlacementWithInputValue);
        controllers.addSetupInputEventListener("cruiser", "y", "setup_cruiser_y", "number", state.updateShipPlacementWithInputValue);
        controllers.addSetupInputEventListener("cruiser", "orientation", "setup_cruiser_orientation", "string", state.updateShipPlacementWithInputValue);
        controllers.addSetupInputEventListener("cruiser", "setup_cruiser_edit", editPlacedShip);
        controllers.addSetupInputEventListener("cruiser", "setup_cruiser_place", placeShip);
        
        controllers.addSetupInputEventListener("patrolboat", "x", "setup_patrolboat_x", "number", state.updateShipPlacementWithInputValue);
        controllers.addSetupInputEventListener("patrolboat", "y", "setup_patrolboat_y", "number", state.updateShipPlacementWithInputValue);
        controllers.addSetupInputEventListener("patrolboat", "orientation", "setup_patrolboat_orientation", "string", state.updateShipPlacementWithInputValue);
        controllers.addSetupInputEventListener("patrolboat", "setup_patrolboat_edit", editPlacedShip);
        controllers.addSetupInputEventListener("patrolboat", "setup_patrolboat_place", placeShip);
        
    }

    // enable 'Place Ship' button when all inputs for a Ship have been selected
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

    // execute actions when the 'Place Ship' button is clicked 
    function placeShip(ship){
        
        // disable 'Place Ship' button
        ui.toggleEnablePlaceShipButton(ship);

        // disable inputs
        ui.toggleEnableInputs(ship);
        
        // enable 'Edit' button
        ui.toggleEnableEditPlacedShipButton(ship);

        // get shipPlacement values
        let spX = state.shipPlacement[ship].x;
        let spY = state.shipPlacement[ship].y;
        let spOrientation = state.shipPlacement[ship].orientation;

        // change gameState's coordinates to be the same as shipPlacement's
        state.editGameStateShipDetails(ship, "x", spX);
        state.editGameStateShipDetails(ship, "y", spY);
        state.editGameStateShipDetails(ship, "orientation", spOrientation);

        // remove coordinates from shipPlacement
        state.removeShipPlacementDetails(ship, "x");
        state.removeShipPlacementDetails(ship, "y");
        state.removeShipPlacementDetails(ship, "orientation");

        // get the gameState values
        let gsX = state.gameState.user.fleet[ship].x;
        let gsY = state.gameState.user.fleet[ship].y;
        let gsOrientation = state.gameState.user.fleet[ship].orientation;

        // show the X coordinate as a letter
        gsX = ui.calculateXCoordinateAsLetter(gsX);

        // show gameState values in the console
        ui.showInConsole(`${ship}: 'Place Ship' button clicked\n` +
            `Grid coordinates:\n`+
            `X: ${gsX}\n` +
            `Y: ${gsY}\n` +
            `Orientation: ${gsOrientation}`
        );

    }

    // edit an already placed Ship
    function editPlacedShip(ship){

        // enable 'Place Ship' button
        ui.toggleEnablePlaceShipButton(ship);

        // disable 'Edit' button
        ui.toggleEnableEditPlacedShipButton(ship);

    }
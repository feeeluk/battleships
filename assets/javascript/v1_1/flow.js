// FLOW - The controller
    // It listens for user actions via controller.js.
    // Passes those actions through logic.js or state.js and tells ui.js when to re-render.
    // It doesn't directly ACTION anything, instead it calls other functions that DO

// IMPORT

    import * as controllers from './controllers.js';
    import * as state from './state.js';
    import * as logic from './logic.js';
    import * as ui from './ui.js';

// INITIALISATION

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

            // set appState 'activeGame' to true
            state.changeStateOfActiveGame(true);
                console.log("Game active: " + state.appState.activeGame);

            // set appState UI layer to 'setup'
            ui.showLayer("setup");
                console.log("change UI to 'setup'");

        // edit gameState object

            // initialise Grids for each player
            state.initialiseGrids();
                console.log(state.gameState.user.homeGrid);
                console.log(state.gameState.user.homeGrid);
                console.log(state.gameState.computer.homeGrid);
                console.log(state.gameState.computer.homeGrid);

            // initialise Fleet for each player
            state.initialiseFleet();
                console.log("Initialise Fleet");
                console.log(state.gameState.user.fleet);
                console.log(state.gameState.computer.fleet);
            

            // change 'turn' to User
            state.changeStateOfPlayerTurn("user");
                console.log("Current turn: " + state.gameState.currentTurn);

        // add event listeners to the Setup UI
        addSetupEventListeners();            

    }

// SETUP

    // EVENT LISTENERS
    function addSetupEventListeners(){

        controllers.addSetupInputEventListener("carrier", "x", "setup_carrier_x", updateShipPlacementDataWithInputValue, checkAndEnablePlaceButton);
        controllers.addSetupInputEventListener("carrier", "y", "setup_carrier_y", updateShipPlacementDataWithInputValue, checkAndEnablePlaceButton);
        controllers.addSetupInputEventListener("carrier", "orientation", "setup_carrier_orientation", updateShipPlacementDataWithInputValue, checkAndEnablePlaceButton);
        controllers.addSetupButtonEventListener("carrier", "setup_carrier_edit", editPlacedShip);
        controllers.addSetupButtonEventListener("carrier", "setup_carrier_place", placeShip);
        
        controllers.addSetupInputEventListener("battleship", "x", "setup_battleship_x", updateShipPlacementDataWithInputValue);
        controllers.addSetupInputEventListener("battleship", "y", "setup_battleship_y", updateShipPlacementDataWithInputValue);
        controllers.addSetupInputEventListener("battleship", "orientation", "setup_battleship_orientation", updateShipPlacementDataWithInputValue);
        controllers.addSetupInputEventListener("battleship", "setup_battleship_edit", editPlacedShip);
        controllers.addSetupInputEventListener("battleship", "setup_battleship_place", placeShip);
        
        controllers.addSetupInputEventListener("destroyer", "x", "setup_destroyer_x", updateShipPlacementDataWithInputValue);
        controllers.addSetupInputEventListener("destroyer", "y", "setup_destroyer_y", updateShipPlacementDataWithInputValue);
        controllers.addSetupInputEventListener("destroyer", "orientation", "setup_destroyer_orientation", updateShipPlacementDataWithInputValue);
        controllers.addSetupInputEventListener("destroyer", "setup_destroyer_edit", editPlacedShip);
        controllers.addSetupInputEventListener("destroyer", "setup_destroyer_place", placeShip);
        
        controllers.addSetupInputEventListener("cruiser", "x", "setup_cruiser_x", updateShipPlacementDataWithInputValue);
        controllers.addSetupInputEventListener("cruiser", "y", "setup_cruiser_y", updateShipPlacementDataWithInputValue);
        controllers.addSetupInputEventListener("cruiser", "orientation", "setup_cruiser_orientation", updateShipPlacementDataWithInputValue);
        controllers.addSetupInputEventListener("cruiser", "setup_cruiser_edit", editPlacedShip);
        controllers.addSetupInputEventListener("cruiser", "setup_cruiser_place", placeShip);
        
        controllers.addSetupInputEventListener("patrolboat", "x", "setup_patrolboat_x", updateShipPlacementDataWithInputValue);
        controllers.addSetupInputEventListener("patrolboat", "y", "setup_patrolboat_y", updateShipPlacementDataWithInputValue);
        controllers.addSetupInputEventListener("patrolboat", "orientation", "setup_patrolboat_orientation", updateShipPlacementDataWithInputValue);
        controllers.addSetupInputEventListener("patrolboat", "setup_patrolboat_edit", editPlacedShip);
        controllers.addSetupInputEventListener("patrolboat", "setup_patrolboat_place", placeShip);
        
    }

    function updateShipPlacementDataWithInputValue(ship, inputName, inputValue){

        state.shipPlacementData[ship][inputName] = inputValue;
        console.log(state.shipPlacementData[ship]);

    }

    function checkAndEnablePlaceButton(ship) {
            
            const shipData = state.shipPlacementData[ship];
    
            if (
                shipData.x.value !== "" &&
                shipData.y.value !== "" &&
                shipData.orientation.value !== ""
            )
            {
                ui.toggleEnablePlaceShipButton(ship);
            }
    }

    function editPlacedShip(ship){

        // enable 'Place Ship' button
        ui.toggleEnablePlaceShipButton(ship);

        // disable 'Edit' button
        ui.toggleEnableEditPlacedShipButton(ship);

    }

    function placeShip(ship){
        
        // disable 'Place Ship' button
        ui.toggleEnablePlaceShipButton(ship);
        
        // enable 'Edit' button
        ui.toggleEnableEditPlacedShipButton(ship);

        // get shipPlacementData values
        let spdX = state.shipPlacementData[ship].x;
        let spdY = state.shipPlacementData[ship].y;
        let spdOrientation = state.shipPlacementData[ship].orientation;

        // change gameState object's coordinates to be the same as shipPlacementData
        state.gameState.user.fleet[ship].x = spdX;
        state.gameState.user.fleet[ship].y = spdY;
        state.gameState.user.fleet[ship].orientation = spdOrientation;

        // get the gameState values
        let gsX = state.gameState.user.fleet[ship].x;
        let gsY = state.gameState.user.fleet[ship].y;
        let gsOrientation = state.gameState.user.fleet[ship].orientation;

        // change the X coordinate from a number to a letter
        gsX = ui.calculateXCoordinateAsLetter(Number(spdX));

        // show the gameState values in the console
        ui.showInConsole(`${ship} (gs): 'Place Ship' button clicked\n` +
            `X coordinate: ${gsX}\n` +
            `Y coordinate: ${gsY}\n` +
            `Orientation: ${gsOrientation}`
        );

        // remove coordinates from shipPlacementData object

    }

    

    
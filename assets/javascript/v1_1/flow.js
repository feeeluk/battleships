// FLOW - The controller
    // It listens for user actions via controller.js.
    // Passes those actions through logic.js or state.js and tells ui.js when to re-render.
    // It doesn't directly ACTION anything, instead it calls other functions that DO

// IMPORT

    import * as controllers from './controllers.js';
    import * as state from './state.js';
    import * as logic from './logic.js';
    import * as ui from './ui.js';


    export function initialiseApp(){
        
        // set appState UI layer to 'initialisation'
        ui.showLayer("initialisation");
        console.log("change UI to 'initialisation'");

        // add event listeners
        controllers.addEventListeners();
        console.log("add event listeners");

    }

    export function startGame(){

        // Application state object

            // set appState 'activeGame' to true
            state.changeStateOfActiveGame(true);
                console.log("Game active: " + state.appState.activeGame);

            // set appState UI layer to 'setup'
            ui.showLayer("setup");
                console.log("change UI to 'setup'");

        // Game state object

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

    }

    // function endGame(){
        // clear gameState object
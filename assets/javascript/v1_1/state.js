// STATE - The data
    // Holds raw variables (player stats, scores, current phase string)
    // It has zero knowledge of HTML elements and zero knowledge of math rules.
    // It only updates and returns data.
//////////////////////////////////


// OBJECTS
//////////////////////////////////
    
    // Data related to the state of the Application
    export let appState = {
        layer: null,
        activeGame: false,
    };

     // Data related to the state of the Game
    export let gameState = {

        user: {
                homeGrid: null,
                targetGrid: null,
                fleet: null,
        },

        computer: {
            homeGrid: null,
            targetGrid: null,
            fleet: null,
        },

        currentTurn: null,
    };

    // Data for placing the Fleet in the Setup state
    export let shipPlacement = {};


// APPLICATION-WIDE & GAME-WIDE
//////////////////////////////////

    // Change 'activeGame' state of the application to true
    export function setGameAsActive(){

        appState.activeGame = true;

    }
    
    // Change 'activeGame' state of the application to false
    export function setGameAsInactive(){

        appState.activeGame = false;

    }

    // Set player turn as 'user'
    export function changeStateOfPlayerTurnToUser(){

        gameState.currentTurn = "user";

    }

    // Set player turn as 'computer'
    export function changeStateOfPlayerTurnToComputer(){

        gameState.currentTurn = "computer";

    }


// INITIALISATION
//////////////////////////////////

    // Grids
    // ------------------
    
        // Create an empty Grid that can be reused
        function createEmptyGrid(){

            const grid = [];

            for(let row = 0; row < 10; row++)
            {
                grid[row] = [];
                    for(let column = 0; column < 10; column++)
                    {
                        grid[row][column] = null;
                    }
            }

            return grid;
        }

        // Create the 4 Grids used in the game
        export function initialiseGrids(){
            
            gameState.user.homeGrid = createEmptyGrid();
            gameState.user.targetGrid = createEmptyGrid();
            gameState.computer.homeGrid = createEmptyGrid();
            gameState.computer.targetGrid = createEmptyGrid();
        }

    // Fleet
    // ------------------
    
        // Create an empty 'Ship' object that can be reused
        function createShip(id, name, length) {

            const ship = {
                id: id,
                name: name,
                length: length,
                x: null,
                y: null,
                orientation: null,
                sections: [],
            };

            for (let i = 0; i < length; i++)
            {
                ship.sections.push({
                    hit: false,
                    x: null,
                    y: null,
                });

            }

            return ship;
        }

        // Create a fleet of 5 Ships that can reused
        function createFleet(){

            return {
                carrier: createShip(1, 'carrier', 5),
                battleship: createShip(2, 'battleship', 4),
                destroyer: createShip(3, 'destroyer', 3),
                cruiser: createShip(4, 'cruiser', 3),
                patrolBoat: createShip(5, 'patrolBoat', 2)
            };
        }

        // Initialise the 2 Fleets used in the game
        export function initialiseFleet(){
            gameState.user.fleet = createFleet();
            gameState.computer.fleet = createFleet();
        }

    // ShipPlacement
    // ------------------
        
        // Create an empty object to represent each ship within the 'shipPlacement' object
        function createPlacementDetailsForAShip(name){

            const ship = {
                name: name,
                x: null,
                y: null,
                orientation: null,
                editButton: null,
                placeButton: null,
                placed: false,
            };

            return ship;
        }

        // Create a fleet of 5 empty ship objects
        function createPlacementDetailsForFleet(){

            return {
                carrier: createPlacementDetailsForAShip('carrier'),
                battleship: createPlacementDetailsForAShip('battleship'),
                destroyer: createPlacementDetailsForAShip('destroyer'),
                cruiser: createPlacementDetailsForAShip('cruiser'),
                patrolBoat: createPlacementDetailsForAShip('patrolBoat')
            }
        }

        // Initialise the Fleet in the shipPlacement object
        export function initialisePlacementDetailsForFleet(){

            shipPlacement = createPlacementDetailsForFleet();

        }


// SETUP
//////////////////////////////////

    // Get the values from the inputs and store them in the 'shipPlacement' object
    export function updateShipPlacementDetailsWithInputValue(ship, propertyName, value, dataType){

        if(dataType == "number")
        {
            value = Number(value);
        }

        shipPlacement[ship][propertyName] = value;

    }

    // Update the gameState object with Ship placement details 
    export function updateGameStateShipPlacementDetails(ship, x, y, o){
        
        gameState.user.fleet[ship].x = x;
        gameState.user.fleet[ship].y = y;
        gameState.user.fleet[ship].orientation = o;

    }

    // Remove placement details for a Ship from the 'gameState' object
    export function removeGameStateShipPlacementDetails(ship){
        
        gameState.user.fleet[ship].x = null;
        gameState.user.fleet[ship].y = null;
        gameState.user.fleet[ship].orientation = null;
        gameState.user.fleet[ship].sections = [];

    }
    
    // Calculate the grid coordinates for the different sections of a Ship and store them within the gameState object as an array of objects
    export function calculatePlacedShipSections(ship){

        // for loop based on length of ship
        for(let i = 0; i < gameState.user.fleet[ship].length; i++){
            
            if(gameState.user.fleet[ship].orientation === "horizontal")
            {
                gameState.user.fleet[ship].sections[i] = {
                    hit: false,
                    x : gameState.user.fleet[ship].x + i,
                    y : gameState.user.fleet[ship].y,
                };

            }

            else if(gameState.user.fleet[ship].orientation === "vertical")
            {
                gameState.user.fleet[ship].sections[i] = {
                    hit: false,
                    x : gameState.user.fleet[ship].x,
                    y : gameState.user.fleet[ship].y + i,
                };

            }

        }
        
    }

    // Mark the relevant Ship's 'placed' property in 'shipPlacement' as 'true'
    export function confirmShipPlacement(ship){

        shipPlacement[ship].placed = true;

    }

    // Mark the relevant Ship's 'placed' property in 'shipPlacement' as 'false'
    export function cancelShipPlacement(ship){

        shipPlacement[ship].placed = false;
        
    }
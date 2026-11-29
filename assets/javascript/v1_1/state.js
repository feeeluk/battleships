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
    export let shipPlacement = {

            carrier:    {
                            name: document.getElementById("setup_carrier_name"),
                            x: document.getElementById("setup_carrier_x"),
                            y: document.getElementById("setup_carrier_y"),
                            orientation: document.getElementById("setup_carrier_orientation"),
                            editButton: document.getElementById("setup_carrier_edit"),
                            placeButton: document.getElementById("setup_carrier_place"),
                            length: 5,
                            sections: [],
                            placed: false,
                        },
    
            battleship: {
                            name: document.getElementById("setup_battleship_name"),
                            x: document.getElementById("setup_battleship_x"),
                            y: document.getElementById("setup_battleship_y"),
                            orientation: document.getElementById("setup_battleship_orientation"),
                            editButton: document.getElementById("setup_battleship_edit"),
                            placeButton: document.getElementById("setup_battleship_place"),
                            length: 4,
                            sections: [],
                            placed: false,
                        },
    
            destroyer:  {
                            name: document.getElementById("setup_destroyer_name"),
                            x: document.getElementById("setup_destroyer_x"),
                            y: document.getElementById("setup_destroyer_y"),
                            orientation: document.getElementById("setup_destroyer_orientation"),
                            editButton: document.getElementById("setup_destroyer_edit"),
                            placeButton: document.getElementById("setup_destroyer_place"),
                            length: 3,
                            sections: [],
                            placed: false,
                        },
    
            cruiser:    {
                            name: document.getElementById("setup_cruiser_name"),
                            x: document.getElementById("setup_cruiser_x"),
                            y: document.getElementById("setup_cruiser_y"),
                            orientation: document.getElementById("setup_cruiser_orientation"),
                            editButton: document.getElementById("setup_cruiser_edit"),
                            placeButton: document.getElementById("setup_cruiser_place"),
                            length: 3,
                            sections: [],
                            placed: false,
                        },
    
            patrolBoat: {
                            name: document.getElementById("setup_patrolBoat_name"),
                            x: document.getElementById("setup_patrolBoat_x"),
                            y: document.getElementById("setup_patrolBoat_y"),
                            orientation: document.getElementById("setup_patrolBoat_orientation"),
                            editButton: document.getElementById("setup_patrolBoat_edit"),
                            placeButton: document.getElementById("setup_patrolBoat_place"),
                            length: 2,
                            sections: [],
                            placed: false,
                        },
    };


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
    
        // Create an empty Ship that can be reused
        function createShip(id, name, length) {

            const ship = {
                id,
                name,
                length,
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
        function createFleet() {

            return {
                carrier: createShip(1, 'carrier', 5),
                battleship: createShip(2, 'battleship', 4),
                destroyer: createShip(3, 'destroyer', 3),
                cruiser: createShip(4, 'cruiser', 3),
                patrolBoat: createShip(5, 'patrolBoat', 2)
            };
        }

        // Create the 2 Fleets used in the game
        export function initialiseFleet(){
            gameState.user.fleet = createFleet();
            gameState.computer.fleet = createFleet();
        }


// SETUP
//////////////////////////////////

    // Get the values from the inputs and store them in the 'shipPlacement' object
    export function updateShipPlacementDetailsWithInputValue(ship, inputName, inputValue, dataType){

        if(dataType == "number")
        {
            inputValue = Number(inputValue);
        }

        shipPlacement[ship][inputName] = inputValue;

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
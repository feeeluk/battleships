// STATE - The data
    // Holds raw variables (player stats, scores, current phase string)
    // It has zero knowledge of HTML elements and zero knowledge of math rules.
    // It only updates and returns data.

// OBJECTS
    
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
    export let shipPlacementData = {
                carrier:{
                name: document.getElementById("setup_carrier_name"),
                x: document.getElementById("setup_carrier_x"),
                y: document.getElementById("setup_carrier_y"),
                orientation: document.getElementById("setup_carrier_orientation"),
                editButton: document.getElementById("setup_carrier_edit"),
                placeButton: document.getElementById("setup_carrier_place"),
                length: 5,
                segments: [],
            },
    
            battleship:{
                name: document.getElementById("setup_battleship_name"),
                x: document.getElementById("setup_battleship_x"),
                y: document.getElementById("setup_battleship_y"),
                orientation: document.getElementById("setup_battleship_orientation"),
                editButton: document.getElementById("setup_battleship_edit"),
                placeButton: document.getElementById("setup_battleship_place"),
                length: 4,
                segments: [],
            },
    
            destroyer:{
                name: document.getElementById("setup_destroyer_name"),
                x: document.getElementById("setup_destroyer_x"),
                y: document.getElementById("setup_destroyer_y"),
                orientation: document.getElementById("setup_destroyer_orientation"),
                editButton: document.getElementById("setup_destroyer_edit"),
                placeButton: document.getElementById("setup_destroyer_place"),
                length: 3,
                segments: [],
            },
    
            cruiser:{
                name: document.getElementById("setup_cruiser_name"),
                x: document.getElementById("setup_cruiser_x"),
                y: document.getElementById("setup_cruiser_y"),
                orientation: document.getElementById("setup_cruiser_orientation"),
                editButton: document.getElementById("setup_cruiser_edit"),
                placeButton: document.getElementById("setup_cruiser_place"),
                length: 3,
                segments: [],
            },
    
            patrolBoat:{
                name: document.getElementById("setup_patrolBoat_name"),
                x: document.getElementById("setup_patrolBoat_x"),
                y: document.getElementById("setup_patrolBoat_y"),
                orientation: document.getElementById("setup_patrolBoat_orientation"),
                editButton: document.getElementById("setup_patrolBoat_edit"),
                placeButton: document.getElementById("setup_patrolBoat_place"),
                length: 2,
                segments: [],
            },
    };

// INITIALISATION

    // GRIDS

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

        export function initialiseGrids(){
            
            gameState.user.homeGrid = createEmptyGrid();
            gameState.user.targetGrid = createEmptyGrid();
            gameState.computer.homeGrid = createEmptyGrid();
            gameState.computer.targetGrid = createEmptyGrid();
        }

    // FLEET

        function createShip(id, name, length) {

            const ship = {
                id,
                name,
                length,
                x: null,
                y: null,
                orientation: null,
                sections: []
            };

            for (let i = 0; i < length; i++)
            {
                ship.sections.push({
                    hit: false
                });
            }

            return ship;
        }

        function createFleet() {

            return [
                createShip(1, 'Carrier', 5),
                createShip(2, 'Battleship', 4),
                createShip(3, 'Destroyer', 3),
                createShip(4, 'Cruiser', 3),
                createShip(5, 'Patrol Boat', 2)
            ];
        }

        export function initialiseFleet(){
            gameState.user.fleet = createFleet();
            gameState.computer.fleet = createFleet();
        }

        // FUNCTIONS

            // GAMEWIDE

            export function changeStateOfActiveGame(newState){

                appState.activeGame = newState;

            }

            export function changeStateOfPlayerTurn(newState){

                gameState.currentTurn = newState;

            }

            // SETUP

            
// LOGIC - The brains
    // Handles score calculations, and rule validations
    // Zero DOM, zero state mutation
    // It calculates outcomes (e.g., did the player win?, what is the score?)
//////////////////////////////////

// SETUP

    // Given the name of the current Ship, what is the name of the next Ship in the sequence?
    export function whatIsTheNextShip(currentShip){
        
        let nextShip = "";
        
        switch(currentShip){
            case "carrier":
                nextShip = "battleship"
                break;
            
            case "battleship":
                nextShip = "destroyer"
                break;

            case "destroyer":
                nextShip = "cruiser"
                break;
            
            case "cruiser":
                nextShip = "patrolBoat"
                break;
            
            case "patrolBoat":
                nextShip = "none"
                break;
            
        }

        return nextShip;
    }
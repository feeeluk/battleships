// USER INTERFACE - The view
    // The sole owner of the DOM and the CSS screen layers
    // The only file allowed to query the DOM
    // It controls showing and hiding the CSS layers, rendering text to the screen, showing text in console
    // It takes data passed to it and displays it

    export function showLayer(layerName) {

        // Get all elements with the class 'layer' and hide them
        const layers = document.querySelectorAll('.layer');

            layers.forEach(layer => {
            
                layer.style.visibility = "hidden";
        });

        // Find the specific target layer and make it visible
        const targetLayer = document.getElementById(layerName);

        if (targetLayer){

            targetLayer.style.visibility = "visible";

        }
        
        else {

            console.error(`Layer with ID "${layerName}" not found!`);
            
        }

    }

    // SETUP

    export function toggleEnableEditPlacedShipButton(ship){

        const buttonId = "setup_" + ship + "_edit";
        const placeButton = document.getElementById(buttonId);

        placeButton.classList.toggle("disabled");
    }
    
    export function toggleEnablePlaceShipButton(ship){

        const buttonId = "setup_" + ship + "_place";
        const placeButton = document.getElementById(buttonId);

        placeButton.classList.toggle("disabled");
    }
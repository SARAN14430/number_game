import React from "react";

function Result({secretNumber, term}) {
    let result;
    if (term) {
    if(term > secretNumber) {
        result = 'Higher'
    }
    else if(term < secretNumber) {
        result = 'Lower'
    }
    else if(term == secretNumber) {
        result = 'Yeah you guessed right!'
    }
    else {
        result = 'Enter the valid input'
    }
}
    return <h3> You Guessed: {result} </h3>
}

export default Result;
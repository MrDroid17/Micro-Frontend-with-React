import React from "react";
import ReactDOM from "react-dom";
// mount fn to start up the app


const mount =  (el) =>{
    ReactDOM.render(
        <h1>Hi this is marketing Team</h1>, el
    )
}

// if we are in development and in isolation
if(process.env.NODE_ENV === "development"){
    const marketingDevRoot = document.querySelector('#_marketing-root');
    if(marketingDevRoot) mount(marketingDevRoot);
} 


// call mount immediately


// we are running through container



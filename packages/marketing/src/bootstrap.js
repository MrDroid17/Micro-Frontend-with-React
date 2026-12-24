import React from "react";
import ReactDOM from "react-dom";
import App from "./App";
// mount fn to start up the app


const mount = (el) => {
    ReactDOM.render(
        <App />, el
    )
}

// if we are in development and in isolation
if (process.env.NODE_ENV === "development") {
    const marketingDevRoot = document.querySelector('#_marketing-root');

    // call mount immediately
    if (marketingDevRoot) mount(marketingDevRoot);
}

// we are running through container
export { mount };
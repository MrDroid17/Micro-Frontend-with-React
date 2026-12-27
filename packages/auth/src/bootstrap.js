import React from "react";
import ReactDOM from "react-dom";
import { createMemoryHistory, createBrowserHistory } from "history";
import App from "./App";
// mount fn to start up the app

const mount = (el, { onSignIn, onNavigate, defaultHistory, initialPath = "/" } = {}) => {

    const history = defaultHistory || createMemoryHistory({
        initialEntries: [initialPath]
    });
    if (onNavigate) {
        history.listen(onNavigate);
    }

    ReactDOM.render(
        <App onSignIn={onSignIn} history={history} />, el
    )

    return {
        onParentNavigate({ pathname: nextPathname }) {
            const { pathname } = history.location;
            if (pathname !== nextPathname) {
                history.push(nextPathname);
            }
        }
    }
}

// if we are in development and in isolation
if (process.env.NODE_ENV === "development") {
    const marketingDevRoot = document.querySelector('#_auth-root');

    // call mount immediately
    if (marketingDevRoot) mount(marketingDevRoot, { defaultHistory: createBrowserHistory() });
}

// we are running through container
export { mount };
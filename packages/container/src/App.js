import React from "react";
import { StylesProvider, createGenerateClassName } from "@material-ui/core/styles";
import MarketingApp from "./components/MarketingApp";
import Header from "./components/Header";
import { BrowserRouter } from "react-router-dom";

const generateClassName = createGenerateClassName({
    productionPrefix: 'container',
    seed: 'container'
})

const App = () => {
    return (
        <StylesProvider generateClassName={generateClassName}>

            <BrowserRouter>
                <Header />
                < MarketingApp />
            </BrowserRouter>
        </StylesProvider>
    )
}

export default App;
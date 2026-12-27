import { merge } from "webpack-merge";
import commonConfig from "./webpack.common.js";
import ModuleFederationPlugin from "webpack/lib/container/ModuleFederationPlugin.js";
import packageJSON from "../package.json" with {type: 'json'};

const devConfig = {
    mode: 'development',
    output: {
        publicPath: 'http://localhost:8082/'
    },
    devServer: {
        port: 8082,
        historyApiFallback: {
            index: '/index.html'
        }
    },
    plugins: [
        new ModuleFederationPlugin({
            name: 'auth',
            filename: 'remoteEntry.js',
            exposes: {
                './Auth': './src/bootstrap'
            },
            shared: packageJSON.dependencies
        })
    ]
}
export default merge(commonConfig, devConfig);
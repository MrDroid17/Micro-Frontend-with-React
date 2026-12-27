import { merge } from "webpack-merge";
import commonConfig from "./webpack.common.js";
import ModuleFederationPlugin from "webpack/lib/container/ModuleFederationPlugin.js";
import packageJSON from "../package.json" with {type: 'json'};

const devConfig = {
    mode: 'development',
    output: {
        publicPath: 'http://localhost:8081/'
    },
    devServer: {
        port: 8081,
        historyApiFallback: {
            index: '/index.html'
        }
    },
    plugins: [
        new ModuleFederationPlugin({
            name: 'marketing',
            filename: 'remoteEntry.js',
            exposes: {
                './Marketing': './src/bootstrap'
            },
            shared: packageJSON.dependencies
        })
    ]
}
export default merge(commonConfig, devConfig);
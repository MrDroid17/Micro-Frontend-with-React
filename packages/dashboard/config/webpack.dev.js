import { merge } from "webpack-merge";
import commonConfig from "./webpack.common.js";
import ModuleFederationPlugin from "webpack/lib/container/ModuleFederationPlugin.js";
import HtmlWebpackPlugin from 'html-webpack-plugin';
import packageJSON from "../package.json" with {type: 'json'};

const devConfig = {
    mode: 'development',
    output: {
        publicPath: 'http://localhost:8083/'
    },
    devServer: {
        port: 8083,
        historyApiFallback: {
            index: '/index.html'
        },
        headers: {
            'Access-Control-Allow-Origin': '*',
        }
    },
    plugins: [
        new ModuleFederationPlugin({
            name: 'dashboard',
            filename: 'remoteEntry.js',
            exposes: {
                './Dashboard': './src/bootstrap'
            },
            shared: packageJSON.dependencies
        }),
        new HtmlWebpackPlugin({
            template: './public/index.html'
        })
    ]
}
export default merge(commonConfig, devConfig);
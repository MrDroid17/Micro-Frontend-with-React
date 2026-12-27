import { merge } from 'webpack-merge';
import ModuleFederationPlugin from 'webpack/lib/container/ModuleFederationPlugin.js';
import commonConfig from './webpack.common.js';
import packageJson from '../package.json' with {type: 'json'};

const prodConfig = {
    mode: 'production',
    output: {
        filename: '[name].[contenthash].js',
        publicPath: '/dashboard/latest/'
    },
    plugins: [
        new ModuleFederationPlugin({
            name: 'dashboard',
            filename: 'remoteEntry.js',
            exposes: {
                './Dashboard': './src/bootstrap' // this is the file that will be exposed to other applications
            },
            shared: packageJson.dependencies
        }),
    ],
}




export default merge(commonConfig, prodConfig);
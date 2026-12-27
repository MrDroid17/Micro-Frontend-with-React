import { merge } from "webpack-merge";
import ModuleFederationPlugin from "webpack/lib/container/ModuleFederationPlugin.js";
import commonConfig from "./webpack.common.js";
import packageJson from '../package.json' with {type: 'json'};

const domain = process.env.PRODUCTION_DOMAIN;

const prodConfig = {
    mode: 'production',
    output: {
        filename: '[name].[contenthash].js',
        publicPath: '/container/latest/'
    },
    plugins: [
        new ModuleFederationPlugin({
            name: 'container',
            remotes: {
                // assume that is the domain where marketing is deployed
                marketing: `marketing@${domain}/marketing/latest/remoteEntry.js`,
                // assume that is the domain where auth is deployed
                auth: `auth@${domain}/auth/latest/remoteEntry.js`,
                // assume that is the domain where dashboard is deployed
                dashboard: `dashboard@${domain}/dashboard/latest/remoteEntry.js`
            },
            shared: packageJson.dependencies
        }),
    ],

}

export default merge(commonConfig, prodConfig);
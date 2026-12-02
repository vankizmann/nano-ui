const path = require("path");
const webpack = require("webpack");
const TerserPlugin = require("terser-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");

let themes = {
    './src/index.scss': './nano-ui.css',
    './themes/default/example.scss': './themes/default.css',
    // './themes/webservy/example.scss': './themes/webservy.css',
};

let libJs = {
    entry: ["./src/index.esm.ts"],
    optimization: {
        splitChunks: false, runtimeChunk: false
    },
    module: {
        parser: {
            javascript: {
                dynamicImportMode: 'eager'
            }
        },
        rules: [
            {
                test: /.c?jsx?$/,
                include: [
                    path.resolve('src'),
                    path.resolve('node_modules/@kizmann/pico-js'),
                ],
                loader: 'babel-loader',
                options: {
                    configFile: path.resolve('babel.config.cjs')
                },
            },
            {
                test: /.ts$/,
                include: [
                    path.resolve('src'),
                    path.resolve('node_modules/@kizmann/pico-js'),
                ],
                loader: 'babel-loader',
                options: {
                    configFile: path.resolve('babel.config.cjs')
                },
            }
        ],
    },
    externals: {
        'vue': {
            root: 'Vue', commonjs2: 'vue', commonjs: 'vue', amd: 'vue'
        },
        'moment': {
            root: 'moment', commonjs2: 'moment', commonjs: 'moment', amd: 'moment'
        },
        '@kizmann/pico-js': {
            root: 'pi', commonjs2: '@kizmann/pico-js', commonjs: '@kizmann/pico-js', amd: '@kizmann/pico-js'
        }
    },
    plugins: []
};

let themeFn = (entry, target) => ({
    entry: [entry],
    stats: {
        loggingDebug: ["sass-loader"],
    },
    module: {
        rules: [
            {
                test: /\.scss$/,
                include: [
                    path.resolve(entry.replace(/\/[^\/]+\.scss$/, ''))
                ],
                use: [
                    MiniCssExtractPlugin.loader, 'css-loader', 'postcss-loader', 'sass-loader'
                ]
            }
        ],

    },
    plugins: [
        new MiniCssExtractPlugin({
            filename: target
        })
    ],
    output: {
        filename: ".ignore.js", path: path.resolve(__dirname, "dist"),
    }
});

module.exports = function (env, argv) {

    libJs.mode = argv.mode || 'development';

    if ( argv.mode === 'development' ) {
        libJs.devtool = 'eval-source-map';
    }

    if ( argv.mode === 'production' ) {
        libJs.devtool = 'source-map';
    }

    /**
     * @const __dirname
     */

    // A real ES module, so bundlers and CDNs import it as one; vue and
    // pico-js stay imports. Until 3.0.1 this file held the UMD build below.
    let moduleJsBundle = Object.assign({}, libJs, {

        experiments: {
            outputModule: true,
        },

        externalsType: 'module',

        externals: {
            'vue': 'vue', '@kizmann/pico-js': '@kizmann/pico-js',
        },

        output: {
            filename: "nano-ui.esm.js",
            path: path.resolve(__dirname, "dist"),
            library: {
                type: 'module',
            },
        },

    });

    // UMD for require(), AMD and plain script tags (globals Vue and pi);
    // globalThis instead of self lets it load in Node.
    let umdJsBundle = Object.assign({}, libJs, {

        output: {
            filename: "nano-ui.umd.cjs",
            path: path.resolve(__dirname, "dist"),
            globalObject: 'globalThis',
            library: {
                name: 'Nano', type: 'umd',
            },
        },

    });

    let themeList = [];

    Object.keys(themes).forEach((key, index) => {
        themeList[index] = themeFn(key, themes[key]);
    });

    if ( argv.mode === 'development' ) {
        return [
            moduleJsBundle, umdJsBundle, ...themeList
        ];
    }

    let loaderOptions = new webpack.LoaderOptionsPlugin({
        minimize: true
    });

    // Both bundles share the plugin list of libJs, so one push covers them.
    libJs.plugins.push(loaderOptions);

    themeList.forEach((cfg) => {
        cfg.plugins.push(loaderOptions);
    });

    let terserOptions = {
        mangle: true
    };

    let terser = new TerserPlugin({
        terserOptions, extractComments: false,
    });

    let optimization = {
        minimize: true, minimizer: []
    };

    optimization.minimizer.push(terser);

    moduleJsBundle.optimization = optimization;
    umdJsBundle.optimization = optimization;

    themeList.forEach((cfg) => {
        cfg.optimization = optimization;
    });

    return [
        moduleJsBundle, umdJsBundle, ...themeList
    ];
}
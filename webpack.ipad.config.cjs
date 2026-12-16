const path = require('path')
const webpack = require('webpack')
const WebpackDevServer = require('webpack-dev-server')
const HtmlWebpackPlugin = require('html-webpack-plugin')

const config = {
    mode: 'development',

    context: __dirname,

    entry: './src/main.tsx',

    output: {
        path: path.resolve(__dirname, 'dist-ipad'),
        filename: 'bundle.js',
        publicPath: '/',
        clean: true,
        hashFunction: 'sha256'
    },

    devtool: false,

    cache: false,

    resolve: {
        extensions: ['.tsx', '.ts', '.jsx', '.js', '.json'],
        alias: {
            '@': path.resolve(__dirname, 'src')
        }
    },

    module: {
        rules: [
            {
                oneOf: [
                    // RAW 파일 처리
                    {
                        resourceQuery: query =>
                            query.includes('raw'),
                        type: 'asset/source'
                    },

                    // TXT 파일 처리
                    {
                        test: filename =>
                            filename.toLowerCase().endsWith('.txt'),
                        type: 'asset/source'
                    },

                    // React + TypeScript
                    {
                        test: /\.[jt]sx?$/,
                        exclude: /node_modules/,
                        use: {
                            loader: 'babel-loader',
                            options: {
                                presets: [
                                    [
                                        '@babel/preset-react',
                                        { runtime: 'automatic' }
                                    ],
                                    '@babel/preset-typescript'
                                ]
                            }
                        }
                    },

                    // CSS Modules
                    {
                        test: /\.module\.css$/,
                        use: [
                            'style-loader',
                            {
                                loader: 'css-loader',
                                options: {
                                    modules: {
                                        namedExport: false,
                                        localIdentName:
                                            '[name]__[local]--[hash:base64:5]',
                                        localIdentHashFunction: 'sha256'
                                    }
                                }
                            }
                        ]
                    },

                    // 일반 CSS
                    {
                        test: /\.css$/,
                        use: [
                            'style-loader',
                            'css-loader'
                        ]
                    },

                    // 이미지 및 SVG
                    {
                        test: /\.(png|jpe?g|gif|svg|webp|ico)$/i,
                        type: 'asset/resource'
                    },

                    // 폰트
                    {
                        test: /\.(woff2?|ttf|otf|eot)$/i,
                        type: 'asset/resource'
                    }
                ]
            }
        ]
    },

    plugins: [
        new HtmlWebpackPlugin({
            templateContent: `
                <!DOCTYPE html>
                <html lang="ko">
                    <head>
                        <meta charset="UTF-8">
                        <meta name="viewport"
                            content="width=device-width, initial-scale=1.0">
                        <title>iPad Preview</title>
                    </head>
                    <body>
                        <div id="root"></div>
                    </body>
                </html>
            `
        }),

        new webpack.DefinePlugin({
            'import.meta.env.BASE_URL': JSON.stringify('/'),
            'import.meta.env.MODE': JSON.stringify('development'),
            'import.meta.env.DEV': true,
            'import.meta.env.PROD': false
        })
    ],

    optimization: {
        minimize: false
    },

    stats: {
        errorDetails: true
    },

    watchOptions: {
        poll: 1000,
        ignored: /node_modules/
    },

    devServer: {
        host: '127.0.0.1',
        port: 5173,

        static: {
            directory: path.resolve(__dirname, 'public'),
            watch: false
        },

        historyApiFallback: true,

        hot: false,
        liveReload: true,
        open: false
    }
}

module.exports = config

if (require.main === module && process.argv.includes('--build')) {
    webpack(config, (error, stats) => {
        if (error) {
            console.error(error)
            process.exitCode = 1
            return
        }

        console.log(stats.toString())
        if (stats.hasErrors()) process.exitCode = 1
    })
} else if (require.main === module) {
    console.log('iPad config loaded - RAW enabled')

    const compiler = webpack(config)

    const server = new WebpackDevServer(
        config.devServer,
        compiler
    )

    server.start().catch(error => {
        console.error(error)
        process.exitCode = 1
    })
}

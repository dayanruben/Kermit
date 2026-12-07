// Taken from https://github.com/touchlab/kjwt/blob/main/karma.config.d/config.js

config.client = config.client || {}
config.client.mocha = config.client.mocha || {}
config.client.mocha.timeout = '6000s'
config.browserNoActivityTimeout = 6000000
config.browserDisconnectTimeout = 6000000

if (process.env.CI === 'true') {
    config.captureTimeout = 180000
}

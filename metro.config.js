const { getDefaultConfig } = require('expo/metro-config')

const config = getDefaultConfig(__dirname)

// 1. Add 'lottie' to asset extensions so Metro recognizes them
config.resolver.assetExts.push('lottie')

module.exports = config

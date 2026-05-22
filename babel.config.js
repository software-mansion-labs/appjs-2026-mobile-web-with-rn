const reactStrictPreset = require('react-strict-dom/babel-preset');

function getPlatform(caller) {
  return caller && caller.platform;
}

function getIsDev(caller) {
  if (caller?.isDev != null) return caller.isDev;
  return process.env.BABEL_ENV === 'development' || process.env.NODE_ENV === 'development';
}

module.exports = function (api) {
  const platform = api.caller(getPlatform);
  const dev = api.caller(getIsDev);

  return {
    plugins: [['react-native-unistyles/plugin', {root: 'src'}]],
    presets: [
      // Expo's babel preset
      'babel-preset-expo',
      // React Strict DOM's babel preset
      [
        reactStrictPreset,
        {
          debug: dev,
          dev,
          platform,
        },
      ],
    ],
  };
};

const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const config = {
  resolver: {
    // Don't watch Android native build artifacts. CMake/NDK churns temp dirs
    // under android/app/.cxx during the native build; on Windows (no Watchman)
    // Metro's fallback watcher crashes with ENOENT when those dirs are deleted
    // mid-watch. Ignoring them keeps Metro stable while a native build runs.
    blockList: /[\/\\]android[\/\\](app[\/\\])?(\.cxx|build|\.gradle)[\/\\].*/,
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);

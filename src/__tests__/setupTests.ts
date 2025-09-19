import '@testing-library/jest-native/extend-expect';

// Mock react-native modules
jest.mock('react-native', () => ({
  StyleSheet: {
    create: jest.fn((styles) => styles),
    flatten: jest.fn((styles) => styles),
  },
  View: 'View',
  Text: 'Text',
  TouchableOpacity: 'TouchableOpacity',
  TouchableHighlight: 'TouchableHighlight',
  TouchableWithoutFeedback: 'TouchableWithoutFeedback',
  TouchableNativeFeedback: Object.assign(
    jest.fn().mockImplementation(({ children, ...props }) => children),
    { SelectableBackground: jest.fn(() => ({})) }
  ),
  Pressable: 'Pressable',
  ScrollView: 'ScrollView',
  Switch: 'Switch',
  TextInput: 'TextInput',
  Platform: {
    OS: 'ios',
    select: jest.fn((obj) => obj.ios),
  },
  Dimensions: {
    get: jest.fn(() => ({ width: 375, height: 812 })),
  },
  Alert: {
    alert: jest.fn(),
  },
}));

// Mock the Freshpaint module using inline definition
jest.mock('@freshpaint/freshpaint-react-native', () => ({
  __esModule: true,
  default: {
    init: jest.fn(),
    identify: jest.fn(),
    track: jest.fn(),
    group: jest.fn(),
    reset: jest.fn(),
    setOptOut: jest.fn(),

    addInitialEventProperties: jest.fn(),
    addEventProperties: jest.fn(),
    removeEventProperty: jest.fn(),

    autotrackPress: jest.fn(),
    autotrackSwitchChange: jest.fn(),
    autocaptureScrollView: jest.fn(),
    autocaptureTextInput: jest.fn(),

    autocaptureTrack: jest.fn(),
    autocaptureTextInputChange: jest.fn(),
    withReactNavigationAutotrack: jest.fn((component) => component),
    withFreshpaintTouchableAutocapture: jest.fn((component) => component),
    withFreshpaintPressableAutocapture: jest.fn((component) => component),
    withFreshpaintTextInputAutocapture: jest.fn((component) => component),

    Ignore: jest.fn().mockImplementation(({ children }) => children),
    IgnoreTargetText: jest.fn().mockImplementation(({ children }) => children),
    withFreshpaintIgnore: jest.fn((component) => component),

    reduxMiddleware: jest.fn(() => (next: any) => (action: any) => next(action)),
  },
}));


// Mock Expo modules
jest.mock('expo-splash-screen', () => ({
  hideAsync: jest.fn(() => Promise.resolve()),
  preventAutoHideAsync: jest.fn(() => Promise.resolve()),
}));

jest.mock('expo-asset', () => ({
  Asset: {
    loadAsync: jest.fn(() => Promise.resolve()),
  },
}));

// Mock navigation assets
jest.mock('@react-navigation/elements', () => ({
  Assets: [],
}));

// Mock navigation
jest.mock('@react-navigation/native', () => {
  const actual = jest.requireActual('@react-navigation/native');
  return {
    ...actual,
    useNavigation: () => ({
      navigate: jest.fn(),
      goBack: jest.fn(),
    }),
    useRoute: () => ({
      params: {},
    }),
  };
});
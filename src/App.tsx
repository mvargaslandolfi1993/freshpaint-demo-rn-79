import { Assets as NavigationAssets } from "@react-navigation/elements";
import { Asset } from "expo-asset";
import * as SplashScreen from "expo-splash-screen";
import * as React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Navigation } from "./navigation";
//@ts-ignore
import Freshpaint from "@freshpaint/freshpaint-react-native";

// Initialize analytics
Freshpaint.init("cd9d9c79-642f-471f-ab76-7804593ca3c2");

// Initialize navigation tracking
const FreshpaintNavigationContainer = Freshpaint.withReactNavigationAutotrack(Navigation);

// Development error handlers
if (__DEV__) {
  ErrorUtils.setGlobalHandler((error, isFatal) => {
    console.error("JS Error:", { error, isFatal, stack: error.stack });
  });

  globalThis.addEventListener?.("unhandledrejection", (event) => {
    console.error("Unhandled Promise:", {
      reason: event.reason,
      stack: event.reason?.stack,
    });
  });
}

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  errorView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ff0000',
    marginBottom: 10,
  },
  errorMessage: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
  errorStack: {
    fontSize: 12,
    color: '#666',
    marginTop: 10,
    padding: 10,
    backgroundColor: '#f5f5f5',
  },
});

// Error Boundary Component
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { error: Error | null }
> {
  state: { error: Error | null } = { error: null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('App Error:', { error, errorInfo });
  }

  render() {
    if (this.state.error) {
      return (
        <View style={styles.errorView}>
          <Text style={styles.errorTitle}>Error en la aplicación</Text>
          <Text style={styles.errorMessage}>
            {this.state.error.message}
          </Text>
          {__DEV__ && this.state.error?.stack && (
            <Text style={styles.errorStack}>{this.state.error.stack}</Text>
          )}
        </View>
      );
    }

    return this.props.children;
  }
}

export function App() {
  const [assetsLoaded, setAssetsLoaded] = React.useState(false);

  // Load required assets
  React.useEffect(() => {
    async function loadAssets() {
      try {
        await Asset.loadAsync([
          ...NavigationAssets,
          require("./assets/newspaper.png"),
          require("./assets/bell.png"),
        ]);
        setAssetsLoaded(true);
      } catch (error) {
        console.error('Error loading assets:', error);
      }
    }

    loadAssets();
  }, []);

  // Ensure splash screen is hidden
  React.useEffect(() => {
    const timer = setTimeout(() => {
      SplashScreen.hideAsync().catch(console.error);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (!assetsLoaded) {
    return null;
  }

  return (
    <ErrorBoundary>
      <View style={styles.container}>
    <FreshpaintNavigationContainer>
      <Navigation
        linking={{
          enabled: "auto",
              prefixes: ["helloworld://"],
        }}
        onReady={() => {
              SplashScreen.hideAsync().catch(console.error);
        }}
      />
    </FreshpaintNavigationContainer>
      </View>
    </ErrorBoundary>
  );
}

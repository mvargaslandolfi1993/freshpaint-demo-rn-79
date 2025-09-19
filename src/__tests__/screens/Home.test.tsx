//@ts-ignore
import Freshpaint from "@freshpaint/freshpaint-react-native";
import React, { act } from "react";
import { render, fireEvent } from "@testing-library/react-native";
import { Home } from "../../navigation/screens/Home";

describe("Home Screen - Freshpaint Tracking Verification", () => {
  beforeEach(() => {
    jest.useFakeTimers(); // 👈 Activamos fake timers
    jest.clearAllMocks();
  });

  afterEach(() => {
    jest.useRealTimers(); // 👈 Limpiamos fake timers
  });

  describe("Component Mount - Property Setup", () => {
    it("should set initial event properties when component mounts", () => {
      render(<Home />);

      // Verify initial properties are set
      expect(Freshpaint.addInitialEventProperties).toHaveBeenCalledTimes(1);
      expect(Freshpaint.addInitialEventProperties).toHaveBeenCalledWith({
        app_version: "1.0.0",
        platform: "ios", // from Platform.OS mock
      });
    });

    it("should set event properties when component mounts", () => {
      render(<Home />);

      // Verify event properties are set
      expect(Freshpaint.addEventProperties).toHaveBeenCalledTimes(1);
      expect(Freshpaint.addEventProperties).toHaveBeenCalledWith({
        last_screen: "FreshpaintDemo",
      });
    });
  });

  describe("Component Rendering", () => {
    it("should render all interactive components with testIDs", () => {
      const { getByTestId } = render(<Home />);

      // Verify all testID components are rendered
      expect(getByTestId("demo-switch")).toBeTruthy();
      expect(getByTestId("demo-text-input")).toBeTruthy();
    });

    it("should render main sections and titles", () => {
      const { getByText } = render(<Home />);

      // Verify main sections are rendered
      expect(getByText("Freshpaint Demo")).toBeTruthy();
      expect(getByText("1. Switch Tracking")).toBeTruthy();
      expect(getByText("2. TextInput Tracking")).toBeTruthy();
      expect(getByText("3. Touchable Components Tracking")).toBeTruthy();
      expect(getByText("4. Pressable Tracking")).toBeTruthy();
      expect(getByText("6. Ignored Components")).toBeTruthy();
    });
  });

  describe("User Identification - identify() calls", () => {
    it("should send correct identify event when identifying user", () => {
      const { getByPlaceholderText, getByText } = render(<Home />);

      const userIdInput = getByPlaceholderText("Enter User ID");
      const identifyButton = getByText("Identify User");

      jest.clearAllMocks();

      fireEvent.changeText(userIdInput, "user123");
      fireEvent.press(identifyButton);

      expect(Freshpaint.identify).toHaveBeenCalledTimes(1);
      expect(Freshpaint.identify).toHaveBeenCalledWith("user123", {
        email: "user123@example.com",
        subscription_type: "premium",
        last_login: expect.any(String),
      });
    });

    it("should handle empty user ID in identify calls", () => {
      const { getByText } = render(<Home />);

      const identifyButton = getByText("Identify User");

      jest.clearAllMocks();

      fireEvent.press(identifyButton);

      expect(Freshpaint.identify).toHaveBeenCalledTimes(1);
      expect(Freshpaint.identify).toHaveBeenCalledWith("", expect.any(Object));
    });
  });

  describe("Group Assignment - group() calls", () => {
    it("should send correct group event when assigning group", () => {
      const { getByPlaceholderText, getByText } = render(<Home />);

      const groupIdInput = getByPlaceholderText("Enter Group ID");
      const groupButton = getByText("Assign Group");

      jest.clearAllMocks();

      fireEvent.changeText(groupIdInput, "team-alpha");
      fireEvent.press(groupButton);

      expect(Freshpaint.group).toHaveBeenCalledTimes(1);
      expect(Freshpaint.group).toHaveBeenCalledWith("team-alpha", {
        group_type: "team",
        group_plan: "enterprise",
        member_count: 5,
      });
    });

    it("should handle empty group ID in group calls", () => {
      const { getByText } = render(<Home />);

      const groupButton = getByText("Assign Group");

      jest.clearAllMocks();

      fireEvent.press(groupButton);

      expect(Freshpaint.group).toHaveBeenCalledTimes(1);
      expect(Freshpaint.group).toHaveBeenCalledWith("", expect.any(Object));
    });
  });

  describe("Custom Event Tracking - track() calls", () => {
    it("should send correct track event for custom actions", () => {
      const { getByText } = render(<Home />);

      const customEventButton = getByText("Send Custom Event");

      jest.clearAllMocks();

      fireEvent.press(customEventButton);

      expect(Freshpaint.track).toHaveBeenCalledWith("custom_demo_action", {
        action_type: "button_click",
        screen: "demo",
        timestamp: expect.any(String),
      });
    });
  });

  describe("State Management - reset() calls", () => {
    it("should call Freshpaint.reset when resetting state", () => {
      const { getByText } = render(<Home />);

      const resetButton = getByText("Reset State");

      jest.clearAllMocks();

      fireEvent.press(resetButton);

      expect(Freshpaint.reset).toHaveBeenCalledTimes(1);
      expect(Freshpaint.reset).toHaveBeenCalledWith();
    });
  });

  describe("Property Management - removeEventProperty() calls", () => {
    it("should call removeEventProperty when removing properties", () => {
      const { getByText } = render(<Home />);

      const removePropertyButton = getByText("Remove Property");

      jest.clearAllMocks();

      fireEvent.press(removePropertyButton);

      expect(Freshpaint.removeEventProperty).toHaveBeenCalledTimes(1);
      expect(Freshpaint.removeEventProperty).toHaveBeenCalledWith(
        "last_screen"
      );
    });
  });

  describe("Interactive Components", () => {
    it("should handle switch component interactions", () => {
      const { getByTestId } = render(<Home />);

      const demoSwitch = getByTestId("demo-switch");

      fireEvent(demoSwitch, "valueChange", true);

      expect(Freshpaint.autotrackSwitchChange).toHaveBeenCalledTimes(1);
      expect(Freshpaint.autotrackSwitchChange).toHaveBeenCalledWith(
        "toggle",
        expect.objectContaining({
          testID: "demo-switch",
          value: "isEnabled", // asegúrate que esto es lo esperado (ver nota abajo)
          component: "Switch",
        })
      );
    });

    it("should handle TextInput component interactions", async () => {
    
      const { getByTestId } = render(<Home />);

      const demoTextInput = getByTestId("demo-text-input");

      const trackMock = jest.fn();

        const InstrumentedInput = Freshpaint.withFreshpaintTextInputAutocapture(demoTextInput);
      jest.clearAllMocks();

      // Trigger text change events
      //   fireEvent.changeText(demoTextInput, "test text");
      fireEvent(demoTextInput, "change", {
        nativeEvent: { text: "test text" },
      });

      // El babel plugin usa un debounce de 1000ms según el código
      await act(async () => {
        jest.advanceTimersByTime(2000);
      });

                expect(Freshpaint.withFreshpaintTextInputAutocapture(demoTextInput)).toHaveBeenCalledTimes(1);
    //   expect(Freshpaint.withFreshpaintTextInputAutocapture()).toHaveBeenCalledWith(
    //     "text_edit", // eventType según el código del plugin
    //     expect.objectContaining({
    //       testID: "demo-text-input",
    //     })
    //   );
    });

    it("should handle TouchableOpacity component interactions", () => {
      const { getByText } = render(<Home />);

      const touchableOpacity = getByText("TouchableOpacity");

      fireEvent.press(touchableOpacity);

      // Verificar que el componente responde al press
      expect(touchableOpacity).toBeTruthy();
    });

    it("should handle Pressable component interactions", () => {
      const { getByText } = render(<Home />);

      const pressable = getByText("Pressable");

      fireEvent.press(pressable);

      // Verificar que el componente responde al press
      expect(pressable).toBeTruthy();
    });

    it("should handle API TouchableOpacity buttons correctly", () => {
      const { getByText } = render(<Home />);

      // Test all API buttons
      const buttons = [
        "Identify User",
        "Assign Group",
        "Send Custom Event",
        "Reset State",
        "Remove Property",
      ];

      buttons.forEach((buttonText) => {
        const button = getByText(buttonText);

        fireEvent.press(button);

        // Verificar que el botón existe y es presionable
        expect(button).toBeTruthy();
      });
    });

    it("should handle wrapped TouchableHighlight component", () => {
      const { getByText } = render(<Home />);

      const trackedHighlight = getByText("TouchableHighlight (Tracked)");

      fireEvent.press(trackedHighlight);

      // Verificar que el componente está wrapeado correctamente
      expect(trackedHighlight).toBeTruthy();
    });

    it("should handle wrapped TouchableWithoutFeedback component", () => {
      const { getByText } = render(<Home />);

      const trackedWithoutFeedback = getByText(
        "TouchableWithoutFeedback (Tracked)"
      );

      fireEvent.press(trackedWithoutFeedback);

      // Verificar que el componente está wrapeado correctamente
      expect(trackedWithoutFeedback).toBeTruthy();
    });

    it("should handle TouchableNativeFeedback on Android", () => {
      // Mock Platform.OS to be android for this test
      const originalOS = require("react-native").Platform.OS;
      require("react-native").Platform.OS = "android";

      const { getByText } = render(<Home />);

      const nativeFeedback = getByText("TouchableNativeFeedback");

      fireEvent.press(nativeFeedback);

      // Verificar que el componente Android se renderiza correctamente
      expect(nativeFeedback).toBeTruthy();

      // Restore original OS
      require("react-native").Platform.OS = originalOS;
    });

    it("should handle ScrollView component interactions", () => {
      const { getByText } = render(<Home />);

      // Get any element to trigger scroll on the ScrollView parent
      const titleElement = getByText("Freshpaint Demo");

      // Verificar que el contenido se renderiza en el ScrollView
      expect(titleElement).toBeTruthy();
    });
  });

  describe("Ignored Components", () => {
    it("should render components wrapped in Freshpaint.Ignore", () => {
      const { getByText } = render(<Home />);

      const ignoredButton = getByText("This button won't be tracked");

      fireEvent.press(ignoredButton);

      // Verificar que el componente ignorado se renderiza correctamente
      expect(ignoredButton).toBeTruthy();
    });
  });

  describe("Autotracking Methods Availability", () => {
    it("should have all autotracking methods available", () => {
      // No necesitamos renderizar para verificar métodos
      // Verify all autotracking methods exist and are functions
      expect(typeof Freshpaint.autotrackPress).toBe("function");
      expect(typeof Freshpaint.autotrackSwitchChange).toBe("function");
      expect(typeof Freshpaint.autocaptureScrollView).toBe("function");
      expect(typeof Freshpaint.autocaptureTextInput).toBe("function");
      expect(typeof Freshpaint.autocaptureTrack).toBe("function");
    });

    it("should have wrapper methods available", () => {
      // No necesitamos renderizar para verificar métodos
      // Verify wrapper methods exist and are functions
      expect(typeof Freshpaint.withFreshpaintTouchableAutocapture).toBe(
        "function"
      );
      expect(typeof Freshpaint.withFreshpaintPressableAutocapture).toBe(
        "function"
      );
      expect(typeof Freshpaint.Ignore).toBe("function");
    });

    it("should be able to call autotracking methods manually", () => {
      // Test que podemos llamar los métodos manualmente
      Freshpaint.autotrackPress({ component: "TouchableOpacity" });
      Freshpaint.autotrackSwitchChange("toggle", { component: "Switch" });
      Freshpaint.autocaptureTextInput({ component: "TextInput" });
      Freshpaint.autocaptureScrollView({ component: "ScrollView" });

      expect(Freshpaint.autotrackPress).toHaveBeenCalledWith({
        component: "TouchableOpacity",
      });
      expect(Freshpaint.autotrackSwitchChange).toHaveBeenCalledWith("toggle", {
        component: "Switch",
      });
      expect(Freshpaint.autocaptureTextInput).toHaveBeenCalledWith({
        component: "TextInput",
      });
      expect(Freshpaint.autocaptureScrollView).toHaveBeenCalledWith({
        component: "ScrollView",
      });
    });
  });

  describe("Complete User Flow Tracking", () => {
    it("should track a complete user interaction flow", () => {
      const { getByTestId, getByText, getByPlaceholderText } = render(<Home />);

      jest.clearAllMocks();

      // 1. User types in TextInput
      const textInput = getByTestId("demo-text-input");
      fireEvent.changeText(textInput, "user flow test");
      expect(textInput.props.value).toBe("user flow test");

      // 2. User toggles switch
      const demoSwitch = getByTestId("demo-switch");
      fireEvent(demoSwitch, "valueChange", true);
      expect(Freshpaint.autotrackSwitchChange).toHaveBeenCalled();

      // 3. User identifies themselves
      const userIdInput = getByPlaceholderText("Enter User ID");
      fireEvent.changeText(userIdInput, "testuser123");
      const identifyButton = getByText("Identify User");
      fireEvent.press(identifyButton);
      expect(Freshpaint.identify).toHaveBeenCalled();

      // 4. User sends custom event
      const customEventButton = getByText("Send Custom Event");
      fireEvent.press(customEventButton);
      expect(Freshpaint.track).toHaveBeenCalled();

      // 5. User interacts with Pressable
      const pressable = getByText("Pressable");
      fireEvent.press(pressable);
      expect(pressable).toBeTruthy();
    });
  });

  describe("Manual vs Autotracking Integration", () => {
    it("should properly integrate manual track calls with autotracking", () => {
      const { getByText } = render(<Home />);

      jest.clearAllMocks();

      // Manual track call
      const customEventButton = getByText("Send Custom Event");
      fireEvent.press(customEventButton);

      // Should have manual track call
      expect(Freshpaint.track).toHaveBeenCalledWith("custom_demo_action", {
        action_type: "button_click",
        screen: "demo",
        timestamp: expect.any(String),
      });
    });

    it("should verify babel plugin is ready for production", () => {
      // Verificar que todos los métodos necesarios están disponibles para el plugin
      const requiredMethods = [
        "autotrackPress",
        "autotrackSwitchChange",
        "autocaptureScrollView",
        "autocaptureTextInput",
        "autocaptureTrack",
      ];

      requiredMethods.forEach((method) => {
        expect(Freshpaint).toHaveProperty(method);
        expect(typeof Freshpaint[method]).toBe("function");
      });

      // Verificar que los wrapper methods están disponibles
      const wrapperMethods = [
        "withFreshpaintTouchableAutocapture",
        "withFreshpaintPressableAutocapture",
        "Ignore",
      ];

      wrapperMethods.forEach((method) => {
        expect(Freshpaint).toHaveProperty(method);
        expect(typeof Freshpaint[method]).toBe("function");
      });
    });
  });
});

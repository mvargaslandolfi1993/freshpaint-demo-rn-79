import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { Alert } from 'react-native';
import { JSDemo } from '../../navigation/screens/JSDemo';
//@ts-ignore
import Freshpaint from '@freshpaint/freshpaint-react-native';

describe('JSDemo Screen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders all main sections', () => {
    const { getByText } = render(<JSDemo />);
    
    expect(getByText('Complete Freshpaint Demo (JS)')).toBeTruthy();
    expect(getByText('Main API')).toBeTruthy();
    expect(getByText('1. Switch Tracking')).toBeTruthy();
    expect(getByText('2. TextInput Tracking')).toBeTruthy();
    expect(getByText('3. Touchable Components Tracking')).toBeTruthy();
  });

  it('initializes Freshpaint properties on mount', () => {
    render(<JSDemo />);
    
    expect(Freshpaint.addInitialEventProperties).toHaveBeenCalledWith({
      app_version: "1.0.0",
      platform: "ios",
    });

    expect(Freshpaint.addEventProperties).toHaveBeenCalledWith({
      last_screen: "FreshpaintDemo",
    });
  });

  describe('User Identification API', () => {
    it('identifies user when button is pressed', () => {
      const { getByText, getByPlaceholderText } = render(<JSDemo />);
      
      const userIdInput = getByPlaceholderText('Enter User ID');
      const identifyButton = getByText('Identify User');
      
      fireEvent.changeText(userIdInput, 'test-user-js');
      fireEvent.press(identifyButton);
      
      expect(Freshpaint.identify).toHaveBeenCalledWith('test-user-js', {
        email: 'test-user-js@example.com',
        subscription_type: 'premium',
        last_login: expect.any(String),
      });
      
      expect(Alert.alert).toHaveBeenCalledWith('User Identified', 'ID: test-user-js');
    });

    it('assigns group when button is pressed', () => {
      const { getByText, getByPlaceholderText } = render(<JSDemo />);
      
      const groupIdInput = getByPlaceholderText('Enter Group ID');
      const groupButton = getByText('Assign Group');
      
      fireEvent.changeText(groupIdInput, 'team-js');
      fireEvent.press(groupButton);
      
      expect(Freshpaint.group).toHaveBeenCalledWith('team-js', {
        group_type: 'team',
        group_plan: 'enterprise',
        member_count: 5,
      });
      
      expect(Alert.alert).toHaveBeenCalledWith('Group Assigned', 'Group ID: team-js');
    });
  });

  describe('Custom Events API', () => {
    it('sends custom event when button is pressed', () => {
      const { getByText } = render(<JSDemo />);
      
      const customEventButton = getByText('Send Custom Event');
      fireEvent.press(customEventButton);
      
      expect(Freshpaint.track).toHaveBeenCalledWith('custom_demo_action', {
        action_type: 'button_click',
        screen: 'demo',
        timestamp: expect.any(String),
      });
      
      expect(Alert.alert).toHaveBeenCalledWith('Event Sent', 'custom_demo_action');
    });

    it('resets state when reset button is pressed', () => {
      const { getByText } = render(<JSDemo />);
      
      const resetButton = getByText('Reset State');
      fireEvent.press(resetButton);
      
      expect(Freshpaint.reset).toHaveBeenCalled();
      expect(Alert.alert).toHaveBeenCalledWith('State Reset', 'All user data has been cleared');
    });

    it('removes property when remove property button is pressed', () => {
      const { getByText } = render(<JSDemo />);
      
      const removePropertyButton = getByText('Remove Property');
      fireEvent.press(removePropertyButton);
      
      expect(Freshpaint.removeEventProperty).toHaveBeenCalledWith('last_screen');
      expect(Alert.alert).toHaveBeenCalledWith('Property Removed', 'last_screen property was removed');
    });
  });

  describe('Interactive Components Tracking', () => {
    it('handles switch component', () => {
      const { getByTestId } = render(<JSDemo />);
      
      const demoSwitch = getByTestId('demo-switch');
      
      // Since Freshpaint instruments the switch, we just verify it exists
      expect(demoSwitch).toBeTruthy();
    });

    it('handles text input component', () => {
      const { getByTestId } = render(<JSDemo />);
      
      const textInput = getByTestId('demo-text-input');
      fireEvent.changeText(textInput, 'test input js');
      
      expect(textInput).toBeTruthy();
    });

    it('handles TouchableOpacity press', () => {
      const { getByText } = render(<JSDemo />);
      
      const touchableButton = getByText('TouchableOpacity');
      fireEvent.press(touchableButton);
      
      expect(touchableButton).toBeTruthy();
    });

    it('handles TrackedTouchableHighlight press', () => {
      const { getByText } = render(<JSDemo />);
      
      const trackedButton = getByText('TouchableHighlight (Tracked)');
      fireEvent.press(trackedButton);
      
      expect(trackedButton).toBeTruthy();
    });
  });

  describe('Input Validation', () => {
    it('handles empty user ID input', () => {
      const { getByText } = render(<JSDemo />);
      
      const identifyButton = getByText('Identify User');
      fireEvent.press(identifyButton);
      
      expect(Freshpaint.identify).toHaveBeenCalledWith('', {
        email: '@example.com',
        subscription_type: 'premium',
        last_login: expect.any(String),
      });
    });

    it('handles empty group ID input', () => {
      const { getByText } = render(<JSDemo />);
      
      const groupButton = getByText('Assign Group');
      fireEvent.press(groupButton);
      
      expect(Freshpaint.group).toHaveBeenCalledWith('', {
        group_type: 'team',
        group_plan: 'enterprise',
        member_count: 5,
      });
    });
  });

  describe('Component Rendering', () => {
    it('renders all API buttons', () => {
      const { getByText } = render(<JSDemo />);
      
      expect(getByText('Identify User')).toBeTruthy();
      expect(getByText('Assign Group')).toBeTruthy();
      expect(getByText('Send Custom Event')).toBeTruthy();
      expect(getByText('Reset State')).toBeTruthy();
      expect(getByText('Remove Property')).toBeTruthy();
    });

    it('renders all input fields', () => {
      const { getByPlaceholderText } = render(<JSDemo />);
      
      expect(getByPlaceholderText('Enter User ID')).toBeTruthy();
      expect(getByPlaceholderText('Enter Group ID')).toBeTruthy();
      expect(getByPlaceholderText('Type something...')).toBeTruthy();
    });

    it('renders without crashing', () => {
      const { getByText } = render(<JSDemo />);
      
      // Basic smoke test
      expect(getByText('Complete Freshpaint Demo (JS)')).toBeTruthy();
    });
  });
}); 
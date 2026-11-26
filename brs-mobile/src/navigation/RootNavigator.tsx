import React from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useAuth } from '../context/AuthContext';
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import ReportFiltersScreen from '../screens/ReportFiltersScreen';
import ReportViewScreen from '../screens/ReportViewScreen';
import SettingsScreen from '../screens/SettingsScreen';
import { colors, fonts } from '../theme';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const screenOptions = {
  headerStyle: { backgroundColor: colors.primary },
  headerTintColor: colors.white,
  headerTitleStyle: { fontFamily: fonts.bold, fontSize: 17 },
  headerBackButtonDisplayMode: 'minimal',
  contentStyle: { backgroundColor: colors.bg },
} as const;

export default function RootNavigator() {
  const { isReady, isLoggedIn } = useAuth();

  if (!isReady) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={screenOptions}>
        {!isLoggedIn ? (
          <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        ) : (
          <>
            <Stack.Screen
              name="Home"
              component={HomeScreen}
              options={({ navigation }) => ({
                title: 'الرئيسية',
                headerRight: () => (
                  <Pressable onPress={() => navigation.navigate('Settings')} hitSlop={10}>
                    <Ionicons name="settings-outline" size={22} color={colors.white} />
                  </Pressable>
                ),
              })}
            />
            <Stack.Screen
              name="ReportFilters"
              component={ReportFiltersScreen}
              options={({ route }) => ({ title: route.params.kind === 'progress' ? 'تقرير سير الدراسة' : 'تقرير الحضور' })}
            />
            <Stack.Screen name="ReportView" component={ReportViewScreen} options={({ route }) => ({ title: route.params.title })} />
            <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: 'الإعدادات' }} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

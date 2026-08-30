import { Tabs } from 'expo-router';
import React from 'react';
import { Platform } from 'react-native';

import { Colors } from '@/constants/theme';

function GridIcon({ color, size }: { color: string; size: number }) {
  const { View } = require('react-native');
  return (
    <View style={{ width: size, height: size, justifyContent: 'center', alignItems: 'center' }}>
      <View style={{
        width: size * 0.85,
        height: size * 0.85,
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 2,
      }}>
        {[0, 1, 2, 3].map((i) => (
          <View key={i} style={{ width: '46%', height: '46%', backgroundColor: color, borderRadius: 2 }} />
        ))}
      </View>
    </View>
  );
}

function CalendarIcon({ color, size }: { color: string; size: number }) {
  const { View } = require('react-native');
  return (
    <View style={{ width: size, height: size, justifyContent: 'center', alignItems: 'center' }}>
      <View style={{
        width: size * 0.85,
        height: size * 0.85,
        borderWidth: 1.8,
        borderColor: color,
        borderRadius: 4,
        overflow: 'hidden',
      }}>
        <View style={{ height: '30%', backgroundColor: color }} />
      </View>
    </View>
  );
}

function UserIcon({ color, size }: { color: string; size: number }) {
  const { View } = require('react-native');
  return (
    <View style={{ width: size, height: size, justifyContent: 'center', alignItems: 'center' }}>
      <View style={{
        width: size * 0.45,
        height: size * 0.45,
        borderRadius: (size * 0.45) / 2,
        backgroundColor: color,
        marginBottom: 2,
      }} />
      <View style={{
        width: size * 0.75,
        height: size * 0.3,
        borderTopLeftRadius: size * 0.4,
        borderTopRightRadius: size * 0.4,
        backgroundColor: color,
      }} />
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textLight,
        headerShown: false,
        tabBarStyle: {
          backgroundColor: Colors.surface,
          borderTopColor: Colors.border,
          borderTopWidth: 1,
          height: Platform.OS === 'ios' ? 85 : 64,
          paddingBottom: Platform.OS === 'ios' ? 24 : 10,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '500',
          marginTop: 2,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ color, size }) => <GridIcon color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="events"
        options={{
          title: 'Events',
          tabBarIcon: ({ color, size }) => <CalendarIcon color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size }) => <UserIcon color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}

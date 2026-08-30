import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors, Radius, Spacing, Typography } from '@/constants/theme';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface Coords {
  latitude: number;
  longitude: number;
}

type LocationStatus = 'idle' | 'loading' | 'success' | 'denied' | 'error';

// ---------------------------------------------------------------------------
// Screen
// ---------------------------------------------------------------------------

export default function CreateEventScreen() {
  const router = useRouter();

  // Form state
  const [eventName, setEventName] = useState('');
  const [date, setDate] = useState('');

  // Location state
  const [coords, setCoords] = useState<Coords | null>(null);
  const [locationStatus, setLocationStatus] = useState<LocationStatus>('idle');

  // ── Location handler ────────────────────────────────────────────────────

  const handleGetLocation = async () => {
    setLocationStatus('loading');
    setCoords(null);

    // 1. Request permission
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== 'granted') {
      setLocationStatus('denied');
      return;
    }

    // 2. Fetch current position
    try {
      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      // 3. Store in state
      setCoords({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      });
      setLocationStatus('success');
    } catch {
      setLocationStatus('error');
    }
  };

  // ── Submit ──────────────────────────────────────────────────────────────

  const handleCreate = () => {
    // TODO: send { eventName, date, coords } to backend
    router.back();
  };

  // ── Render ──────────────────────────────────────────────────────────────

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* ── Event Details section ─────────────────────────────── */}
        <Text style={styles.sectionLabel}>Event Details</Text>

        {/* Event Name */}
        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Event Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter event name"
            placeholderTextColor={Colors.textLight}
            value={eventName}
            onChangeText={setEventName}
            returnKeyType="next"
          />
        </View>

        {/* Date */}
        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Date</Text>
          <TextInput
            style={styles.input}
            placeholder="DD / MM / YYYY"
            placeholderTextColor={Colors.textLight}
            value={date}
            onChangeText={setDate}
            keyboardType="numbers-and-punctuation"
            returnKeyType="done"
          />
        </View>

        {/* ── Location section ──────────────────────────────────── */}
        <Text style={[styles.sectionLabel, { marginTop: Spacing.sm }]}>
          Location
        </Text>

        {/* Get Current Location button */}
        <TouchableOpacity
          style={[
            styles.locationBtn,
            locationStatus === 'loading' && styles.locationBtnDisabled,
          ]}
          onPress={handleGetLocation}
          disabled={locationStatus === 'loading'}
          activeOpacity={0.8}
        >
          {locationStatus === 'loading' ? (
            <ActivityIndicator size="small" color={Colors.primary} />
          ) : null}
          <Text
            style={[
              styles.locationBtnText,
              locationStatus === 'loading' && styles.locationBtnTextMuted,
            ]}
          >
            {locationStatus === 'loading'
              ? 'Fetching location...'
              : 'Get Current Location'}
          </Text>
        </TouchableOpacity>

        {/* Result card — shown after a fetch attempt */}
        {locationStatus === 'success' && coords !== null && (
          <View style={styles.coordsCard}>
            <Text style={styles.coordsTitle}>Current Location</Text>
            <View style={styles.coordsRow}>
              <View style={styles.coordBox}>
                <Text style={styles.coordLabel}>Latitude</Text>
                <Text style={styles.coordValue}>
                  {coords.latitude.toFixed(6)}
                </Text>
              </View>
              <View style={styles.coordDivider} />
              <View style={styles.coordBox}>
                <Text style={styles.coordLabel}>Longitude</Text>
                <Text style={styles.coordValue}>
                  {coords.longitude.toFixed(6)}
                </Text>
              </View>
            </View>
          </View>
        )}

        {/* Permission denied */}
        {locationStatus === 'denied' && (
          <View style={styles.alertCard}>
            <Text style={styles.alertTitle}>Permission Denied</Text>
            <Text style={styles.alertBody}>
              Location access was not granted. Enable it in device settings to
              use this feature.
            </Text>
          </View>
        )}

        {/* Fetch error */}
        {locationStatus === 'error' && (
          <View style={styles.alertCard}>
            <Text style={styles.alertTitle}>Could Not Fetch Location</Text>
            <Text style={styles.alertBody}>
              Make sure location services are enabled and try again.
            </Text>
          </View>
        )}

        {/* ── Actions ──────────────────────────────────────────── */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.cancelBtn}
            onPress={() => router.back()}
            activeOpacity={0.75}
          >
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.createBtn}
            onPress={handleCreate}
            activeOpacity={0.8}
          >
            <Text style={styles.createText}>Create Event</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: Spacing.md,
    paddingBottom: Spacing.xxl,
  },

  // Section label
  sectionLabel: {
    fontSize: Typography.sm,
    fontWeight: '600',
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: Spacing.sm,
  },

  // Form field wrapper
  field: {
    marginBottom: Spacing.sm,
  },
  fieldLabel: {
    fontSize: Typography.sm,
    fontWeight: '500',
    color: Colors.text,
    marginBottom: 6,
  },
  input: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 4,
    fontSize: Typography.base,
    color: Colors.text,
  },

  // Location button
  locationBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.primary,
    paddingVertical: Spacing.sm + 6,
    marginBottom: Spacing.sm,
  },
  locationBtnDisabled: {
    borderColor: Colors.border,
  },
  locationBtnText: {
    fontSize: Typography.base,
    fontWeight: '600',
    color: Colors.primary,
  },
  locationBtnTextMuted: {
    color: Colors.textMuted,
  },

  // Coords result card
  coordsCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  coordsTitle: {
    fontSize: Typography.sm,
    fontWeight: '600',
    color: Colors.textMuted,
    marginBottom: Spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  coordsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  coordBox: {
    flex: 1,
  },
  coordDivider: {
    width: 1,
    height: 36,
    backgroundColor: Colors.border,
    marginHorizontal: Spacing.md,
  },
  coordLabel: {
    fontSize: Typography.xs,
    color: Colors.textLight,
    fontWeight: '500',
    marginBottom: 4,
  },
  coordValue: {
    fontSize: Typography.md,
    fontWeight: '700',
    color: Colors.text,
  },

  // Alert cards (denied / error)
  alertCard: {
    backgroundColor: Colors.dangerLight,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.danger,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  alertTitle: {
    fontSize: Typography.sm,
    fontWeight: '700',
    color: Colors.danger,
    marginBottom: 4,
  },
  alertBody: {
    fontSize: Typography.sm,
    color: Colors.danger,
    lineHeight: 20,
  },

  // Bottom actions
  actions: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.md,
  },
  cancelBtn: {
    flex: 1,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.border,
    paddingVertical: Spacing.sm + 4,
    alignItems: 'center',
  },
  cancelText: {
    fontSize: Typography.base,
    fontWeight: '600',
    color: Colors.textMuted,
  },
  createBtn: {
    flex: 2,
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    paddingVertical: Spacing.sm + 4,
    alignItems: 'center',
  },
  createText: {
    fontSize: Typography.base,
    fontWeight: '600',
    color: Colors.white,
  },
});

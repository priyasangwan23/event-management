import { CameraView, useCameraPermissions } from 'expo-camera';
import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors, Radius, Spacing, Typography } from '@/constants/theme';

// ---------------------------------------------------------------------------
// Config & Helpers
// ---------------------------------------------------------------------------

// Target Event Location (e.g., Convention Center)
const EVENT_LOCATION = {
  name: 'Convention Center',
  latitude: 12.9716,
  longitude: 77.5946,
  maxDistanceMeters: 100,
};

/**
 * Calculates straight-line distance in meters between two lat/lng points
 * using the Haversine formula.
 */
function getDistanceInMeters(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371000; // Radius of Earth in meters
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// ---------------------------------------------------------------------------
// Screen Component
// ---------------------------------------------------------------------------

export default function CheckInScreen() {
  const router = useRouter();
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const cameraRef = useRef<CameraView>(null);

  // Location state
  const [isVerifyingLocation, setIsVerifyingLocation] = useState(false);
  const [distance, setDistance] = useState<number | null>(null);
  const [isLocationAllowed, setIsLocationAllowed] = useState<boolean | null>(null);
  const [locationErrorMessage, setLocationErrorMessage] = useState<string | null>(null);

  // Automatically verify location on mount
  useEffect(() => {
    verifyUserLocation();
  }, []);

  // ── Location Verification Logic ──────────────────────────────────────────

  const verifyUserLocation = async () => {
    setIsVerifyingLocation(true);
    setLocationErrorMessage(null);
    setIsLocationAllowed(null);

    try {
      // 1. Request location permission
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setLocationErrorMessage('Location permission is required for event check-in.');
        setIsLocationAllowed(false);
        setIsVerifyingLocation(false);
        return;
      }

      // 2. Fetch current user location
      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const userLat = position.coords.latitude;
      const userLon = position.coords.longitude;

      // 3. Compare with event location
      const distMeters = Math.round(
        getDistanceInMeters(
          userLat,
          userLon,
          EVENT_LOCATION.latitude,
          EVENT_LOCATION.longitude
        )
      );

      setDistance(distMeters);

      // 4. Validate threshold (< 100 meters)
      if (distMeters < EVENT_LOCATION.maxDistanceMeters) {
        setIsLocationAllowed(true);
      } else {
        setIsLocationAllowed(false);
        setLocationErrorMessage(
          `You are ${distMeters} meters away from ${EVENT_LOCATION.name}. Check-in is only allowed within ${EVENT_LOCATION.maxDistanceMeters} meters of the venue.`
        );
      }
    } catch {
      setLocationErrorMessage('Unable to fetch current location. Please check GPS settings.');
      setIsLocationAllowed(false);
    } finally {
      setIsVerifyingLocation(false);
    }
  };

  // ── Camera Handlers ──────────────────────────────────────────────────────

  const handleTakePicture = async () => {
    if (cameraRef.current) {
      try {
        const photo = await cameraRef.current.takePictureAsync();
        if (photo?.uri) {
          setPhotoUri(photo.uri);
        }
      } catch (error) {
        console.error('Failed to take picture:', error);
      }
    }
  };

  const handleRetake = () => {
    setPhotoUri(null);
  };

  const handleConfirm = () => {
    router.back();
  };

  // ── Render Views ─────────────────────────────────────────────────────────

  // 1. Loading Location Verification View
  if (isVerifyingLocation) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerContent}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={[styles.titleText, { marginTop: Spacing.md }]}>
            Verifying Location
          </Text>
          <Text style={styles.messageText}>
            Checking your proximity to {EVENT_LOCATION.name}...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  // 2. Distance Error / Location Denied View
  if (isLocationAllowed === false) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerContent}>
          <View style={styles.errorIconBadge}>
            <Text style={styles.errorIconText}>!</Text>
          </View>
          <Text style={styles.titleText}>Check-in Restricted</Text>
          <Text style={styles.messageText}>
            {locationErrorMessage ?? 'You must be near the event venue to check in.'}
          </Text>

          {distance !== null && (
            <View style={styles.distanceCard}>
              <Text style={styles.distanceLabel}>Current Distance</Text>
              <Text style={styles.distanceValue}>{distance} meters</Text>
              <Text style={styles.distanceSub}>Required: &lt; 100 meters</Text>
            </View>
          )}

          <TouchableOpacity
            style={styles.permissionButton}
            onPress={verifyUserLocation}
            activeOpacity={0.8}
          >
            <Text style={styles.primaryButtonText}>Re-verify Location</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // 3. Camera Permission Handling View
  if (!cameraPermission) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerContent}>
          <Text style={styles.messageText}>Requesting camera permission...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!cameraPermission.granted) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerContent}>
          <Text style={styles.titleText}>Camera Access Required</Text>
          <Text style={styles.messageText}>
            Location verified! Camera access is required to capture your photo for check-in.
          </Text>
          <TouchableOpacity
            style={styles.permissionButton}
            onPress={requestCameraPermission}
            activeOpacity={0.8}
          >
            <Text style={styles.primaryButtonText}>Grant Camera Permission</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // 4. Photo Preview View
  if (photoUri) {
    return (
      <View style={styles.fullScreen}>
        <Image
          source={{ uri: photoUri }}
          style={StyleSheet.absoluteFillObject}
          resizeMode="cover"
        />
        <SafeAreaView style={styles.overlayContainer} edges={['bottom', 'top']}>
          <View style={styles.topHeader}>
            <Text style={styles.headerTitle}>Check-in Preview</Text>
            <Text style={styles.headerSubTitle}>
              Location Verified ({distance}m away)
            </Text>
          </View>
          <View style={styles.previewActionRow}>
            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={handleRetake}
              activeOpacity={0.8}
            >
              <Text style={styles.secondaryButtonText}>Retake</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={handleConfirm}
              activeOpacity={0.8}
            >
              <Text style={styles.primaryButtonText}>Confirm Check-in</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </View>
    );
  }

  // 5. Full-screen Camera View
  return (
    <View style={styles.fullScreen}>
      <CameraView ref={cameraRef} style={StyleSheet.absoluteFillObject} facing="back">
        <SafeAreaView style={styles.overlayContainer} edges={['bottom', 'top']}>
          <View style={styles.topHeader}>
            <Text style={styles.headerTitle}>Attendee Check-in</Text>
            <Text style={styles.headerSubTitle}>
              Location Verified ({distance}m away)
            </Text>
          </View>
          <View style={styles.captureContainer}>
            <TouchableOpacity
              style={styles.captureButtonOuter}
              onPress={handleTakePicture}
              activeOpacity={0.85}
            >
              <View style={styles.captureButtonInner} />
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </CameraView>
    </View>
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const styles = StyleSheet.create({
  fullScreen: {
    flex: 1,
    backgroundColor: Colors.secondary,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
  },
  titleText: {
    fontSize: Typography.xl,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.xs,
    textAlign: 'center',
  },
  messageText: {
    fontSize: Typography.base,
    color: Colors.textMuted,
    textAlign: 'center',
    marginBottom: Spacing.lg,
    lineHeight: 22,
  },
  errorIconBadge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.dangerLight,
    borderWidth: 2,
    borderColor: Colors.danger,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  errorIconText: {
    fontSize: Typography.xl,
    fontWeight: '700',
    color: Colors.danger,
  },
  distanceCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    alignItems: 'center',
    marginBottom: Spacing.lg,
    width: '100%',
    maxWidth: 280,
  },
  distanceLabel: {
    fontSize: Typography.xs,
    fontWeight: '600',
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  distanceValue: {
    fontSize: Typography.xxl,
    fontWeight: '700',
    color: Colors.danger,
    marginVertical: 4,
  },
  distanceSub: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
  },
  overlayContainer: {
    flex: 1,
    justifyContent: 'space-between',
  },
  topHeader: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: 'rgba(15, 23, 42, 0.7)',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: Typography.md,
    fontWeight: '600',
    color: Colors.white,
  },
  headerSubTitle: {
    fontSize: Typography.xs,
    color: '#93c5fd',
    marginTop: 2,
    fontWeight: '500',
  },
  captureContainer: {
    paddingBottom: Spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  captureButtonOuter: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 4,
    borderColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  captureButtonInner: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: Colors.white,
  },
  previewActionRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
    backgroundColor: 'rgba(15, 23, 42, 0.7)',
    paddingTop: Spacing.md,
  },
  permissionButton: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    paddingVertical: Spacing.sm + 4,
    paddingHorizontal: Spacing.xl,
    alignItems: 'center',
  },
  primaryButton: {
    flex: 1,
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    paddingVertical: Spacing.sm + 4,
    paddingHorizontal: Spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    fontSize: Typography.base,
    fontWeight: '600',
    color: Colors.white,
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingVertical: Spacing.sm + 4,
    paddingHorizontal: Spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonText: {
    fontSize: Typography.base,
    fontWeight: '600',
    color: Colors.text,
  },
});

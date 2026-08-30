import { CameraView, useCameraPermissions } from 'expo-camera';
import React, { useRef, useState } from 'react';
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors, Radius, Spacing, Typography } from '@/constants/theme';

// ---------------------------------------------------------------------------
// Types & Config
// ---------------------------------------------------------------------------

interface GalleryPhoto {
  id: string;
  uri: string;
  timestamp: string;
}

const { width } = Dimensions.get('window');
const GRID_PADDING = Spacing.md;
const GRID_GAP = Spacing.sm;
const ITEM_SIZE = (width - GRID_PADDING * 2 - GRID_GAP) / 2;

// Initial sample images
const INITIAL_PHOTOS: GalleryPhoto[] = [
  {
    id: '1',
    uri: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=500&auto=format&fit=crop',
    timestamp: '10:30 AM',
  },
  {
    id: '2',
    uri: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=500&auto=format&fit=crop',
    timestamp: '11:15 AM',
  },
  {
    id: '3',
    uri: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=500&auto=format&fit=crop',
    timestamp: '12:00 PM',
  },
  {
    id: '4',
    uri: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=500&auto=format&fit=crop',
    timestamp: '01:45 PM',
  },
];

// ---------------------------------------------------------------------------
// Gallery Component
// ---------------------------------------------------------------------------

export default function GalleryScreen() {
  const [photos, setPhotos] = useState<GalleryPhoto[]>(INITIAL_PHOTOS);
  const [isCameraVisible, setIsCameraVisible] = useState(false);
  const [permission, requestPermission] = useCameraPermissions();
  const [isCapturing, setIsCapturing] = useState(false);
  const cameraRef = useRef<CameraView>(null);

  // ── Camera Handlers ──────────────────────────────────────────────────────

  const handleOpenCamera = async () => {
    if (!permission?.granted) {
      const res = await requestPermission();
      if (!res.granted) return;
    }
    setIsCameraVisible(true);
  };

  const handleCapturePhoto = async () => {
    if (cameraRef.current && !isCapturing) {
      try {
        setIsCapturing(true);
        const photo = await cameraRef.current.takePictureAsync();
        if (photo?.uri) {
          const newPhoto: GalleryPhoto = {
            id: Date.now().toString(),
            uri: photo.uri,
            timestamp: new Date().toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            }),
          };
          setPhotos((prev) => [newPhoto, ...prev]);
          setIsCameraVisible(false);
        }
      } catch (err) {
        console.error('Failed to capture photo:', err);
      } finally {
        setIsCapturing(false);
      }
    }
  };

  // ── FlatList Item Renderer ────────────────────────────────────────────────

  const renderPhotoItem = ({ item }: { item: GalleryPhoto }) => (
    <View style={styles.photoItem}>
      <Image source={{ uri: item.uri }} style={styles.photoImage} />
      <View style={styles.photoInfoBar}>
        <Text style={styles.photoTimeText}>{item.timestamp}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      {/* Top Action Bar */}
      <View style={styles.headerBar}>
        <Text style={styles.headerTitle}>
          Event Gallery ({photos.length})
        </Text>
        <TouchableOpacity
          style={styles.captureBtn}
          onPress={handleOpenCamera}
          activeOpacity={0.8}
        >
          <Text style={styles.captureBtnText}>Capture Photo</Text>
        </TouchableOpacity>
      </View>

      {/* Grid Layout using FlatList */}
      <FlatList
        data={photos}
        numColumns={2}
        keyExtractor={(item) => item.id}
        renderItem={renderPhotoItem}
        contentContainerStyle={styles.listContainer}
        columnWrapperStyle={styles.columnWrapper}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No photos captured yet.</Text>
          </View>
        }
      />

      {/* Camera Capture Modal */}
      <Modal
        visible={isCameraVisible}
        animationType="slide"
        onRequestClose={() => setIsCameraVisible(false)}
      >
        <View style={styles.modalContainer}>
          <CameraView ref={cameraRef} style={StyleSheet.absoluteFillObject} facing="back">
            <SafeAreaView style={styles.cameraOverlay} edges={['top', 'bottom']}>
              {/* Header */}
              <View style={styles.cameraHeader}>
                <Text style={styles.cameraTitle}>Take Gallery Photo</Text>
                <TouchableOpacity
                  onPress={() => setIsCameraVisible(false)}
                  style={styles.closeBtn}
                >
                  <Text style={styles.closeBtnText}>Cancel</Text>
                </TouchableOpacity>
              </View>

              {/* Bottom Capture Button */}
              <View style={styles.captureContainer}>
                <TouchableOpacity
                  style={styles.captureButtonOuter}
                  onPress={handleCapturePhoto}
                  disabled={isCapturing}
                  activeOpacity={0.85}
                >
                  {isCapturing ? (
                    <ActivityIndicator color={Colors.primary} />
                  ) : (
                    <View style={styles.captureButtonInner} />
                  )}
                </TouchableOpacity>
              </View>
            </SafeAreaView>
          </CameraView>
        </View>
      </Modal>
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
  headerBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: GRID_PADDING,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerTitle: {
    fontSize: Typography.md,
    fontWeight: '700',
    color: Colors.text,
  },
  captureBtn: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  captureBtnText: {
    fontSize: Typography.sm,
    fontWeight: '600',
    color: Colors.white,
  },
  listContainer: {
    padding: GRID_PADDING,
    paddingBottom: Spacing.xxl,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: GRID_GAP,
  },
  photoItem: {
    width: ITEM_SIZE,
    height: ITEM_SIZE,
    borderRadius: Radius.md,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  photoImage: {
    width: '100%',
    height: '100%',
  },
  photoInfoBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(15, 23, 42, 0.65)',
    paddingVertical: 4,
    paddingHorizontal: Spacing.xs,
    alignItems: 'center',
  },
  photoTimeText: {
    fontSize: Typography.xs,
    color: Colors.white,
    fontWeight: '500',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xxl,
  },
  emptyText: {
    fontSize: Typography.base,
    color: Colors.textMuted,
  },

  // Modal & Camera
  modalContainer: {
    flex: 1,
    backgroundColor: Colors.secondary,
  },
  cameraOverlay: {
    flex: 1,
    justifyContent: 'space-between',
  },
  cameraHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: 'rgba(15, 23, 42, 0.7)',
  },
  cameraTitle: {
    fontSize: Typography.md,
    fontWeight: '600',
    color: Colors.white,
  },
  closeBtn: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
  },
  closeBtnText: {
    fontSize: Typography.sm,
    color: Colors.white,
    fontWeight: '600',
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
});

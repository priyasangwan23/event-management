import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors, Radius, Spacing, Typography } from '@/constants/theme';

const profileData = {
  name: 'Priya Sharma',
  email: 'priya@eventsco.in',
  role: 'Event Manager',
  eventsManaged: 12,
  guestsHosted: 318,
  memberSince: 'January 2025',
};

const settingsGroups = [
  {
    title: 'Account',
    items: [
      { label: 'Edit Profile' },
      { label: 'Change Password' },
      { label: 'Notifications' },
    ],
  },
  {
    title: 'Preferences',
    items: [
      { label: 'App Language' },
      { label: 'Date & Time Format' },
      { label: 'Default Location' },
    ],
  },
  {
    title: 'Support',
    items: [
      { label: 'Help Center' },
      { label: 'Privacy Policy' },
      { label: 'Terms of Service' },
    ],
  },
];

function Avatar({ name }: { name: string }) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
  return (
    <View style={styles.avatar}>
      <Text style={styles.avatarText}>{initials}</Text>
    </View>
  );
}

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Text style={styles.pageTitle}>Profile</Text>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <Avatar name={profileData.name} />
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{profileData.name}</Text>
            <Text style={styles.profileEmail}>{profileData.email}</Text>
            <View style={styles.roleBadge}>
              <Text style={styles.roleText}>{profileData.role}</Text>
            </View>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{profileData.eventsManaged}</Text>
            <Text style={styles.statLabel}>Events</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{profileData.guestsHosted}</Text>
            <Text style={styles.statLabel}>Guests Hosted</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statValueSmall}>{profileData.memberSince}</Text>
            <Text style={styles.statLabel}>Member Since</Text>
          </View>
        </View>

        {/* Settings Groups */}
        {settingsGroups.map((group) => (
          <View key={group.title} style={styles.settingsGroup}>
            <Text style={styles.groupTitle}>{group.title}</Text>
            <View style={styles.settingsCard}>
              {group.items.map((item, i) => (
                <View key={item.label}>
                  <TouchableOpacity style={styles.settingsRow} activeOpacity={0.7}>
                    <Text style={styles.settingsLabel}>{item.label}</Text>
                    <Text style={styles.chevron}>›</Text>
                  </TouchableOpacity>
                  {i < group.items.length - 1 && <View style={styles.rowDivider} />}
                </View>
              ))}
            </View>
          </View>
        ))}

        {/* Sign Out */}
        <TouchableOpacity style={styles.signOutBtn} activeOpacity={0.8}>
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>

        <Text style={styles.version}>Version 1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xxl,
  },
  pageTitle: {
    fontSize: Typography.xxl,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  profileCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  avatarText: {
    fontSize: Typography.lg,
    fontWeight: '700',
    color: Colors.white,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: Typography.md,
    fontWeight: '700',
    color: Colors.text,
  },
  profileEmail: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    marginTop: 2,
    marginBottom: 6,
  },
  roleBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#dbeafe',
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
  },
  roleText: {
    fontSize: Typography.xs,
    color: Colors.primary,
    fontWeight: '600',
  },
  statsRow: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    flexDirection: 'row',
    padding: Spacing.md,
    marginBottom: Spacing.lg,
    alignItems: 'center',
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: Typography.xl,
    fontWeight: '700',
    color: Colors.primary,
  },
  statValueSmall: {
    fontSize: Typography.sm,
    fontWeight: '700',
    color: Colors.primary,
    textAlign: 'center',
  },
  statLabel: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
    marginTop: 2,
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    height: 36,
    backgroundColor: Colors.border,
  },
  settingsGroup: {
    marginBottom: Spacing.md,
  },
  groupTitle: {
    fontSize: Typography.sm,
    fontWeight: '600',
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: Spacing.xs,
    paddingHorizontal: Spacing.xs,
  },
  settingsCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  settingsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 4,
  },
  settingsLabel: {
    fontSize: Typography.base,
    color: Colors.text,
    fontWeight: '500',
  },
  chevron: {
    fontSize: Typography.xl,
    color: Colors.textLight,
  },
  rowDivider: {
    height: 1,
    backgroundColor: Colors.border,
    marginLeft: Spacing.md,
  },
  signOutBtn: {
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.danger,
    paddingVertical: Spacing.sm + 4,
    alignItems: 'center',
    marginTop: Spacing.sm,
    marginBottom: Spacing.md,
  },
  signOutText: {
    fontSize: Typography.base,
    fontWeight: '600',
    color: Colors.danger,
  },
  version: {
    fontSize: Typography.xs,
    color: Colors.textLight,
    textAlign: 'center',
  },
});

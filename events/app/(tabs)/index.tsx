import { useRouter } from 'expo-router';
import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { StatBox } from '@/components/stat-box';
import { Colors, Radius, Spacing, Typography } from '@/constants/theme';

// ---------------------------------------------------------------------------
// Data — replace with real API data as needed
// ---------------------------------------------------------------------------

const STATS = {
  totalEvents: 12,
  totalGuests: 318,
  checkedIn: 142,
};

const recentEvents = [
  {
    id: '1',
    title: 'Annual Tech Summit',
    date: 'Sep 15, 2026',
    location: 'Convention Center',
    guests: 120,
    status: 'Upcoming',
  },
  {
    id: '2',
    title: 'Product Launch Night',
    date: 'Sep 22, 2026',
    location: 'Grand Hall, Downtown',
    guests: 85,
    status: 'Upcoming',
  },
  {
    id: '3',
    title: 'Team Offsite 2026',
    date: 'Aug 10, 2026',
    location: 'Mountain Retreat',
    guests: 48,
    status: 'Completed',
  },
];

const quickActions = [
  { label: 'New Event', route: '/create-event' },
  { label: 'Guest List', route: '/guest-list' },
  { label: 'Check In', route: '/checkin' },
  { label: 'Gallery', route: '/gallery' },
] as const;

// ---------------------------------------------------------------------------
// Screen
// ---------------------------------------------------------------------------

export default function DashboardScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Header ─────────────────────────────────────────────────── */}
        <View style={styles.header}>
          <Text style={styles.greeting}>Good morning</Text>
          <Text style={styles.name}>Priya</Text>
        </View>

        {/* ── Stats ──────────────────────────────────────────────────── */}
        <Text style={styles.sectionTitle}>Overview</Text>

        {/* Row 1 — Total Events (full width) */}
        <View style={styles.statRow}>
          <StatBox
            value={STATS.totalEvents}
            label="Total Events"
          />
        </View>

        {/* Row 2 — Total Guests + Checked In (side by side) */}
        <View style={styles.statRow}>
          <StatBox
            value={STATS.totalGuests}
            label="Total Guests"
            valueColor={Colors.secondary}
          />
          <StatBox
            value={STATS.checkedIn}
            label="Checked In"
            valueColor={Colors.success}
          />
        </View>

        {/* ── Quick Actions ──────────────────────────────────────────── */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsGrid}>
          {quickActions.map((action) => (
            <TouchableOpacity
              key={action.label}
              style={styles.actionBtn}
              onPress={() => router.push(action.route)}
              activeOpacity={0.75}
            >
              <Text style={styles.actionLabel}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Recent Events ─────────────────────────────────────────── */}
        <Text style={styles.sectionTitle}>Recent Events</Text>
        {recentEvents.map((event) => (
          <TouchableOpacity
            key={event.id}
            style={styles.eventCard}
            activeOpacity={0.8}
            onPress={() => router.push('/events')}
          >
            <View style={styles.eventRow}>
              <View style={styles.eventInfo}>
                <Text style={styles.eventTitle}>{event.title}</Text>
                <Text style={styles.eventDate}>{event.date}</Text>
                <Text style={styles.eventLocation}>{event.location}</Text>
              </View>
              <View style={styles.eventRight}>
                <View
                  style={[
                    styles.statusBadge,
                    event.status === 'Completed'
                      ? styles.statusCompleted
                      : styles.statusUpcoming,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      event.status === 'Completed'
                        ? styles.statusTextCompleted
                        : styles.statusTextUpcoming,
                    ]}
                  >
                    {event.status}
                  </Text>
                </View>
                <Text style={styles.guestCount}>{event.guests} guests</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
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
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xxl,
  },

  // Header
  header: {
    marginBottom: Spacing.lg,
  },
  greeting: {
    fontSize: Typography.base,
    color: Colors.textMuted,
    fontWeight: '400',
  },
  name: {
    fontSize: Typography.xxxl,
    color: Colors.text,
    fontWeight: '700',
    marginTop: 2,
  },

  // Section label
  sectionTitle: {
    fontSize: Typography.sm,
    fontWeight: '600',
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: Spacing.sm,
  },

  // Stat rows
  statRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },

  // Quick actions
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  actionBtn: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    paddingVertical: Spacing.sm + 4,
    alignItems: 'center',
  },
  actionLabel: {
    fontSize: Typography.sm,
    fontWeight: '600',
    color: Colors.white,
  },

  // Event cards
  eventCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  eventRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  eventInfo: {
    flex: 1,
    marginRight: Spacing.sm,
  },
  eventTitle: {
    fontSize: Typography.md,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
  },
  eventDate: {
    fontSize: Typography.sm,
    color: Colors.primary,
    fontWeight: '500',
    marginBottom: 2,
  },
  eventLocation: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
  eventRight: {
    alignItems: 'flex-end',
    gap: 4,
  },
  statusBadge: {
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
  },
  statusUpcoming: {
    backgroundColor: '#dbeafe',
  },
  statusCompleted: {
    backgroundColor: Colors.successLight,
  },
  statusText: {
    fontSize: Typography.xs,
    fontWeight: '600',
  },
  statusTextUpcoming: {
    color: Colors.primary,
  },
  statusTextCompleted: {
    color: Colors.success,
  },
  guestCount: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
  },
});

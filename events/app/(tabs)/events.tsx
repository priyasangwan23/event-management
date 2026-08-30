import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors, Radius, Spacing, Typography } from '@/constants/theme';

const FILTERS = ['All', 'Upcoming', 'Completed', 'Cancelled'];

const events = [
  {
    id: '1',
    title: 'Annual Tech Summit',
    date: 'Sep 15, 2026',
    time: '09:00 AM',
    location: 'Convention Center, Hall A',
    guests: 120,
    checkedIn: 0,
    status: 'Upcoming',
    category: 'Conference',
  },
  {
    id: '2',
    title: 'Product Launch Night',
    date: 'Sep 22, 2026',
    time: '06:30 PM',
    location: 'Grand Hall, Downtown',
    guests: 85,
    checkedIn: 0,
    status: 'Upcoming',
    category: 'Launch',
  },
  {
    id: '3',
    title: 'Team Offsite 2026',
    date: 'Aug 10, 2026',
    time: '10:00 AM',
    location: 'Mountain Retreat',
    guests: 48,
    checkedIn: 48,
    status: 'Completed',
    category: 'Retreat',
  },
  {
    id: '4',
    title: 'Design Workshop',
    date: 'Jul 28, 2026',
    time: '02:00 PM',
    location: 'Creative Studio, Floor 3',
    guests: 30,
    checkedIn: 28,
    status: 'Completed',
    category: 'Workshop',
  },
  {
    id: '5',
    title: 'Investor Roundtable',
    date: 'Oct 5, 2026',
    time: '11:00 AM',
    location: 'Boardroom, HQ',
    guests: 15,
    checkedIn: 0,
    status: 'Upcoming',
    category: 'Meeting',
  },
];

const statusColors: Record<string, { bg: string; text: string }> = {
  Upcoming: { bg: '#dbeafe', text: Colors.primary },
  Completed: { bg: Colors.successLight, text: Colors.success },
  Cancelled: { bg: Colors.dangerLight, text: Colors.danger },
};

export default function EventsScreen() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = events.filter(
    (e) => activeFilter === 'All' || e.status === activeFilter
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Events</Text>
          <Text style={styles.headerSub}>{events.length} total events</Text>
        </View>
        <TouchableOpacity
          style={styles.createBtn}
          onPress={() => router.push('/create-event')}
          activeOpacity={0.8}
        >
          <Text style={styles.createBtnText}>+ New</Text>
        </TouchableOpacity>
      </View>

      {/* Filter tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterBar}
        contentContainerStyle={styles.filterContent}
      >
        {FILTERS.map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filterChip, activeFilter === f && styles.filterChipActive]}
            onPress={() => setActiveFilter(f)}
            activeOpacity={0.75}
          >
            <Text style={[styles.filterText, activeFilter === f && styles.filterTextActive]}>
              {f}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Event list */}
      <ScrollView
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        {filtered.map((event) => {
          const sc = statusColors[event.status] ?? { bg: Colors.surfaceAlt, text: Colors.textMuted };
          return (
            <TouchableOpacity
              key={event.id}
              style={styles.card}
              activeOpacity={0.8}
              onPress={() => router.push('/guest-list')}
            >
              <View style={styles.cardTop}>
                <View style={styles.cardMeta}>
                  <View style={[styles.categoryBadge]}>
                    <Text style={styles.categoryText}>{event.category}</Text>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: sc.bg }]}>
                    <Text style={[styles.statusText, { color: sc.text }]}>{event.status}</Text>
                  </View>
                </View>
              </View>

              <Text style={styles.cardTitle}>{event.title}</Text>

              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Date</Text>
                <Text style={styles.detailValue}>{event.date} · {event.time}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Location</Text>
                <Text style={styles.detailValue}>{event.location}</Text>
              </View>

              <View style={styles.cardDivider} />

              <View style={styles.cardFooter}>
                <Text style={styles.footerStat}>
                  <Text style={styles.footerStatBold}>{event.guests}</Text> guests
                </Text>
                {event.status === 'Completed' && (
                  <Text style={styles.footerStat}>
                    <Text style={styles.footerStatBold}>{event.checkedIn}</Text> checked in
                  </Text>
                )}
                <TouchableOpacity
                  style={styles.actionLink}
                  onPress={() => router.push('/checkin')}
                  activeOpacity={0.75}
                >
                  <Text style={styles.actionLinkText}>Check In</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  headerTitle: {
    fontSize: Typography.xxl,
    fontWeight: '700',
    color: Colors.text,
  },
  headerSub: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    marginTop: 2,
  },
  createBtn: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  createBtnText: {
    fontSize: Typography.sm,
    fontWeight: '600',
    color: Colors.white,
  },
  filterBar: {
    flexGrow: 0,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  filterContent: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    gap: Spacing.sm,
  },
  filterChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: Radius.full,
    backgroundColor: Colors.surfaceAlt,
  },
  filterChipActive: {
    backgroundColor: Colors.primary,
  },
  filterText: {
    fontSize: Typography.sm,
    fontWeight: '500',
    color: Colors.textMuted,
  },
  filterTextActive: {
    color: Colors.white,
  },
  list: {
    flex: 1,
  },
  listContent: {
    padding: Spacing.md,
    paddingBottom: Spacing.xxl,
    gap: Spacing.sm,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
  },
  cardTop: {
    marginBottom: Spacing.sm,
  },
  cardMeta: {
    flexDirection: 'row',
    gap: Spacing.xs,
  },
  categoryBadge: {
    backgroundColor: Colors.surfaceAlt,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
  },
  categoryText: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
    fontWeight: '500',
  },
  statusBadge: {
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
  },
  statusText: {
    fontSize: Typography.xs,
    fontWeight: '600',
  },
  cardTitle: {
    fontSize: Typography.md,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  detailRow: {
    flexDirection: 'row',
    marginBottom: 4,
    gap: Spacing.sm,
  },
  detailLabel: {
    fontSize: Typography.sm,
    color: Colors.textLight,
    fontWeight: '500',
    width: 60,
  },
  detailValue: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    flex: 1,
  },
  cardDivider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: Spacing.sm,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  footerStat: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
  footerStatBold: {
    fontWeight: '700',
    color: Colors.text,
  },
  actionLink: {
    marginLeft: 'auto',
  },
  actionLinkText: {
    fontSize: Typography.sm,
    color: Colors.primary,
    fontWeight: '600',
  },
});

import * as Contacts from 'expo-contacts';
import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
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

interface GuestContact {
  id: string;
  name: string;
  phone: string;
}

type ImportStatus = 'idle' | 'loading' | 'done' | 'denied' | 'error';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0] ?? '')
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

function normalisePhone(contact: Contacts.Contact): string {
  return contact.phoneNumbers?.[0]?.number ?? 'No number';
}

function normaliseName(contact: Contacts.Contact): string {
  if (contact.name) return contact.name;
  const first = contact.firstName ?? '';
  const last = contact.lastName ?? '';
  return `${first} ${last}`.trim() || 'Unknown';
}

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

interface GuestRowProps {
  item: GuestContact;
  selected: boolean;
  onToggle: (id: string) => void;
}

function GuestRow({ item, selected, onToggle }: GuestRowProps) {
  return (
    <TouchableOpacity
      style={[styles.row, selected && styles.rowSelected]}
      onPress={() => onToggle(item.id)}
      activeOpacity={0.75}
    >
      {/* Avatar */}
      <View style={[styles.avatar, selected && styles.avatarSelected]}>
        <Text style={styles.avatarText}>{getInitials(item.name)}</Text>
      </View>

      {/* Info */}
      <View style={styles.rowInfo}>
        <Text style={styles.rowName} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={styles.rowPhone} numberOfLines={1}>
          {item.phone}
        </Text>
      </View>

      {/* Checkbox */}
      <View style={[styles.checkbox, selected && styles.checkboxSelected]}>
        {selected && <View style={styles.checkmark} />}
      </View>
    </TouchableOpacity>
  );
}

// ---------------------------------------------------------------------------
// Screen
// ---------------------------------------------------------------------------

export default function GuestListScreen() {
  const [contacts, setContacts] = useState<GuestContact[]>([]);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [search, setSearch] = useState('');
  const [importStatus, setImportStatus] = useState<ImportStatus>('idle');

  // ── Import from Contacts ──────────────────────────────────────────────────

  const handleImport = async () => {
    setImportStatus('loading');

    // 1. Request permission
    const { status } = await Contacts.requestPermissionsAsync();
    if (status !== 'granted') {
      setImportStatus('denied');
      return;
    }

    // 2. Fetch contacts
    try {
      const { data } = await Contacts.getContactsAsync({
        fields: [Contacts.Fields.Name, Contacts.Fields.PhoneNumbers],
        sort: Contacts.SortTypes.FirstName,
      });

      // 3. Normalise and store
      const normalised: GuestContact[] = data
        .filter((c) => c.id)
        .map((c) => ({
          id: c.id!,
          name: normaliseName(c),
          phone: normalisePhone(c),
        }));

      setContacts(normalised);
      setImportStatus('done');
    } catch {
      setImportStatus('error');
    }
  };

  // ── Selection toggle ──────────────────────────────────────────────────────

  const toggleSelect = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  // ── Filtered list ─────────────────────────────────────────────────────────

  const filtered = contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search)
  );

  // ── FlatList renderers ────────────────────────────────────────────────────

  const renderItem = useCallback(
    ({ item }: { item: GuestContact }) => (
      <GuestRow
        item={item}
        selected={selectedIds.has(item.id)}
        onToggle={toggleSelect}
      />
    ),
    [selectedIds, toggleSelect]
  );

  const keyExtractor = useCallback((item: GuestContact) => item.id, []);

  const ListEmpty = useCallback(
    () => (
      <View style={styles.emptyState}>
        <Text style={styles.emptyTitle}>
          {importStatus === 'done' && search
            ? 'No contacts match your search'
            : 'No contacts imported yet'}
        </Text>
        <Text style={styles.emptyBody}>
          {importStatus !== 'done'
            ? 'Tap "Import from Contacts" to get started.'
            : ''}
        </Text>
      </View>
    ),
    [importStatus, search]
  );

  const ItemSeparator = useCallback(
    () => <View style={styles.separator} />,
    []
  );

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      {/* ── Summary bar ─────────────────────────────────────────── */}
      <View style={styles.summaryBar}>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryValue}>{contacts.length}</Text>
          <Text style={styles.summaryLabel}>Imported</Text>
        </View>
        <View style={styles.summaryDivider} />
        <View style={styles.summaryItem}>
          <Text style={[styles.summaryValue, { color: Colors.success }]}>
            {selectedIds.size}
          </Text>
          <Text style={styles.summaryLabel}>Selected</Text>
        </View>
        <View style={styles.summaryDivider} />
        {/* Import button lives in the bar */}
        <TouchableOpacity
          style={styles.importBtn}
          onPress={handleImport}
          disabled={importStatus === 'loading'}
          activeOpacity={0.8}
        >
          {importStatus === 'loading' ? (
            <ActivityIndicator size="small" color={Colors.white} />
          ) : (
            <Text style={styles.importBtnText}>
              {importStatus === 'done' ? 'Re-import' : 'Import Contacts'}
            </Text>
          )}
        </TouchableOpacity>
      </View>

      {/* ── Permission / error banners ───────────────────────────── */}
      {importStatus === 'denied' && (
        <View style={styles.banner}>
          <Text style={styles.bannerText}>
            Contacts permission denied. Enable it in device settings.
          </Text>
        </View>
      )}
      {importStatus === 'error' && (
        <View style={styles.banner}>
          <Text style={styles.bannerText}>
            Failed to load contacts. Please try again.
          </Text>
        </View>
      )}

      {/* ── Search ──────────────────────────────────────────────── */}
      {importStatus === 'done' && (
        <View style={styles.searchWrap}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search by name or phone..."
            placeholderTextColor={Colors.textLight}
            value={search}
            onChangeText={setSearch}
            clearButtonMode="while-editing"
          />
        </View>
      )}

      {/* ── FlatList ────────────────────────────────────────────── */}
      <FlatList
        data={filtered}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        ItemSeparatorComponent={ItemSeparator}
        ListEmptyComponent={ListEmpty}
        contentContainerStyle={[
          styles.listContent,
          filtered.length === 0 && styles.listContentEmpty,
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      />

      {/* ── Bottom action bar ────────────────────────────────────── */}
      {selectedIds.size > 0 && (
        <View style={styles.bottomBar}>
          <Text style={styles.bottomBarLabel}>
            {selectedIds.size} guest{selectedIds.size !== 1 ? 's' : ''} selected
          </Text>
          <TouchableOpacity style={styles.addBtn} activeOpacity={0.8}>
            <Text style={styles.addBtnText}>Add to Event</Text>
          </TouchableOpacity>
        </View>
      )}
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

  // Summary bar
  summaryBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    gap: Spacing.sm,
  },
  summaryItem: {
    alignItems: 'center',
    minWidth: 52,
  },
  summaryValue: {
    fontSize: Typography.lg,
    fontWeight: '700',
    color: Colors.primary,
  },
  summaryLabel: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
    marginTop: 1,
  },
  summaryDivider: {
    width: 1,
    height: 32,
    backgroundColor: Colors.border,
  },
  importBtn: {
    flex: 1,
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 36,
  },
  importBtnText: {
    fontSize: Typography.sm,
    fontWeight: '600',
    color: Colors.white,
  },

  // Banners
  banner: {
    backgroundColor: Colors.dangerLight,
    borderBottomWidth: 1,
    borderBottomColor: Colors.danger,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  bannerText: {
    fontSize: Typography.sm,
    color: Colors.danger,
    fontWeight: '500',
  },

  // Search
  searchWrap: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  searchInput: {
    backgroundColor: Colors.background,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 2,
    fontSize: Typography.base,
    color: Colors.text,
  },

  // List
  listContent: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.sm,
    paddingBottom: 90,
  },
  listContentEmpty: {
    flexGrow: 1,
  },

  // Row
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 4,
  },
  rowSelected: {
    borderColor: Colors.primary,
    backgroundColor: '#eff6ff',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surfaceAlt,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.sm,
  },
  avatarSelected: {
    backgroundColor: Colors.primary,
  },
  avatarText: {
    fontSize: Typography.sm,
    fontWeight: '700',
    color: Colors.white,
  },
  rowInfo: {
    flex: 1,
    marginRight: Spacing.sm,
  },
  rowName: {
    fontSize: Typography.base,
    fontWeight: '600',
    color: Colors.text,
  },
  rowPhone: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    marginTop: 2,
  },

  // Checkbox
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  checkmark: {
    width: 10,
    height: 6,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderColor: Colors.white,
    transform: [{ rotate: '-45deg' }, { translateY: -1 }],
  },

  // Separator
  separator: {
    height: Spacing.sm,
  },

  // Empty state
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xxl,
    paddingHorizontal: Spacing.xl,
  },
  emptyTitle: {
    fontSize: Typography.md,
    fontWeight: '600',
    color: Colors.text,
    textAlign: 'center',
    marginBottom: Spacing.xs,
  },
  emptyBody: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 20,
  },

  // Bottom action bar
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 4,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  bottomBarLabel: {
    fontSize: Typography.sm,
    fontWeight: '500',
    color: Colors.textMuted,
  },
  addBtn: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
  },
  addBtnText: {
    fontSize: Typography.sm,
    fontWeight: '600',
    color: Colors.white,
  },
});

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Contact, ContactInput } from '../types';
import {
  clearLastCalled,
  createContact,
  deleteContact,
  initDb,
  listContacts,
  markCalled,
  updateContact,
} from '../db';
import { pickSuggestion, sortByUrgency } from '../suggestions';
import { ContactRow } from '../components/ContactRow';
import { SuggestionCard } from '../components/SuggestionCard';
import { ReminderBanner } from '../components/ReminderBanner';
import { ContactForm } from './ContactForm';
import { ContactPicker } from './ContactPicker';
import { DeviceContact } from '../contacts-import';
import {
  ensureNotificationSetup,
  scheduleWeeklyReminder,
} from '../notifications';
import { useLang } from '../i18n/context';
import { colors, radii, spacing } from '../theme';

export function HomeScreen() {
  const { t, lang, setLang, isRTL } = useLang();
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const [pickerVisible, setPickerVisible] = useState(false);
  const [editing, setEditing] = useState<Contact | null>(null);
  const [prefill, setPrefill] = useState<{ name: string; phone: string } | null>(null);

  const refresh = useCallback(async () => {
    const rows = await listContacts();
    setContacts(rows);
  }, []);

  useEffect(() => {
    (async () => {
      await initDb();
      await refresh();
      const granted = await ensureNotificationSetup();
      if (granted) {
        await scheduleWeeklyReminder(t.notifTitle, t.notifBody);
      }
    })();
  }, [refresh, t.notifTitle, t.notifBody]);

  const sorted = useMemo(() => sortByUrgency(contacts), [contacts]);
  const suggestion = useMemo(() => pickSuggestion(contacts), [contacts]);

  const onMarkCalled = async (id: number) => {
    await markCalled(id);
    await refresh();
  };

  const onSave = async (input: ContactInput) => {
    if (editing) {
      await updateContact(editing.id, input);
    } else {
      await createContact(input);
    }
    await refresh();
  };

  const onDelete = async (id: number) => {
    await deleteContact(id);
    await refresh();
  };

  const onClearLastCalled = async (id: number) => {
    await clearLastCalled(id);
    await refresh();
  };

  const openNew = () => {
    setEditing(null);
    setPrefill(null);
    setFormVisible(true);
  };

  const openEdit = (c: Contact) => {
    setEditing(c);
    setPrefill(null);
    setFormVisible(true);
  };

  const onPickFromPhone = (picked: DeviceContact) => {
    setEditing(null);
    setPrefill({ name: picked.name, phone: picked.phone });
    setFormVisible(true);
  };

  const align = isRTL ? 'right' : 'left';

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <View style={[styles.titleBar, isRTL && styles.titleBarRtl]}>
        <View style={styles.titleWrap}>
          <Text style={[styles.title, { textAlign: align }]}>{t.appTitle}</Text>
          <Text style={[styles.subtitle, { textAlign: align }]}>{t.appSubtitle}</Text>
        </View>
        <View style={[styles.titleActions, isRTL && styles.titleActionsRtl]}>
          <Pressable
            onPress={() => setLang(lang === 'en' ? 'ar' : 'en')}
            style={styles.langBtn}
            hitSlop={8}
          >
            <Text style={styles.langBtnText}>{t.switchTo}</Text>
          </Pressable>
          <Pressable
            onPress={() => setPickerVisible(true)}
            style={styles.secondaryBtn}
            hitSlop={8}
          >
            <Text style={styles.secondaryBtnText}>{t.fromPhone}</Text>
          </Pressable>
          <Pressable onPress={openNew} style={styles.addBtn} hitSlop={8}>
            <Text style={styles.addBtnText}>{t.newContact}</Text>
          </Pressable>
        </View>
      </View>

      <FlatList
        data={sorted}
        keyExtractor={(c) => String(c.id)}
        ListHeaderComponent={
          <View>
            <ReminderBanner />
            <SuggestionCard contact={suggestion} onMarkCalled={onMarkCalled} />
            {sorted.length > 0 && (
              <Text style={[styles.listHeading, { textAlign: align }]}>
                {t.allContactsHeading}
              </Text>
            )}
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>{t.emptyTitle}</Text>
            <Text style={styles.emptyBody}>{t.emptyBody}</Text>
          </View>
        }
        renderItem={({ item }) => (
          <ContactRow
            contact={item}
            onMarkCalled={onMarkCalled}
            onEdit={openEdit}
          />
        )}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={async () => {
              setRefreshing(true);
              await refresh();
              setRefreshing(false);
            }}
          />
        }
        contentContainerStyle={contacts.length === 0 ? styles.emptyContent : undefined}
      />

      <ContactForm
        visible={formVisible}
        initial={editing}
        prefill={prefill}
        onClose={() => setFormVisible(false)}
        onSave={onSave}
        onDelete={onDelete}
        onClearLastCalled={onClearLastCalled}
      />

      <ContactPicker
        visible={pickerVisible}
        onClose={() => setPickerVisible(false)}
        onPick={onPickFromPhone}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  titleBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
    gap: spacing.sm,
  },
  titleBarRtl: { flexDirection: 'row-reverse' },
  titleWrap: { flexShrink: 1 },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.primary,
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 2,
  },
  titleActions: {
    flexDirection: 'row',
    gap: spacing.xs,
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
  },
  titleActionsRtl: { flexDirection: 'row-reverse' },
  langBtn: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.md,
    backgroundColor: colors.primaryLight,
  },
  langBtnText: {
    color: colors.primaryDark,
    fontWeight: '700',
    fontSize: 13,
  },
  addBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.md,
  },
  addBtnText: {
    color: colors.textOnPrimary,
    fontWeight: '700',
    fontSize: 13,
  },
  secondaryBtn: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  secondaryBtnText: {
    color: colors.primary,
    fontWeight: '600',
    fontSize: 13,
  },
  listHeading: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: colors.textMuted,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  empty: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xxl,
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  emptyBody: {
    fontSize: 14,
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: 20,
  },
  emptyContent: { flexGrow: 1 },
});

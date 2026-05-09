import React from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { Contact } from '../types';
import { describeLastCalled } from '../suggestions';
import { useLang } from '../i18n/context';
import { colors, radii, spacing } from '../theme';

type Props = {
  contact: Contact | null;
  onMarkCalled: (id: number) => void;
};

export function SuggestionCard({ contact, onMarkCalled }: Props) {
  const { t, isRTL } = useLang();
  const align = isRTL ? 'right' : 'left';

  if (!contact) {
    return (
      <View style={styles.card}>
        <Text style={[styles.label, { textAlign: align }]}>{t.thisWeek}</Text>
        <Text style={[styles.empty, { textAlign: align }]}>{t.emptySuggestion}</Text>
      </View>
    );
  }

  const call = () => {
    const number = contact.phone.replace(/\s/g, '');
    Linking.openURL(`tel:${number}`);
    onMarkCalled(contact.id);
  };

  return (
    <View style={styles.card}>
      <Text style={[styles.label, { textAlign: align }]}>{t.callThisWeek}</Text>
      <Text style={[styles.name, { textAlign: align }]}>{contact.name}</Text>
      <Text style={[styles.relation, { textAlign: align }]}>
        {t.relations[contact.relation]} · {describeLastCalled(contact, t)}
      </Text>
      <View style={[styles.actions, isRTL && styles.actionsRtl]}>
        <Pressable style={styles.callBtn} onPress={call}>
          <Text style={styles.callBtnText}>{t.callNow}</Text>
        </Pressable>
        <Pressable
          style={styles.markBtn}
          onPress={() => onMarkCalled(contact.id)}
        >
          <Text style={styles.markBtnText}>{t.markCalled}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.primary,
    borderRadius: radii.lg,
    padding: spacing.xl,
    margin: spacing.lg,
  },
  label: {
    color: colors.primaryLight,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  name: {
    color: colors.textOnPrimary,
    fontSize: 28,
    fontWeight: '700',
    marginTop: spacing.sm,
  },
  relation: {
    color: colors.primaryLight,
    fontSize: 14,
    marginTop: spacing.xs,
  },
  empty: {
    color: colors.primaryLight,
    fontSize: 14,
    marginTop: spacing.sm,
  },
  actions: {
    flexDirection: 'row',
    marginTop: spacing.lg,
    gap: spacing.sm,
  },
  actionsRtl: { flexDirection: 'row-reverse' },
  callBtn: {
    backgroundColor: colors.accent,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radii.md,
    flex: 1,
    alignItems: 'center',
  },
  callBtnText: {
    color: colors.primaryDark,
    fontWeight: '700',
    fontSize: 15,
  },
  markBtn: {
    backgroundColor: 'transparent',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.primaryLight,
    flex: 1,
    alignItems: 'center',
  },
  markBtnText: {
    color: colors.primaryLight,
    fontWeight: '600',
    fontSize: 15,
  },
});

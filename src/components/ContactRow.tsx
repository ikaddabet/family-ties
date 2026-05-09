import React from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { Contact } from '../types';
import { describeLastCalled, urgencyLevel } from '../suggestions';
import { useLang } from '../i18n/context';
import { colors, radii, spacing } from '../theme';

type Props = {
  contact: Contact;
  onMarkCalled: (id: number) => void;
  onEdit: (contact: Contact) => void;
};

const URGENCY_COLOR = {
  fresh: colors.fresh,
  due: colors.due,
  overdue: colors.overdue,
  critical: colors.critical,
};

export function ContactRow({ contact, onMarkCalled, onEdit }: Props) {
  const { t, isRTL } = useLang();
  const level = urgencyLevel(contact);
  const dotColor = URGENCY_COLOR[level];

  const call = () => {
    const number = contact.phone.replace(/\s/g, '');
    Linking.openURL(`tel:${number}`);
    onMarkCalled(contact.id);
  };

  const align = isRTL ? 'right' : 'left';

  return (
    <View style={[styles.row, isRTL && styles.rowRtl]}>
      <View style={[styles.dot, { backgroundColor: dotColor }]} />
      <Pressable style={styles.body} onPress={() => onEdit(contact)}>
        <Text style={[styles.name, { textAlign: align }]}>{contact.name}</Text>
        <Text style={[styles.meta, { textAlign: align }]}>
          {t.relations[contact.relation]} · {describeLastCalled(contact, t)}
        </Text>
      </Pressable>
      <Pressable style={styles.callBtn} onPress={call}>
        <Text style={styles.callBtnText}>{t.call}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.surface,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  rowRtl: { flexDirection: 'row-reverse' },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: spacing.md,
  },
  body: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  meta: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 2,
  },
  callBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radii.md,
  },
  callBtnText: {
    color: colors.textOnPrimary,
    fontWeight: '600',
  },
});

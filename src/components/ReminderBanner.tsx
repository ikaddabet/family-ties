import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { pickReminder } from '../hadith';
import { useLang } from '../i18n/context';
import { colors, radii, spacing } from '../theme';

export function ReminderBanner() {
  const { lang, isRTL } = useLang();
  const reminder = pickReminder(lang);
  const align = isRTL ? 'right' : 'left';
  return (
    <View style={styles.wrap}>
      <Text style={[styles.text, { textAlign: align, writingDirection: isRTL ? 'rtl' : 'ltr' }]}>
        “{reminder.text}”
      </Text>
      <Text style={[styles.source, { textAlign: align }]}>— {reminder.source}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: colors.primaryLight,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.sm,
    padding: spacing.lg,
    borderRadius: radii.md,
  },
  text: {
    color: colors.primaryDark,
    fontSize: 14,
    fontStyle: 'italic',
    lineHeight: 22,
  },
  source: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '600',
    marginTop: spacing.xs,
  },
});

import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Contact, ContactInput, RELATIONS, Relation } from '../types';
import { useLang } from '../i18n/context';
import { colors, radii, spacing } from '../theme';

type Props = {
  visible: boolean;
  initial: Contact | null;
  prefill?: { name: string; phone: string } | null;
  onClose: () => void;
  onSave: (input: ContactInput) => Promise<void>;
  onDelete?: (id: number) => Promise<void>;
  onClearLastCalled?: (id: number) => Promise<void>;
};

export function ContactForm({
  visible,
  initial,
  prefill,
  onClose,
  onSave,
  onDelete,
  onClearLastCalled,
}: Props) {
  const { t, isRTL } = useLang();
  const [name, setName] = useState(initial?.name ?? prefill?.name ?? '');
  const [phone, setPhone] = useState(initial?.phone ?? prefill?.phone ?? '');
  const [relation, setRelation] = useState<Relation>(initial?.relation ?? 'parent');
  const [notes, setNotes] = useState(initial?.notes ?? '');

  React.useEffect(() => {
    if (visible) {
      setName(initial?.name ?? prefill?.name ?? '');
      setPhone(initial?.phone ?? prefill?.phone ?? '');
      setRelation(initial?.relation ?? 'parent');
      setNotes(initial?.notes ?? '');
    }
  }, [visible, initial, prefill]);

  const submit = async () => {
    if (!name.trim() || !phone.trim()) {
      Alert.alert(t.missingInfoTitle, t.missingInfoBody);
      return;
    }
    await onSave({ name, phone, relation, notes });
    onClose();
  };

  const confirmDelete = () => {
    if (!initial || !onDelete) return;
    Alert.alert(t.deletePromptTitle, t.deletePromptBody(initial.name), [
      { text: t.cancel, style: 'cancel' },
      {
        text: t.deleteConfirm,
        style: 'destructive',
        onPress: async () => {
          await onDelete(initial.id);
          onClose();
        },
      },
    ]);
  };

  const align = isRTL ? 'right' : 'left';
  const writingDirection = isRTL ? 'rtl' : 'ltr';

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.flex} edges={['top', 'bottom', 'left', 'right']}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.flex}
        >
          <View style={styles.header}>
            <Pressable onPress={onClose} hitSlop={10}>
              <Text style={styles.headerCancel}>{t.cancel}</Text>
            </Pressable>
            <Text style={styles.headerTitle}>
              {initial ? t.editContact : t.newContactTitle}
            </Text>
            <Pressable onPress={submit} hitSlop={10}>
              <Text style={styles.headerSave}>{t.save}</Text>
            </Pressable>
          </View>

          <ScrollView
            contentContainerStyle={styles.body}
            keyboardShouldPersistTaps="handled"
          >
            <Field label={t.fieldName} align={align}>
              <TextInput
                style={[styles.input, { textAlign: align, writingDirection }]}
                value={name}
                onChangeText={setName}
                placeholder={t.namePlaceholder}
                autoCapitalize="words"
              />
            </Field>
            <Field label={t.fieldPhone} align={align}>
              <TextInput
                style={[styles.input, { textAlign: align, writingDirection: 'ltr' }]}
                value={phone}
                onChangeText={setPhone}
                placeholder={t.phonePlaceholder}
                keyboardType="phone-pad"
              />
            </Field>
            <Field label={t.fieldRelation} align={align}>
              <View style={[styles.chips, isRTL && styles.chipsRtl]}>
                {RELATIONS.map((r) => {
                  const active = r.value === relation;
                  return (
                    <Pressable
                      key={r.value}
                      onPress={() => setRelation(r.value)}
                      style={[styles.chip, active && styles.chipActive]}
                    >
                      <Text style={[styles.chipText, active && styles.chipTextActive]}>
                        {t.relations[r.value]}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </Field>
            <Field label={t.fieldNotes} align={align}>
              <TextInput
                style={[
                  styles.input,
                  styles.notesInput,
                  { textAlign: align, writingDirection },
                ]}
                value={notes}
                onChangeText={setNotes}
                placeholder={t.notesPlaceholder}
                multiline
              />
            </Field>

            {initial && (
              <View style={styles.dangerZone}>
                {onClearLastCalled && initial.lastCalledAt != null && (
                  <Pressable
                    onPress={() => onClearLastCalled(initial.id)}
                    style={styles.secondaryBtn}
                  >
                    <Text style={styles.secondaryBtnText}>{t.resetLastCalled}</Text>
                  </Pressable>
                )}
                {onDelete && (
                  <Pressable onPress={confirmDelete} style={styles.deleteBtn}>
                    <Text style={styles.deleteBtnText}>{t.deleteContact}</Text>
                  </Pressable>
                )}
              </View>
            )}
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
}

function Field({
  label,
  align,
  children,
}: {
  label: string;
  align: 'left' | 'right';
  children: React.ReactNode;
}) {
  return (
    <View style={styles.field}>
      <Text style={[styles.fieldLabel, { textAlign: align }]}>{label}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.surface,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  headerTitle: { fontSize: 16, fontWeight: '700', color: colors.text },
  headerCancel: { fontSize: 16, color: colors.textMuted },
  headerSave: { fontSize: 16, color: colors.primary, fontWeight: '700' },
  body: { padding: spacing.lg, paddingBottom: spacing.xxl },
  field: { marginBottom: spacing.lg },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: colors.textMuted,
    marginBottom: spacing.sm,
  },
  input: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontSize: 16,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
  },
  notesInput: { minHeight: 80, textAlignVertical: 'top' },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chipsRtl: { flexDirection: 'row-reverse' },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipText: { fontSize: 14, color: colors.text },
  chipTextActive: { color: colors.textOnPrimary, fontWeight: '600' },
  dangerZone: {
    marginTop: spacing.xl,
    gap: spacing.sm,
  },
  secondaryBtn: {
    paddingVertical: spacing.md,
    alignItems: 'center',
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  secondaryBtnText: { color: colors.text, fontWeight: '600' },
  deleteBtn: {
    paddingVertical: spacing.md,
    alignItems: 'center',
    borderRadius: radii.md,
    backgroundColor: '#fdecea',
  },
  deleteBtnText: { color: colors.danger, fontWeight: '700' },
});

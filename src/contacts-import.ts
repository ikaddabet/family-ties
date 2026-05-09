import * as Contacts from 'expo-contacts';

export type DeviceContact = {
  id: string;
  name: string;
  phone: string;
};

export async function ensureContactsPermission(): Promise<boolean> {
  const existing = await Contacts.getPermissionsAsync();
  if (existing.granted) return true;
  const req = await Contacts.requestPermissionsAsync();
  return req.granted;
}

export async function loadDeviceContacts(): Promise<DeviceContact[]> {
  const { data } = await Contacts.getContactsAsync({
    fields: [Contacts.Fields.Name, Contacts.Fields.PhoneNumbers],
    sort: Contacts.SortTypes.FirstName,
  });

  const out: DeviceContact[] = [];
  for (const c of data) {
    const phone = c.phoneNumbers?.[0]?.number?.trim();
    const name = c.name?.trim();
    if (!phone || !name) continue;
    out.push({ id: c.id ?? `${name}-${phone}`, name, phone });
  }
  return out;
}

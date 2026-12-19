/**
 * Display labels for directory tag values.
 *
 * Some records carry short machine values as their tags (`al-pastor`,
 * `gourmet-fusion`) because the taco page uses those same values as filter
 * ids. The directory renders the label instead, so a card never shows a
 * lowercase slug next to cards that show "Live Grill" or "Corporate".
 *
 * The stored value never changes: filtering and search keep matching the raw
 * tag, and the label is display only.
 */
export const TAG_LABELS: Record<string, string> = {
  'al-pastor': 'Al Pastor & Trompo',
  'birria': 'Birria & Quesabirria',
  'breakfast': 'Breakfast Tacos',
  'carne-asada-carnitas': 'Carne Asada & Carnitas',
  'gourmet-fusion': 'Gourmet & Fusion',
  'seafood-baja': 'Seafood & Baja',
  'vegan': 'Vegan & Vegetarian',
};

/** The label for a tag, or the tag itself when it is already a label. */
export const tagLabel = (tag: string): string => TAG_LABELS[tag] ?? tag;

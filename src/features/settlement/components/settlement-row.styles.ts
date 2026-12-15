/** Compact grouped lists; status chips retain their shared appearance. */
export const settlementListStyles = {
  // Lists share the section's surface instead of drawing another card edge.
  container: { width: '100%', minWidth: 0, boxSizing: 'border-box' },
  item: { width: '100%', minWidth: 0, borderBottom: 1, borderColor: 'divider', textAlign: 'left', '&:last-child': { borderBottom: 0 } },
  row: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1, width: '100%', boxSizing: 'border-box', minWidth: 0, minHeight: 44, px: 0, py: 0.5 },
  avatar: { width: 30, height: 30, fontSize: 13, fontWeight: 600, flexShrink: 0 },
  identity: { flex: 1, minWidth: 0, textAlign: 'left' },
  name: { minWidth: 0, fontSize: 14, fontWeight: 600, lineHeight: 1.4, overflowWrap: 'anywhere', textAlign: 'left' },
  trailing: { display: 'flex', alignItems: 'center', justifyContent: 'flex-end', flexWrap: 'wrap', gap: 0.75, minWidth: 0, maxWidth: '60%', '& > .MuiChip-root': { alignSelf: 'center' } },
  amount: {
    flex: '0 1 auto', minWidth: 0, maxWidth: '100%', textAlign: 'right',
    fontSize: 14, fontWeight: 700, lineHeight: 1.4, fontVariantNumeric: 'tabular-nums',
    overflowWrap: 'anywhere', color: 'text.primary',
  },
  secondary: { fontSize: 12, color: 'text.secondary', overflowWrap: 'anywhere' },
  details: { display: 'flex', flexDirection: 'column', gap: 0.25, px: 0, pb: 0.75, minWidth: 0, textAlign: 'left' },
} as const;

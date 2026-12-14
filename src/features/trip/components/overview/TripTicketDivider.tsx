import { Box } from '@mui/material';

/** Ticket perforation with decorative edge notches; content and focus stay unclipped. */
const TripTicketDivider = () => (
  <Box aria-hidden="true" sx={{ display: 'flex', alignItems: 'center', gap: 1, bgcolor: 'background.paper' }}>
    <Box sx={{ width: 10, height: 20, flexShrink: 0, bgcolor: 'var(--app-page-surface)', borderRadius: '0 var(--app-radius-pill) var(--app-radius-pill) 0' }} />
    <Box sx={{ flex: 1, borderTop: '1px dashed', borderColor: 'divider' }} />
    <Box sx={{ width: 10, height: 20, flexShrink: 0, bgcolor: 'var(--app-page-surface)', borderRadius: 'var(--app-radius-pill) 0 0 var(--app-radius-pill)' }} />
  </Box>
);

export default TripTicketDivider;

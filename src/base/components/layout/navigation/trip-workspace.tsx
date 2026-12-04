import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined';
import NotesRoundedIcon from '@mui/icons-material/NotesRounded';
import type { AppNavigationItem } from './config';

interface TripWorkspaceItem extends AppNavigationItem {
  labelKey: 'plan' | 'expenses' | 'settlement' | 'notes';
}

/** The same four trip destinations power the sidebar, mobile tabs and Home shortcuts. */
export const TRIP_WORKSPACE_ITEMS: readonly TripWorkspaceItem[] = [
  { id: 'plan', href: '/plan', labelKey: 'plan', icon: <CalendarMonthOutlinedIcon /> },
  { id: 'expenses', href: '/expenses', labelKey: 'expenses', icon: <AccountBalanceWalletOutlinedIcon /> },
  { id: 'settlement', href: '/settlement', labelKey: 'settlement', icon: <PaymentsOutlinedIcon /> },
  { id: 'notes', href: '/notes', labelKey: 'notes', icon: <NotesRoundedIcon /> },
];

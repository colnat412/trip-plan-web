'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { usePathname } from 'next/navigation';
import { Badge, IconButton, Tooltip } from '@mui/material';
import NotificationsNoneRoundedIcon from '@mui/icons-material/NotificationsNoneRounded';
import { useTranslations } from 'next-intl';
import { useNotifications } from '../context/NotificationContext';
import NotificationInbox from './NotificationInbox';

interface NotificationBellProps {
  buttonContainer?: HTMLElement | null;
}

const NotificationBell = ({ buttonContainer }: NotificationBellProps) => {
  const t = useTranslations('notification');
  const notifications = useNotifications();
  const pathname = usePathname();
  const [initialId, setInitialId] = useState<string | null>(null);
  const setInboxOpen = notifications?.setInboxOpen;
  useEffect(() => {
    if (!setInboxOpen) return;
    const checkLink = () => {
      const url = new URL(window.location.href);
      const id = url.searchParams.get('notificationId');
      if (id && /^[a-zA-Z0-9]{1,64}$/.test(id)) {
        setInitialId(id);
        setInboxOpen(true);
        url.searchParams.delete('notificationId');
        window.history.replaceState(
          window.history.state,
          '',
          url.pathname + url.search + url.hash,
        );
      }
    };
    checkLink();
    window.addEventListener('focus', checkLink);
    return () => window.removeEventListener('focus', checkLink);
  }, [pathname, setInboxOpen]);
  if (!notifications) return null;
  const button = (
      <Tooltip title={t('title')}>
        <IconButton
          data-liquid-surface="notification"
          color="primary"
          aria-haspopup="dialog"
          aria-expanded={notifications.inboxOpen}
          aria-label={t('bellLabel', { count: notifications.count })}
          onClick={() => {
            setInitialId(null);
            notifications.setInboxOpen(true);
            void notifications.refresh();
          }}
          sx={{ width: 44, height: 44, flexShrink: 0,
            ...(buttonContainer && { color: notifications.inboxOpen ? 'primary.main' : 'text.secondary',
              bgcolor: notifications.inboxOpen ? 'action.selected' : 'transparent' }) }}
        >
          <Badge badgeContent={notifications.count} max={99} color="primary"
            sx={{ '& .MuiBadge-badge': {
              minWidth: 14, height: 14, px: '3px', fontSize: '9px', lineHeight: '14px', fontWeight: 600,
              top: 2, right: 2,
            } }}>
            <NotificationsNoneRoundedIcon sx={{ fontSize: 20 }} />
          </Badge>
        </IconButton>
      </Tooltip>
  );
  return (
    <>
      {buttonContainer ? createPortal(button, buttonContainer) : button}
      {notifications.inboxOpen && (
        <NotificationInbox
          initialId={initialId}
          onClose={() => {
            notifications.setInboxOpen(false);
            setInitialId(null);
          }}
        />
      )}
    </>
  );
};
export default NotificationBell;

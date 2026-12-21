'use client';

import AppEmptyState from '@/base/components/ui/AppEmptyState';

import AppErrorState from '@/base/components/ui/AppErrorState';

import {
  AppLoadingIndicator,
  AppDialog,
  AppButton,
  AppInfiniteScrollTrigger,
} from '@/base/components/ui';

import { Avatar, Box, Chip, Stack, Typography } from '@mui/material';
import HistoryRoundedIcon from '@mui/icons-material/HistoryRounded';
import AddCircleRoundedIcon from '@mui/icons-material/AddCircleRounded';
import AppEditIcon from '@/base/components/ui/AppEditIcon';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import SwapVertRoundedIcon from '@mui/icons-material/SwapVertRounded';
import AccessTimeRoundedIcon from '@mui/icons-material/AccessTimeRounded';
import { useTranslations } from 'next-intl';

import { useUserContext } from '@/features/user/context/UserContext';
import usePlanActivityLogs from '../hooks/usePlanActivityLogs';
import type { ActivityLogAction, PlanActivityLog } from '../types';



const ACTION_CONFIGS = {
  CREATED: {
    label: 'Tạo mới',
    bg: 'rgba(22, 163, 74, 0.08)',
    color: '#16A34A',
    borderColor: 'rgba(22, 163, 74, 0.25)',
    icon: <AddCircleRoundedIcon sx={{ fontSize: '13px' }} />,
  },
  UPDATED: {
    bg: 'color-mix(in srgb, var(--mui-palette-primary-main) 10%, transparent)',
    color: 'var(--mui-palette-primary-main)',
    borderColor: 'color-mix(in srgb, var(--mui-palette-primary-main) 25%, transparent)',
    icon: <AppEditIcon sx={{ fontSize: '13px' }} />,
  },
  STATUS_CHANGED: {
    label: 'Trạng thái',
    bg: 'rgba(245, 158, 11, 0.1)',
    color: '#D97706',
    borderColor: 'rgba(245, 158, 11, 0.25)',
    icon: <CheckCircleRoundedIcon sx={{ fontSize: '13px' }} />,
  },
  DELETED: {
    label: 'Đã xóa',
    bg: 'rgba(220, 38, 38, 0.08)',
    color: '#DC2626',
    borderColor: 'rgba(220, 38, 38, 0.22)',
    icon: <DeleteOutlineRoundedIcon sx={{ fontSize: '13px' }} />,
  },
  REORDERED: {
    label: 'Sắp xếp',
    bg: 'color-mix(in srgb, var(--mui-palette-primary-main) 8%, transparent)',
    color: 'var(--mui-palette-primary-main)',
    borderColor: 'color-mix(in srgb, var(--mui-palette-primary-main) 20%, transparent)',
    icon: <SwapVertRoundedIcon sx={{ fontSize: '13px' }} />,
  },
  DEFAULT: {
    label: 'Thay đổi',
    bg: 'rgba(71, 85, 105, 0.08)',
    color: '#475569',
    borderColor: 'rgba(71, 85, 105, 0.2)',
    icon: <HistoryRoundedIcon sx={{ fontSize: '13px' }} />,
  },
} as const;

const formatLogTime = (isoString: string) => {
  try {
    const date = new Date(isoString);
    return date.toLocaleString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  } catch {
    return isoString;
  }
};

export interface ActivityLogDialogProps {
  open: boolean;
  onClose: () => void;
  tripId: string | number | null;
}

const ActivityLogDialog = ({
  open,
  onClose,
  tripId,
}: ActivityLogDialogProps) => {
  const t = useTranslations('plan');
  const { user } = useUserContext();
  const {
    logs,
    isLoading,
    error,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
    refetch,
  } = usePlanActivityLogs({ tripId, enabled: open });

  const getActionConfig = (action: ActivityLogAction) => {
    return ACTION_CONFIGS[action] ?? ACTION_CONFIGS.DEFAULT;
  };

  return (
    <AppDialog
      open={open}
      onClose={onClose}
      title={t('activityLog.title')}
      icon={<HistoryRoundedIcon />}
      maxWidth="md"
      actions={
        <AppButton intent="secondary" onClick={onClose}>
          {t('activityLog.close')}
        </AppButton>
      }
    >
      {isLoading ? (
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 1.5,
            py: 6,
          }}
        >
          <AppLoadingIndicator />
        </Box>
      ) : error ? (
        <AppErrorState
          status={error.status}
          onRetry={() => refetch()}
          compact
        />
      ) : logs.length === 0 ? (
        <AppEmptyState title={t('activityLog.emptyTitle')} />
      ) : (
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 1.5,
            pr: 0.5,
            bgcolor: 'transparent',
            '&::-webkit-scrollbar': { width: '6px' },
            '&::-webkit-scrollbar-track': { bgcolor: 'transparent' },
            '&::-webkit-scrollbar-thumb': {
              bgcolor: 'divider',
              borderRadius: 'var(--app-radius-detail)',
              '&:hover': { bgcolor: 'text.disabled' },
            },
          }}
        >
          {logs.map((log: PlanActivityLog) => {
            const actionCfg = getActionConfig(log.action);
            return (
              <Box
                key={log.id}
                sx={{
                  flexShrink: 0,
                  width: '100%',
                  boxSizing: 'border-box',
                  p: 2,
                  borderRadius: 'var(--app-radius-card)',
                  bgcolor: 'background.paper',
                  border: '1px solid',
                  borderColor: 'divider',
                  boxShadow: 'none',
                  '&:hover': {
                    borderColor: 'primary.light',
                    bgcolor: 'action.hover',
                    boxShadow: 'none',
                  },
                }}
              >
                <Stack spacing={1.25}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: { xs: 'flex-start', sm: 'center' },
                      justifyContent: 'space-between',
                      flexDirection: { xs: 'column', sm: 'row' },
                      gap: 1,
                    }}
                  >
                    <Stack
                      direction="row"
                      spacing={1.25}
                      sx={{ alignItems: 'center', minWidth: 0 }}
                    >
                      <Avatar
                        src={log.userAvatar ?? undefined}
                        sx={{
                          width: 34,
                          height: 34,
                          fontSize: '13px',
                          fontWeight: 700,
                          bgcolor: 'color-mix(in srgb, var(--mui-palette-primary-main) 8%, transparent)',
                          color: 'primary.main',
                          border: '1px solid',
                          borderColor: 'color-mix(in srgb, var(--mui-palette-primary-main) 18%, transparent)',
                          flexShrink: 0,
                        }}
                      >
                        {log.userName
                          ? log.userName.charAt(0).toUpperCase()
                          : 'U'}
                      </Avatar>
                      <Box sx={{ minWidth: 0 }}>
                        <Typography
                          sx={{
                            fontSize: '13.5px',
                            fontWeight: 700,
                            color: 'text.primary',
                            lineHeight: 1.3,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {user?.id != null && String(user.id) === String(log.userId) ? t('activityLog.you') : log.userName}
                        </Typography>
                        {log.userEmail && (
                          <Typography
                            variant="caption"
                            sx={{
                              color: 'text.secondary',
                              fontSize: '11.5px',
                              display: 'block',
                              lineHeight: 1.2,
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {log.userEmail}
                          </Typography>
                        )}
                      </Box>
                    </Stack>

                    <Stack
                      direction="row"
                      spacing={1}
                      sx={{
                        alignItems: 'center',
                        flexShrink: 0,
                        alignSelf: { xs: 'flex-start', sm: 'center' },
                      }}
                    >
                      <Chip
                        size="small"
                        icon={actionCfg.icon}
                        label={'label' in actionCfg ? actionCfg.label : t('activityLog.updated')}
                        sx={{
                          height: 24,
                          fontSize: '11px',
                          fontWeight: 700,
                          borderRadius: 'var(--app-radius-small)',
                          bgcolor: actionCfg.bg,
                          color: actionCfg.color,
                          border: `1px solid ${actionCfg.borderColor}`,
                          '& .MuiChip-icon': {
                            color: 'inherit',
                            fontSize: '13px',
                          },
                        }}
                      />
                      <Stack
                        direction="row"
                        spacing={0.5}
                        sx={{ alignItems: 'center' }}
                      >
                        <AccessTimeRoundedIcon
                          sx={{ fontSize: '13px', color: 'text.disabled' }}
                        />
                        <Typography
                          variant="caption"
                          sx={{
                            color: 'text.secondary',
                            fontSize: '11.5px',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {formatLogTime(log.createdAt)}
                        </Typography>
                      </Stack>
                    </Stack>
                  </Box>

                  <Box
                    sx={{
                      pl: { xs: 0, sm: 5.5 },
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 0.5,
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: '13.5px',
                        fontWeight: 600,
                        color: 'text.primary',
                        lineHeight: 1.4,
                      }}
                    >
                      {log.activityTitle}
                    </Typography>
                    {log.description && (
                      <Typography
                        sx={{
                          fontSize: '12.5px',
                          color: 'text.secondary',
                          lineHeight: 1.45,
                        }}
                      >
                        {log.description}
                      </Typography>
                    )}
                  </Box>
                </Stack>
              </Box>
            );
          })}

          <AppInfiniteScrollTrigger
            hasMore={hasNextPage && !error}
            loading={isFetchingNextPage}
            onLoadMore={() => void fetchNextPage()}
          />
        </Box>
      )}
    </AppDialog>
  );
};

export default ActivityLogDialog;

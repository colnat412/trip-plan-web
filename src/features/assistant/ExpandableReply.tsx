import { type ReactNode, useLayoutEffect, useRef, useState } from 'react';
import { Box, ButtonBase, Stack } from '@mui/material';
import ExpandMoreRounded from '@mui/icons-material/ExpandMoreRounded';
import { useTranslations } from 'next-intl';

const previewHeight = 200;

export default function ExpandableReply({ children }: { children: ReactNode }) {
  const t = useTranslations('assistant');
  const content = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [long, setLong] = useState(false);

  useLayoutEffect(() => {
    const node = content.current;
    if (!node) return;
    setLong(node.getBoundingClientRect().height > previewHeight);
    const observer = new ResizeObserver(([entry]) => {
      setLong(entry.contentRect.height > previewHeight);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const collapsed = long && !expanded;
  return <Stack useFlexGap sx={{ gap: 0.5 }}>
    <Box sx={!expanded ? {
      maxHeight: previewHeight, overflow: 'clip',
      maskImage: collapsed ? 'linear-gradient(black calc(100% - 24px), transparent)' : undefined,
    } : undefined}>
      <Stack ref={content} useFlexGap sx={{ gap: 1 }} onFocusCapture={event => {
        if (collapsed && event.target.getBoundingClientRect().bottom >
          event.currentTarget.getBoundingClientRect().top + previewHeight - 24) setExpanded(true);
      }}>{children}</Stack>
    </Box>
    {long && <ButtonBase disableRipple data-liquid-skip aria-expanded={expanded}
      sx={{ alignSelf: 'center', minHeight: 44, gap: 0.5, color: 'primary.main', fontSize: 13,
        fontWeight: 600, '&.Mui-focusVisible': { outline: '2px solid', outlineOffset: 2 } }}
      onClick={() => {
        setExpanded(!expanded);
        if (expanded) requestAnimationFrame(() => content.current?.parentElement?.scrollIntoView({ block: 'nearest' }));
      }}>
      {t(expanded ? 'less' : 'more')}
      <ExpandMoreRounded sx={{ fontSize: 18, transform: expanded ? 'rotate(180deg)' : undefined }} />
    </ButtonBase>}
  </Stack>;
}

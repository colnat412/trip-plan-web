"use client";

import { SvgIcon, type SvgIconProps } from "@mui/material";

// Lucide SquarePen geometry (ISC/Feather MIT); notice: public/licenses/lucide.txt.
interface AppEditIconProps extends SvgIconProps {}

const AppEditIcon = (props: AppEditIconProps) => (
  <SvgIcon {...props} viewBox="0 0 24 24">
    <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" />
    </g>
  </SvgIcon>
);

export default AppEditIcon;

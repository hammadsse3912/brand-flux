import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function FiverrIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M13.5 5.5c-1.93 0-3.5 1.57-3.5 3.5v1H8v3h2v6h3v-6h3.5v6h3v-9H13V9c0-.28.22-.5.5-.5H15v-3h-1.5ZM18 2.5a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5Z" />
    </svg>
  );
}

function LinkedInIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1v5.35h-4v-4.74c0-1.13-.02-2.59-1.58-2.59-1.58 0-1.82 1.24-1.82 2.5v4.83h-4v-11Z" />
    </svg>
  );
}

function InstagramIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.25-1.46 1.5-1.46h1.55V4.46A20.6 20.6 0 0 0 14.3 4.3c-2.24 0-3.8 1.37-3.8 3.9v2.3H8v3h2.5V21h3Z" />
    </svg>
  );
}

function XIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M14.7 10.3 21.4 3h-1.6l-5.8 6.4L9.3 3H3.2l7 10.1L3.2 21h1.6l6.2-6.8L14.7 21h6.1l-7.3-10.7Zm-2.2 2.4-.7-1-5.7-8h2.4l4.6 6.5.7 1 6 8.4h-2.4l-4.9-6.9Z" />
    </svg>
  );
}

const icons = {
  Fiverr: FiverrIcon,
  LinkedIn: LinkedInIcon,
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
  X: XIcon,
} as const;

export type SocialIconName = keyof typeof icons;

export function SocialIcon({ name, ...props }: IconProps & { name: string }) {
  const Icon = icons[name as SocialIconName];
  if (!Icon) return null;
  return <Icon aria-hidden {...props} />;
}

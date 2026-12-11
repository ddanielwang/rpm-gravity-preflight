import type { SVGProps } from 'react'

export type IconName =
  | 'orbit'
  | 'globe'
  | 'download'
  | 'file'
  | 'info'
  | 'play'
  | 'pause'
  | 'replay'
  | 'chevron'
  | 'close'
  | 'alert'
  | 'check'
  | 'sliders'
  | 'camera'
  | 'layers'
  | 'spark'
  | 'target'
  | 'clock'
  | 'arrow'
  | 'chart'
  | 'rotate'
  | 'eye'
  | 'grid'
  | 'compass'

const paths: Record<IconName, React.ReactNode> = {
  orbit: (
    <>
      <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="9.2" ry="4.4" transform="rotate(-28 12 12)" />
      <ellipse cx="12" cy="12" rx="9.2" ry="4.4" transform="rotate(32 12 12)" opacity=".55" />
      <circle cx="19.4" cy="7.4" r="1.2" fill="currentColor" stroke="none" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <ellipse cx="12" cy="12" rx="8.6" ry="3.4" />
      <path d="M12 3.4v17.2M3.8 8.7h16.4M3.8 15.3h16.4" opacity=".75" />
    </>
  ),
  download: (
    <>
      <path d="M12 3.5v11.2M7.8 10.8 12 15l4.2-4.2" />
      <path d="M4.5 16.5v2.2c0 .9.7 1.6 1.6 1.6h11.8c.9 0 1.6-.7 1.6-1.6v-2.2" />
    </>
  ),
  file: (
    <>
      <path d="M6 3.5h7.2l4.8 4.8v12.2H6z" />
      <path d="M13 3.8v4.9h5M9 12.4h6M9 15.6h6M9 18.8h4" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M12 10.4v5.4" />
      <circle cx="12" cy="7.7" r=".9" fill="currentColor" stroke="none" />
    </>
  ),
  play: <path d="M8.4 5.2 19 12 8.4 18.8z" fill="currentColor" stroke="none" />,
  pause: (
    <>
      <rect x="7" y="5.2" width="3.1" height="13.6" rx=".7" fill="currentColor" stroke="none" />
      <rect x="13.9" y="5.2" width="3.1" height="13.6" rx=".7" fill="currentColor" stroke="none" />
    </>
  ),
  replay: (
    <>
      <path d="M5.2 9.3A8.1 8.1 0 1 1 4 15.6" />
      <path d="M5.4 4.6v5h5" />
    </>
  ),
  chevron: <path d="m6.5 9.3 5.5 5.4 5.5-5.4" />,
  close: <path d="M5.5 5.5 18.5 18.5M18.5 5.5 5.5 18.5" />,
  alert: (
    <>
      <path d="M12 3.4 21 20H3z" />
      <path d="M12 9v4.7" />
      <circle cx="12" cy="16.9" r=".9" fill="currentColor" stroke="none" />
    </>
  ),
  check: <path d="m4.8 12.4 4.7 4.6L19.4 6.8" />,
  sliders: (
    <>
      <path d="M4 7.2h16M4 12h16M4 16.8h16" />
      <circle cx="8.4" cy="7.2" r="2.1" fill="var(--panel, #0b1119)" />
      <circle cx="15.5" cy="12" r="2.1" fill="var(--panel, #0b1119)" />
      <circle cx="10.6" cy="16.8" r="2.1" fill="var(--panel, #0b1119)" />
    </>
  ),
  camera: (
    <>
      <path d="M3.5 8.2h3.2l1.4-2.1h7.8l1.4 2.1h3.2v10.2h-17z" />
      <circle cx="12" cy="13" r="3.5" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3.2 8.7 4.4L12 12 3.3 7.6z" />
      <path d="m4.4 11.5 7.6 3.9 7.6-3.9M4.4 15.4l7.6 3.9 7.6-3.9" opacity=".7" />
    </>
  ),
  spark: (
    <>
      <path d="M12 3.2v4.1M12 16.7v4.1M3.2 12h4.1M16.7 12h4.1M6 6l2.9 2.9M15.1 15.1 18 18M18 6l-2.9 2.9M8.9 15.1 6 18" />
      <circle cx="12" cy="12" r="2.1" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8.4" />
      <circle cx="12" cy="12" r="4.6" />
      <circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M12 7.2V12l3.2 2.1" />
    </>
  ),
  arrow: <path d="M4.5 12h14.2M13.5 6.9 18.7 12l-5.2 5.1" />,
  chart: (
    <>
      <path d="M4 4.2v15.6h16" />
      <path d="m7.2 14.3 3.5-3.7 3 2.4 4.4-5.3" />
    </>
  ),
  rotate: (
    <>
      <path d="M4.2 12a7.8 7.8 0 0 1 13.4-5.4L20 9" />
      <path d="M20 4.2V9h-4.8M19.8 12a7.8 7.8 0 0 1-13.4 5.4L4 15" />
      <path d="M4 19.8V15h4.8" />
    </>
  ),
  eye: (
    <>
      <path d="M2.8 12S6.2 6.2 12 6.2 21.2 12 21.2 12 17.8 17.8 12 17.8 2.8 12 2.8 12Z" />
      <circle cx="12" cy="12" r="2.8" />
    </>
  ),
  grid: (
    <>
      <rect x="3.8" y="3.8" width="16.4" height="16.4" rx="1" />
      <path d="M3.8 9.3h16.4M3.8 14.7h16.4M9.3 3.8v16.4M14.7 3.8v16.4" opacity=".65" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <path d="m15.8 8.2-2 5.6-5.6 2 2-5.6z" />
    </>
  ),
}

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName
  size?: number
}

export function Icon({ name, size = 18, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {paths[name]}
    </svg>
  )
}

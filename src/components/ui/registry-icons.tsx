import { createIcon, Svg } from '@gluestack-ui/core/icon/creator';
import { Path } from 'react-native-svg';

// Subject icons for the schools registry, kept in their own module so they are
// simple to extend. Built the same way as the base icon set, so they work with
// <Icon as={...} /> and inherit size and color.

export const MapPinIcon = createIcon({
  Root: Svg,
  viewBox: '0 0 24 24',
  path: (
    <>
      <Path
        d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
});

export const LayersIcon = createIcon({
  Root: Svg,
  viewBox: '0 0 24 24',
  path: (
    <>
      <Path
        d="M12 2 2 7l10 5 10-5-10-5Z"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d="m2 17 10 5 10-5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="m2 12 10 5 10-5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
});

export const GraduationCapIcon = createIcon({
  Root: Svg,
  viewBox: '0 0 24 24',
  path: (
    <>
      <Path
        d="M22 10 12 5 2 10l10 5 10-5Z"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M6 12v5c0 1 2.7 3 6 3s6-2 6-3v-5"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d="M22 10v6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
});

export const UsersRoundIcon = createIcon({
  Root: Svg,
  viewBox: '0 0 24 24',
  path: (
    <>
      <Path d="M18 21a8 8 0 0 0-16 0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <Path
        d="M10 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M22 20a7.5 7.5 0 0 0-5-6.5"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
});

export const LogOutIcon = createIcon({
  Root: Svg,
  viewBox: '0 0 24 24',
  path: (
    <>
      <Path
        d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d="m16 17 5-5-5-5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M21 12H9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
});

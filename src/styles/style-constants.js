import {DefaultTheme} from 'react-native-paper';
export const COLOR_PRIMARY = '#2E6A44';
export const COLOR_SECONDARY = '#CFE9D2';
export const COLOR_TERTIARY = '#181D18';
export const COLOR_TERTIARY_LIGHT = '#414942';
export const COLOR_WHITE = '#FFFFFF';
export const COLOR_LIGHT_GREY = '#C8C8C8';
export const COLOR_LIGHT_GREY_1 = '#F8FAFC';
export const COLOR_BACKGROUND_PRIMARY = '#EBEFE8';
export const COLOR_SELECTED_PRIMARY = '#D2E8D4';
export const COLOR_LABEL = '#00210E';

export const THEME = {
  ...DefaultTheme,
  mode: 'light',
  dark: false,
  colors: {
    ...DefaultTheme.colors,
    primary: COLOR_PRIMARY,
    secondaryContainer: COLOR_SELECTED_PRIMARY,
    onSecondaryContainer: COLOR_LABEL,
  },
};

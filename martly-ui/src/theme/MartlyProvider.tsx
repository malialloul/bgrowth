import { DirectionProvider, MantineProvider, type MantineColorScheme } from '@mantine/core';
import { DatesProvider } from '@mantine/dates';
import { ModalsProvider } from '@mantine/modals';
import { Notifications } from '@mantine/notifications';
import 'dayjs/locale/ar';
import { useEffect, type ReactNode } from 'react';
import { theme, cssVariablesResolver } from './theme';
import { LangContext, type Lang } from '@/lib/i18n';

import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/500.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import '@fontsource/ibm-plex-sans-arabic/700.css';
import '@fontsource/lalezar/400.css';
import '@mantine/core/styles.css';
import '@mantine/dates/styles.css';
import '@mantine/notifications/styles.css';
import './tokens.css';
import './global.css';

export interface MartlyProviderProps {
  children: ReactNode;
  /** 'en' (left to right) or 'ar' (right to left) */
  lang?: Lang;
  colorScheme?: MantineColorScheme;
  /** Set when the scheme is controlled from outside, e.g. by Storybook's toolbar */
  forceColorScheme?: 'light' | 'dark';
}

/** Everything a Martly screen needs: theme, direction, dates, modals and toasts. */
export function MartlyProvider({ children, lang = 'en', colorScheme = 'light', forceColorScheme }: MartlyProviderProps) {
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
  }, [dir, lang]);
  return (
    <LangContext.Provider value={lang}>
      <DirectionProvider key={dir} initialDirection={dir} detectDirection={false}>
        <MantineProvider theme={theme} cssVariablesResolver={cssVariablesResolver} defaultColorScheme={colorScheme} forceColorScheme={forceColorScheme}>
          <DatesProvider settings={{ locale: lang, firstDayOfWeek: 1 }}>
            <ModalsProvider>
              <Notifications position="top-center" zIndex={400} limit={3} />
              {children}
            </ModalsProvider>
          </DatesProvider>
        </MantineProvider>
      </DirectionProvider>
    </LangContext.Provider>
  );
}

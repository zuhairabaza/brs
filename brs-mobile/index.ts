import { I18nManager } from 'react-native';
import { registerRootComponent, reloadAppAsync } from 'expo';

import App from './App';

// The whole app is Arabic. Force RTL layout; the change only takes effect
// after a restart, so reload once on the very first launch.
I18nManager.allowRTL(true);
if (!I18nManager.isRTL) {
  I18nManager.forceRTL(true);
  reloadAppAsync().catch(() => {
    /* if reload is unavailable the layout flips on the next manual launch */
  });
}

registerRootComponent(App);

import React, { useCallback, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Sharing from 'expo-sharing';
import { WebView } from 'react-native-webview';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Button } from '../components/Button';
import { ErrorBanner } from '../components/Common';
import { reportsApi } from '../api/reports';
import { colors, fonts, space } from '../theme';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'ReportView'>;

/**
 * The server's preview page has no <meta name="viewport">, so on a phone it
 * would render as a tiny desktop page. Once it has loaded, measure the real
 * content width and set a viewport of exactly that width: the whole report
 * fits the screen, and the user can pinch-zoom to read details.
 */
const FIT_TO_WIDTH_JS = `
(function () {
  var w = Math.max(document.documentElement.scrollWidth, document.body ? document.body.scrollWidth : 0, 360);
  var m = document.querySelector('meta[name=viewport]');
  if (!m) { m = document.createElement('meta'); m.name = 'viewport'; document.head.appendChild(m); }
  m.content = 'width=' + w + ', minimum-scale=0.1, maximum-scale=6, user-scalable=yes';
})();
true;
`;

export default function ReportViewScreen({ route }: Props) {
  const { kind, params, title } = route.params;

  const [webLoading, setWebLoading] = useState(true);
  const [webError, setWebError] = useState<string | null>(null);
  const [exporting, setExporting] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  const previewUrl = reportsApi.previewUrl(kind, params);
  const headers = reportsApi.authHeader();

  const onExportPdf = useCallback(async () => {
    setExporting(true);
    setExportError(null);
    try {
      const filename = `${kind === 'progress' ? 'weekly_report' : 'attendance_report'}_w${params.week}.pdf`;
      const file = await reportsApi.downloadPdf(kind, params, filename);

      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(file.uri, { mimeType: 'application/pdf', dialogTitle: title, UTI: 'com.adobe.pdf' });
      } else {
        setExportError('مشاركة الملفات غير متاحة على هذا الجهاز');
      }
    } catch (e) {
      setExportError(e instanceof Error ? e.message : 'تعذر تصدير التقرير كملف PDF');
    } finally {
      setExporting(false);
    }
  }, [kind, params, title]);

  return (
    <View style={styles.flex}>
      <View style={styles.webWrap}>
        <WebView
          source={{ uri: previewUrl, headers }}
          originWhitelist={['*']}
          onLoadStart={() => {
            setWebLoading(true);
            setWebError(null);
          }}
          onLoadEnd={() => setWebLoading(false)}
          injectedJavaScript={FIT_TO_WIDTH_JS}
          scalesPageToFit
          setBuiltInZoomControls
          setDisplayZoomControls={false}
          bounces={false}
          onHttpError={(e) => {
            setWebLoading(false);
            const status = e.nativeEvent.statusCode;
            setWebError(
              status === 401 || status === 403 ? 'ليس لديك صلاحية لعرض هذا التقرير' : 'تعذر توليد معاينة التقرير، تحقق من الفلاتر المحددة'
            );
          }}
          onError={() => {
            setWebLoading(false);
            setWebError('تعذر الاتصال بالخادم لعرض التقرير');
          }}
          style={styles.webview}
          setSupportMultipleWindows={false}
        />
        {webLoading ? (
          <View style={styles.overlay}>
            <ActivityIndicator size="large" color={colors.primary} />
            <Text style={styles.overlayText}>جاري توليد التقرير...</Text>
          </View>
        ) : null}
        {webError ? (
          <View style={styles.overlay}>
            <Ionicons name="cloud-offline-outline" size={40} color={colors.muted} />
            <Text style={styles.overlayText}>{webError}</Text>
          </View>
        ) : null}
      </View>

      <View style={styles.footer}>
        {exportError ? (
          <View style={{ marginBottom: space.sm }}>
            <ErrorBanner message={exportError} />
          </View>
        ) : null}
        <Button label="تصدير ومشاركة PDF" icon="download-outline" onPress={onExportPdf} loading={exporting} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.bg },
  webWrap: { flex: 1, backgroundColor: colors.white },
  webview: { flex: 1, backgroundColor: colors.white },
  overlay: { position: 'absolute', top: 0, start: 0, end: 0, bottom: 0, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center', padding: space.xl },
  overlayText: { fontFamily: fonts.regular, fontSize: 13, color: colors.muted, marginTop: space.sm, textAlign: 'center' },
  footer: { padding: space.lg, backgroundColor: colors.white, borderTopWidth: 1, borderTopColor: colors.border },
});

import { Alert, Platform } from 'react-native';

/**
 * Dialog de confirmare pentru acțiuni distructive.
 * Pe web `Alert.alert` nu afișează butoane, deci cade pe `window.confirm`.
 */
export function confirma(titlu: string, mesaj: string, laDa: () => void) {
  if (Platform.OS === 'web') {
    if (window.confirm(`${titlu}\n\n${mesaj}`)) laDa();
    return;
  }
  Alert.alert(titlu, mesaj, [
    { text: 'Renunță', style: 'cancel' },
    { text: 'Da', style: 'destructive', onPress: laDa },
  ]);
}

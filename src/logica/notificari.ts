import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import { citeste } from '@/date/depozit';
import { ZILE_LUNG } from '@/date/taxonomie';
import { Plan, Preferinte, Unitati } from '@/date/tipuri';

import { formatGreutate } from './unitati';

/** Notificările nu funcționează în browser; totul degradează în no-op. */
const DISPONIBIL = Platform.OS !== 'web';

let configurat = false;

function configureaza() {
  if (configurat || !DISPONIBIL) return;
  configurat = true;
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldPlaySound: true,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });
}

export async function cerePermisiune(): Promise<boolean> {
  if (!DISPONIBIL) return false;
  configureaza();
  const { status } = await Notifications.getPermissionsAsync();
  if (status === 'granted') return true;
  const cerut = await Notifications.requestPermissionsAsync();
  return cerut.status === 'granted';
}

async function trimite(
  categorie: keyof Preferinte['notificari'],
  titlu: string,
  corp: string,
  declansator: Notifications.NotificationTriggerInput = null,
): Promise<string | null> {
  if (!DISPONIBIL) return null;
  const { preferinte } = await citeste();
  if (!preferinte.notificari[categorie]) return null;
  if (!(await cerePermisiune())) return null;

  try {
    return await Notifications.scheduleNotificationAsync({
      content: { title: titlu, body: corp },
      trigger: declansator,
    });
  } catch (e) {
    console.warn('Notificarea nu a putut fi programată', e);
    return null;
  }
}

/** Reamintiri săptămânale pe zilele de antrenament din planul activ. */
export async function programeazaReamintiri(plan: Plan | null) {
  if (!DISPONIBIL) return;
  configureaza();

  const { preferinte } = await citeste();

  // ștergem doar reamintirile recurente, nu și cronometrele active
  const programate = await Notifications.getAllScheduledNotificationsAsync();
  for (const n of programate) {
    if (n.content.data?.tip === 'reamintire') {
      await Notifications.cancelScheduledNotificationAsync(n.identifier);
    }
  }

  if (!preferinte.notificari.reamintireAntrenament || !plan) return;
  if (!(await cerePermisiune())) return;

  const [ora, minut] = preferinte.oraReamintire.split(':').map(Number);
  if (!Number.isFinite(ora) || !Number.isFinite(minut)) return;

  for (const zi of plan.zile) {
    if (zi.odihna || zi.exercitii.length === 0) continue;
    // expo-notifications: 1 = duminică ... 7 = sâmbătă
    const weekday = (zi.ziSaptamanii % 7) + 1;
    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: `Azi: ${zi.nume}`,
          body: `${zi.exercitii.length} exerciții te așteaptă. ${ZILE_LUNG[zi.ziSaptamanii - 1]} e zi de antrenament.`,
          data: { tip: 'reamintire' },
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
          weekday,
          hour: ora,
          minute: minut,
        },
      });
    } catch (e) {
      console.warn('Reamintire neprogramată', e);
    }
  }

  if (preferinte.notificari.recuperare) {
    const zileOdihna = plan.zile.filter((z) => z.odihna);
    for (const zi of zileOdihna) {
      const weekday = (zi.ziSaptamanii % 7) + 1;
      try {
        await Notifications.scheduleNotificationAsync({
          content: {
            title: 'Zi de recuperare',
            body: 'Odihna face parte din antrenament. Somn, hidratare și mișcare ușoară.',
            data: { tip: 'reamintire' },
          },
          trigger: {
            type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
            weekday,
            hour: ora,
            minute: minut,
          },
        });
      } catch {
        // ignorăm — reamintirea de recuperare e opțională
      }
    }
  }
}

/** Alertă la finalul pauzei, ca să funcționeze și cu aplicația în fundal. */
export async function programeazaFinalPauza(secunde: number): Promise<string | null> {
  if (secunde < 5) return null;
  return trimite('finalCronometru', 'Pauza s-a terminat', 'Următorul set te așteaptă.', {
    type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
    seconds: secunde,
    repeats: false,
  });
}

export async function anuleaza(id: string | null) {
  if (!id || !DISPONIBIL) return;
  try {
    await Notifications.cancelScheduledNotificationAsync(id);
  } catch {
    // notificarea a fost deja consumată
  }
}

export async function notificaRecord(
  nume: string,
  greutate: number,
  repetari: number,
  unitati: Unitati,
) {
  await trimite(
    'recordPersonal',
    'Record personal nou',
    `${nume}: ${formatGreutate(greutate, unitati)} × ${repetari}. Progresul se vede în Progres → Recorduri.`,
  );
}

export async function notificaActualizarePlan(numePlan: string) {
  await trimite('actualizarePlan', 'Plan actualizat', `„${numePlan}" e acum planul tău activ.`);
}

export async function anuleazaTot() {
  if (!DISPONIBIL) return;
  try {
    await Notifications.cancelAllScheduledNotificationsAsync();
  } catch {
    // nimic de anulat
  }
}

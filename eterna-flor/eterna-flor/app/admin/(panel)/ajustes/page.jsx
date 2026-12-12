import SettingsManager from '@/components/admin/SettingsManager';
import { getSetting } from '@/lib/db';
import { getSession } from '@/lib/auth';

export default async function AjustesAdmin() {
  const s = await getSession();
  return (
    <div className="space-y-5">
      <h1 className="text-3xl">Ajustes de la tienda</h1>
      <SettingsManager
        business={getSetting('business')}
        shipping={getSetting('shipping')}
        payments={getSetting('payments')}
        customizer={getSetting('customizer')}
        about={getSetting('about')}
        email={s.email}
      />
    </div>
  );
}

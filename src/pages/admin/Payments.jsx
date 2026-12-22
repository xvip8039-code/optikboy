// To‘lovlar bo‘limi: to‘lovlar tarixi, holat (To‘langan / Kutilmoqda) va qo‘shish
import CrudPage from '../../components/admin/CrudPage';
import { useApp } from '../../hooks/useApp';
import { useCollection } from '../../hooks/useAdminData';

export default function Payments() {
  const { t, money } = useApp();
  const [items, setItems] = useCollection('payments');
  const [students] = useCollection('students');

  return (
    <CrudPage
      titleKey="payments"
      items={items}
      setItems={setItems}
      fields={[
        { name: 'studentId', label: 'student', options: students.map((s) => [s.id, s.title]) },
        { name: 'amount', label: 'amount', type: 'number' },
        { name: 'date', label: 'date', type: 'date' },
        { name: 'status', label: 'status', options: [['paid', t('paid')], ['pending', t('pending')]] },
      ]}
      columns={[
        { label: 'student', render: (r) => students.find((s) => s.id === r.studentId)?.title ?? '—' },
        { label: 'amount', render: (r) => money(r.amount) },
        { label: 'date', render: (r) => r.date },
        {
          label: 'status',
          render: (r) => (
            <span className={`rounded-full px-3 py-1 text-xs font-bold ${r.status === 'paid' ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300' : 'bg-amber-500/15 text-amber-600 dark:text-amber-300'}`}>
              {t(r.status)}
            </span>
          ),
        },
      ]}
    />
  );
}

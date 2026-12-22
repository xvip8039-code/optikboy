import { useState } from 'react';
import CrudPage from '../../components/admin/CrudPage';
import { useApp } from '../../hooks/useApp';
import { useCollection } from '../../hooks/useAdminData';

export default function Students() {
  const { t } = useApp();
  const [items, setItems] = useCollection('students');
  const [groups] = useCollection('groups');
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState('');
  return <CrudPage titleKey="students" items={items} setItems={setItems}
    filter={(s) => (!group || s.groupId === group) && `${s.title} ${s.phone}`.toLowerCase().includes(query.toLowerCase())}
    toolbar={(
      <div className="mb-4 grid gap-3 sm:grid-cols-2">
        <input type="search" className="input" placeholder={t('search')} aria-label={t('search')} value={query} onChange={(e) => setQuery(e.target.value)} />
        <select className="input" aria-label={t('group')} value={group} onChange={(e) => setGroup(e.target.value)}><option value="">{t('all')}</option>{groups.map((g) => <option key={g.id} value={g.id}>{g.title}</option>)}</select>
      </div>
    )}
    fields={[{ name: 'title', label: 'name' }, { name: 'phone', label: 'phone', type: 'tel' }, { name: 'groupId', label: 'group', options: groups.map((g) => [g.id, g.title]) }]}
    columns={[{ label: 'name', render: (r) => r.title }, { label: 'phone', render: (r) => r.phone }, { label: 'group', render: (r) => groups.find((g) => g.id === r.groupId)?.title ?? '—' }]} />;
}

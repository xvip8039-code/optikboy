import CrudPage from '../../components/admin/CrudPage';
import { useApp } from '../../hooks/useApp';
import { useCollection } from '../../hooks/useAdminData';

export default function Courses() {
  const { money } = useApp();
  const [items, setItems] = useCollection('courses');
  return <CrudPage titleKey="courses" items={items} setItems={setItems}
    fields={[{ name: 'title', label: 'title' }, { name: 'duration', label: 'duration' }, { name: 'price', label: 'price', type: 'number' }]}
    columns={[{ label: 'title', render: (r) => r.title }, { label: 'duration', render: (r) => r.duration }, { label: 'price', render: (r) => money(r.price) }]} />;
}

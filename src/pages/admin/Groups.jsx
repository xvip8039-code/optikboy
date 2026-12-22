import CrudPage from '../../components/admin/CrudPage';
import { useCollection } from '../../hooks/useAdminData';

export default function Groups() {
  const [items, setItems] = useCollection('groups');
  const [courses] = useCollection('courses');
  const [students] = useCollection('students');
  return <CrudPage titleKey="groups" items={items} setItems={setItems}
    fields={[{ name: 'title', label: 'title' }, { name: 'schedule', label: 'schedule' }, { name: 'courseId', label: 'course', options: courses.map((c) => [c.id, c.title]) }]}
    columns={[
      { label: 'title', render: (r) => r.title }, { label: 'schedule', render: (r) => r.schedule },
      { label: 'course', render: (r) => courses.find((c) => c.id === r.courseId)?.title ?? '—' },
      { label: 'count', render: (r) => students.filter((s) => s.groupId === r.id).length },
    ]} />;
}

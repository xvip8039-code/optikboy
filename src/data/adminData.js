// Admin panel uchun boshlang‘ich namunaviy ma’lumotlar
export const seed = {
  courses: [
    { id: 'c1', title: 'Optika asoslari', duration: '2 oy', price: '600000' },
    { id: 'c2', title: 'Linza o‘rnatish', duration: '3 oy', price: '900000' },
  ],
  groups: [{ id: 'g1', title: 'OP-1', courseId: 'c1', schedule: 'Du-Chor-Ju 10:00' }],
  students: [
    { id: 's1', title: 'Ali Valiyev', phone: '+998 90 111 22 33', groupId: 'g1' },
    { id: 's2', title: 'Nodira Karimova', phone: '+998 91 222 33 44', groupId: 'g1' },
  ],
  payments: [
    { id: 'p1', studentId: 's1', amount: '600000', date: '2026-12-01', status: 'paid' },
    { id: 'p2', studentId: 's2', amount: '600000', date: '2026-12-15', status: 'pending' },
  ],
};

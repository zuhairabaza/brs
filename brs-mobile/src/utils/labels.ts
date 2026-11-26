import type { Role } from '../api/types';

export const ROLE_LABELS: Record<Role, string> = {
  admin: 'مسؤول النظام',
  coordinator: 'منسّق قسم',
  dean: 'عميد الكلية',
  supervisor: 'مشرف',
  viewer: 'مشاهد',
};

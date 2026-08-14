import { Employment } from '@/components/employment/employment';

export interface Regional {
  id: string | null;
  createdDate?: string | Date;
  name: string | null;
  picHcEmploymentId: string | null;
  picKawilEmploymentId: string | null;
  picHcEmployment?: Employment;
  picKawilEmployment?: Employment;
}

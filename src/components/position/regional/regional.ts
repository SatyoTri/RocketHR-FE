import { Employment } from '@/components/employment/employment';

export interface Regional {
  id: string;
  createdDate?: string | Date;
  name: string;
  picHcEmploymentId?: string;
  picKawilEmploymentId?: string;
  picHcEmployment?: Employment;
  picKawilEmployment?: Employment;
}

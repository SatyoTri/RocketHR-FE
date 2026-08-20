import { Employment } from '@/components/employment/employment';

export interface Regional {
  id: string | null;
  createdDate?: string;
  createdBy?: string;
  modifiedBy?: string;
  modifiedDate?: string;
  name: string | null;
  picHcEmploymentId: string | null;
  picKawilEmploymentId: string | null;
  picHcEmployment?: Employment;
  picKawilEmployment?: Employment;
}

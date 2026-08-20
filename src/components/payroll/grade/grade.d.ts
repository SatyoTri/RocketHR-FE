import { Sla } from '@/components/position/sla/sla';

export interface Grade {
  id: string | null;
  createdDate?: string;
  createdBy?: string;
  modifiedBy?: string;
  modifiedDate?: string;
  name: string | null;
  displayOrder?: number;
  description?: string | null;
  positionLevelId?: string | null;
  corporateTitle?: string | null;
  organizationType?: string | null;
  startDate?: string | Date;
  endDate?: string | Date;
  minimumPay?: number;
  q1?: number;
  midPay?: number;
  q3?: number;
  maximumPay?: number;

  positionLevel?: Sla;
}

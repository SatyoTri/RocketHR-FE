import { Employee } from '../employee/Employee';

export interface Employment {
  id: string;
  createdDate?: string | Date;
  name: string;
  employee?: Employee;
}

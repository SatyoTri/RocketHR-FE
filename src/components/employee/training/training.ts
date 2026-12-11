export interface TrainingDto {
  id?: string | null;
  employeeId: string | null;
  employeeName?: string | null;
  employmentId?: string | null;
  employmentName?: string | null;
  username?: string | null;

  trainingCourse: string | null;
  trainingInstitution: string | null;
  startDate: string | null;
  endDate: string | null;

  createdBy?: string | null;
  createdDate?: string | null;
  modifiedBy?: string | null;
  modifiedDate?: string | null;
}

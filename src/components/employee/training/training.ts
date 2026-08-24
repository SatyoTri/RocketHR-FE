export interface TrainingDto {
  id?: string | null;
  employeeId: string | null;
  employeeName?: string | null;
  username?: string | null;

  trainingCourse: string | null;
  trainingInstitution: string | null;
  startDate: string | null;
  endDate: string | null;

  createdDate?: string | null;
  modifiedDate?: string | null;
}

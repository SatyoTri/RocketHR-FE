export interface TrainingDto {
  id?: string;
  employeeId: string;
  employeeName?: string;
  username?: string;

  trainingCourse: string;
  trainingInstitution: string;
  startDate: string;
  endDate: string;

  createdDate?: string;
  modifiedDate?: string;
}

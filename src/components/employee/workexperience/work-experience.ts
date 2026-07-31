export interface WorkExperienceDto {
  id: string;
  workExperienceCode?: string;
  employeeId: string;
  employeeName?: string;
  username?: string;
  jobTittle: string;
  jobDescription: string;
  achievement: string;
  startYear: string;
  endYear: string;
  resignationReason: string;
  companyName: string;
  companyAddress: string;
  companyPhone: string;
  createdDate?: string;
  modifiedDate?: string;
}

export interface WorkExperienceDto {
  id: string | null;
  workExperienceCode?: string | null;
  employeeId: string | null;
  employeeName?: string | null;
  username?: string | null;
  jobTittle: string | null;
  jobDescription: string | null;
  achievement: string | null;
  startYear: string | null;
  endYear: string | null;
  resignationReason: string | null;
  companyName: string | null;
  companyAddress: string | null;
  companyPhone: string | null;
  createdDate?: string | null;
  modifiedDate?: string | null;
}

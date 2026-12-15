export interface ApplicantNotGenerated {
  id: string;
  applicantNo: string | null;
  fullName: string | null;
  npwp: string | null;
  isGenerate?: boolean | null;
}

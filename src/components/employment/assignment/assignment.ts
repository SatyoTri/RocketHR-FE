import { Company } from '@/components/position/company/company';
import { Grade, Position } from '@/components/position/position';
import { WorkLocation } from '@/components/position/work-location/work-location';
import { Employment } from '../employment';
import { AttendanceGroup } from '@/components/position/attendance-group/attendance-group';
import { PayrollPeriod } from '@/components/payroll/payroll-period/payroll-period';

export interface Assignment {
  id?: string | null;

  companyId?: string | null;
  positionId?: string | null;
  gradeId?: string | null;

  startDate?: string | null;
  endDate?: string | null;

  locationId?: string | null;
  homeBaseId?: string | null;
  companyOfficeId?: string | null;

  type?: AssignmentType;
  status?: AssignmentStatus;
  employeeStatus?: AssignmentEmployeeStatus;
  name?: string | null;

  employmentId?: string | null;
  employmentDirectToId?: string | null;
  employmentIndirectToId?: string | null;

  primaryFlag?: boolean;

  attendanceGroupId?: string | null;

  programType?: AssignmentProgramType;

  endPeriod?: string | null;

  payrollNameExtId?: string | null;
  payrollPeriodId?: string | null;

  letterNumber?: string | null;
  batchProgram?: BatchProgram;

  actionType?: AssignmentActionType;
  remark?: string | null;

  soNonSelling?: boolean;
  soAccountMaintenance?: boolean;
  isPrimary?: boolean;
  isMutation?: boolean;
  mutationType?: MutationType;

  directEmployeeName?: string | null;

  company?: Company;
  position?: Position;
  grade?: Grade;

  location?: WorkLocation;
  homeBase?: WorkLocation;
  companyOffice?: WorkLocation;

  employment?: Employment;
  employmentName?: string;
  employmentDirectTo?: Employment;
  employmentIndirectTo?: Employment;

  attendanceGroup?: AttendanceGroup;
  payrollPeriod?: PayrollPeriod;
  createdDate?: string | null;
  createdBy?: string | null;
  modifiedDate?: string | null;
  modifiedBy?: string | null;

  fullname?: string | null;
  lengthOfAssignment?: string | null;
  recruitmentPlace?: string | null;
}

export enum MutationType {
  COMPANY_INIT = 'Company Initiative',
  EMPLOYEE_INIT = 'Employee Initiative',
}

export enum AssignmentStatus {
  PERMANENT = 'Normal',
  ACTING = 'Acting',
  PLT = 'Plt',
  ASSIGNMENT = 'Assignment',
}

export enum AssignmentType {
  LONG_TERM = 'Long Term',
  SHOR_TERM = 'Short Term',
}

export enum AssignmentProgramType {
  SDP = 'SDP (Supervisor Development Program)',
  MT = 'MT (Management Training)',
  MDP = 'MDP (Management Development Program)',
  MMDP = 'MMDP (Middle Management Development Program)',
  GMDP = 'GMDP (General Management Development Program)',
}

export enum AssignmentActionType {
  PERMANENT_EMPLOYEE = 'Permanent Employee',
  EXTEND_CONTRACT_EMPLOYEE = 'Extend Contract Employee',
  TERMINATE_EMPLOYEE = 'Terminate Employee',
  DEMOTION_EMPLOYEE = 'Demotion Employee',
  PROMOTION_EMPLOYEE = 'Promotion Employee',
  MUTATION_EMPLOYEE = 'Mutation Employee',
  ADDITIONAL_POSITION_EMPLOYEE = 'Additional Position Employee',
  RELEASE_ADDITIONAL_POSITION_EMPLOYEE = 'Release Additional Position Employee',
  ADJUST_EMPLOYEE_GRADE = 'Adjust Employee Grade',
  CHANGE_DIRECT_SUPERVISOR = 'Change Direct Supervisor',
  EXTEND_CONTRACT_OUTSOURCE = 'Extend Contract Outsource',
}

export enum ActionRequest {
  PERMANENT_EMPLOYEE = 'Permanent',
  EXTEND_CONTRACT_EMPLOYEE = 'Extend Contract',
  TERMINATE_EMPLOYEE = 'Terminate',
  DEMOTION_EMPLOYEE = 'Demotion Employee',
  PROMOTION_EMPLOYEE = 'Promotion',
  MUTATION_EMPLOYEE = 'Mutation',
  ADDITIONAL_POSITION_EMPLOYEE = 'Additional Position',
  RELEASE_ADDITIONAL_POSITION_EMPLOYEE = 'Release Position',
  ADJUST_EMPLOYEE_GRADE = 'Adjust Employee Grade',
  CHANGE_DIRECT_SUPERVISOR = 'Change Direct Supervisor',
}

export enum AssignmentEmployeeStatus {
  PERMANENT = 'Permanent',
  CONTRACT_1 = 'Contract 1',
  CONTRACT_2 = 'Contract 2',
  PROBATION = 'Probation',
  TRAINEE = 'Trainee',
  OUT_SOURCE_HEAD_COUNT = 'Out Source Head Count',
  OUT_SOURCE_NON_HEAD_COUNT = 'Out Source Non Head Count',
  CONTRACT = 'Contract',
  PENSION_CONTRACT = 'Pension Contract',
  COMMISSIONER = 'Commissioner',
  ASSIGNMENT_BMRI = 'Assignment BMRI',
  CONTRACT_3 = 'Contract 3',
  CONTRACT_4 = 'Contract 4',
  CONTRACT_5 = 'Contract 5',
  CONTRACT_6 = 'Contract 6',
  CONTRACT_7 = 'Contract 7',
  CONTRACT_8 = 'Contract 8',
  CONTRACT_9 = 'Contract 9',
  CONTRACT_10 = 'Contract 10',
}

export enum BatchProgram {
  BATCH_1 = '1',
  BATCH_2 = '2',
  BATCH_3 = '3',
  BATCH_4 = '4',
  BATCH_5 = '5',
  BATCH_6 = '6',
  BATCH_7 = '7',
  BATCH_8 = '8',
  BATCH_9 = '9',
  BATCH_10 = '10',
  BATCH_11 = '11',
  BATCH_12 = '12',
  BATCH_13 = '13',
  BATCH_14 = '14',
  BATCH_15 = '15',
  BATCH_16 = '16',
  BATCH_17 = '17',
  BATCH_18 = '18',
  BATCH_19 = '19',
  BATCH_20 = '20',
  BATCH_21 = '21',
  BATCH_22 = '22',
  BATCH_23 = '23',
  BATCH_24 = '24',
  BATCH_25 = '25',
  BATCH_26 = '26',
  BATCH_27 = '27',
  BATCH_28 = '28',
  BATCH_29 = '29',
  BATCH_30 = '30',
  BATCH_31 = '31',
  BATCH_32 = '32',
  BATCH_33 = '33',
  BATCH_34 = '34',
  BATCH_35 = '35',
  BATCH_36 = '36',
  BATCH_37 = '37',
  BATCH_38 = '38',
  BATCH_39 = '39',
  BATCH_40 = '40',
  BATCH_41 = '41',
  BATCH_42 = '42',
  BATCH_43 = '43',
  BATCH_44 = '44',
  BATCH_45 = '45',
  BATCH_46 = '46',
  BATCH_47 = '47',
  BATCH_48 = '48',
  BATCH_49 = '49',
  BATCH_50 = '50',
  BATCH_51 = '51',
  BATCH_52 = '52',
  BATCH_53 = '53',
  BATCH_54 = '54',
  BATCH_55 = '55',
  BATCH_56 = '56',
  BATCH_57 = '57',
  BATCH_58 = '58',
  BATCH_59 = '59',
  BATCH_60 = '60',
  BATCH_61 = '61',
  BATCH_62 = '62',
  BATCH_63 = '63',
  BATCH_64 = '64',
  BATCH_65 = '65',
  BATCH_66 = '66',
  BATCH_67 = '67',
  BATCH_68 = '68',
  BATCH_69 = '69',
  BATCH_70 = '70',
  BATCH_71 = '71',
  BATCH_72 = '72',
  BATCH_73 = '73',
  BATCH_74 = '74',
  BATCH_75 = '75',
  BATCH_76 = '76',
  BATCH_77 = '77',
  BATCH_78 = '78',
  BATCH_79 = '79',
  BATCH_80 = '80',
  BATCH_81 = '81',
  BATCH_82 = '82',
  BATCH_83 = '83',
  BATCH_84 = '84',
  BATCH_85 = '85',
  BATCH_86 = '86',
  BATCH_87 = '87',
  BATCH_88 = '88',
  BATCH_89 = '89',
  BATCH_90 = '90',
  BATCH_91 = '91',
  BATCH_92 = '92',
  BATCH_93 = '93',
  BATCH_94 = '94',
  BATCH_95 = '95',
  BATCH_96 = '96',
  BATCH_97 = '97',
  BATCH_98 = '98',
  BATCH_99 = '99',
  BATCH_100 = '100',
}

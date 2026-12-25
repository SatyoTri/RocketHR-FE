export interface SignInRequestDto {
  username: string;
  email?: string;
  password: string;
}

export interface SignInResponseDto {
  token: string;
  refreshToken: string;
  expiredAt: Date;
}

export interface SignUpRequestDto {
  username: string;
  password: string;
  phoneNumber: string;
}

export interface AuthCompanySummary {
  id: string;
  code: string;
  name: string;
  logoUrl?: string | null;
  status: string;
  maxEmployees: number;
  planCode?: string | null;
  planName?: string | null;
  enabledModules?: string[];
}

export interface AuthMeUser {
  id: string;
  username: string;
  email?: string | null;
  employeeId?: string | null;
  photoProfile?: string | null;
  superAdmin: boolean;
  roles: string[];
  permissions: string[];
  company?: AuthCompanySummary | null;
}

export interface CustomAuthTokenResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
  user?: AuthMeUser | null;
}

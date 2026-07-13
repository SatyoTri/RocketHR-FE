export interface SignInRequestDto {
  username: string;
  password: string;
}

export interface SignInResponseDto {
  token: string;
  expiredAt: Date;
}

export interface SignUpRequestDto {
  username: string;
  password: string;
  phoneNumber: string;
}

export interface KeycloakTokenResponse {
  access_token: string;
  expires_in?: number;
  refresh_token?: string;
  token_type?: string;
  scope?: string;
}

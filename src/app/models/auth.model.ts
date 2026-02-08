export class AuthModelRespoce {
  accessToken!: string;
  refreshToken!: string;
  id!: number;
  username!: string;
  email!: string;
  firstName!: string;
  lastName!: string;
  gender!: string;
  image!: string;
}
export class AuthModelRequest {
  username!: string;
  password!: string;
}
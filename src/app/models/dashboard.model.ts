export class dashboardModel {
    id!: number;
    firstName!: string;
    email!: string;
    username!: string;
    phone!: string;
    birthDate!: string;
    university!: string;
}

export interface DashboardResponse {
    users: dashboardModel[]; // Define the users array to match the API response
}

export type DashboardModelKey = keyof dashboardModel;
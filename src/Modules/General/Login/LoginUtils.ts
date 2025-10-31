export interface ILogin {
    username:string;
    password:string;
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string,
    ConcurrentConfirm: boolean
    DeleteMessage: string,
    DeleteMessageTitle: string,
}

export type UserInfoEntity = {
    Account: string
    AccountID: number
    FirstName: string
    LastName: string
    Roles: string
    SSOUserID: number
    TenantID: number
    TenantName: string
    UserID: number
    UserTypeID: number
    Warehouses?: string
    Zones?:string
    Departments:string
    Email:string
    Password:string
    UserGUID:string
    AppSSoAccountID:string //added
    IsApprovalUser:string
}

export type PasswordChangeEntityObject = {
    mobile: string,
    userGUID: string,
    password:string,
    newPassword: string,
}
export interface IKeyValueData {
    key: number,
    value: string
}

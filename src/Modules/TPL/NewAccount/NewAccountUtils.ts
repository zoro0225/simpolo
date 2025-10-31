
interface IKeyValueData {
    key: number,
    value: string
}
export interface INewAccount {
    Account: string,
    AccountCode: string,
    AccountID: number,
    UserTypeID: number,
    TenantID: number,
    UserID: number,

    ZohoAccountId: string,
    LogoPath: string,
    iconePath: string,
    IconPath: string,
    CompanyLegalName: string,
    FileName: string,
    filename: string,
    filename1: string
    SSOAccountId: string,
    SubscriptionID?: string,
    AccountSince: string;
    UniqueID: string;
    CreatedBy: number,
    IsActive: string,
    spin_loading: boolean,
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string
    file: any,
    base64URL: string
    baseURL: string
    StatebaseURL: string
    bitecode: string,
    bitecode1: string,
    filepath: string,
    filepath1: string
    fileone: any
    Filename1: string
    DeleteConfirmationShow: boolean,
    WarehouseID: number,
    DeleteMessage: string,
    DeleteMessageTitle: string,
    FileType: string
    Image:string

}

export interface IUserDetails {
    //AccountDetailsById:any;
    show: boolean;
    searchText: string,
    UserDropdownData: IKeyValueData[],
    UserTypeDropdownData: IKeyValueData[],
    AccountDropdownData: IKeyValueData[],
    TenantDropdownData: IKeyValueData[],
    userRolesDropdown: IKeyValueData[];
    AccountID: number;
    Account: string;
    AccountCode: string;
    ZohoAccountId: string;
    CompanyLegalName: string;
    LogoPath: string;
    SSOAccountId: string;
    CreatedBy: number;
    SubscriptionID: string;
    IsActive: number;
    AlternateEmail1: string,
    AlternateEmail2: string,
    Email: string,
    EmployeeCode: string,
    FirstName: string,
    FullName: string,
    LastName: string,
    MiddleName: string,
    Mobile: string,
    Password: string,
    SSOUserID: number,
    Sex: string,
    TenantCode: string,
    TenantID: number,
    TenantName: string,
    UserGUID: string,
    UserID: number,
    UserRoleIDs: string,
    WHdropdown: any;
    UserWHA: any;
    UserRolesDefault: any;
    UserRoles: string,
    UserType: string,
    UserTypeID: number,
    WHCode: string,
    WHName: string,
    WarehouseIDs: string,
    WorkCenterIDs: string,
    UserIDs: string,
    UserIDsA: any,
    TenantDisabled: boolean,
    Gender: number,
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string
    score: any
    passwordShown: boolean
}

// export type GetAccountDropdownData = {
//     AccountID:number
//     Account:string
// }
// export type GetUserRolesDropdownData = {
//     UserRoleID:number
//     UserRole:string
// }


export type AccountListEntityObject = {
    AccountID: number,
    TenantID: number,
    UserID: number,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,
}


export type AccountDropdownEntityObject = {
    AccountID: number,
    Prefix?: string
}


export type UserDropdownEntityObject = {
    AccountID: number,
    TenantId: number,
    UserID: number
}


export type WHByTypeEntityObject = {
    AccountID: number
}



export type GetWarehouseData = {
    AccountID: number
    AddressLine1?: string
    AddressLine2?: string
    AddressLine11: string
    CityID: number
    CountryID: number
    CountryMasterID: number
    CreatedOn: string
    Currency: string
    CurrencyID: number
    FloorSpace?: number
    GEN_MST_PreferenceOption_ID?: number
    Height?: number
    InOutID?: number
    InOutType: string
    IsActive: true
    Latitude: string
    Lenght?: number
    Location: string
    Longitude: string
    OptionLabel?: string
    PCP_Address: string
    PCP_Email: string
    PCP_Mobile: string
    PCP_Name: string
    Pincode: string
    RackingType: string
    RackingTypeID: number
    SCP_Address?: string
    SCP_Email?: string
    SCP_Mobile?: string
    SCP_Name?: string
    StateID: number
    UniqueID: string
    UpdatedOn: string
    UserID: number
    WHCode: string
    WHName: string
    WarehouseGroupCode: string
    WarehouseGroupID: number
    WarehouseID: number
    WarehouseType: string
    WarehouseTypeID: number
    Width?: number
    ZipCodeID: number
    account: string
    city: string
    country: string
    createdby: string
    flag1?: number
    flag2?: number
    isdeleted: boolean
    preference?: string
    state: string
    updatedby: string
}


export type GetUserInfoEntity = {
    Account: string
    AccountCode: string
    AccountID: number
    AlternateEmail1?: string
    AlternateEmail2?: string
    CreatedBy: number
    Email: string
    EmployeeCode: string
    FirstName: string
    FirstName1?: string
    FullName: string
    Gender: number
    IsActive: string
    LastName?: string
    MiddleName?: string
    Mobile?: string
    Password: string
    SSOUserID: number
    TenantCode?: string
    TenantID?: string
    TenantName?: string
    UniqueID: string
    UserGUID: string
    UserID: number
    UserRoleIDs: string
    UserRoles: string
    UserType: string
    UserTypeID: number
    WHCode: string
    WHName: string
    WarehouseIDs?: string
    WorkCenterIDs?: string
    WorkCenters?: string
}

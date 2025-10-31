export interface IKeyValueData {
    key: number,
    value: string
}
export interface IAccountList {
    dropdownData: IKeyValueData[],
    AccountID:number,
    Account:string,
    UserTypeID:number,
    TenantID:number,
    UserID:number,
    spin_loading:boolean,
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string
}

export type AccountDropdownEntityObject = {
    AccountID:number
}

export type GetAccountDropdownData = {
    AccountID:number
    Account:string
}

export type AccountData = {
    Account: string
    AccountCode: string
    AccountID: number
    AccountSince: string
    CompanyLegalName: string
    LogoPath: string
    SSOAccountId:number
    SubscriptionID?: string
    ZohoAccountId: string
    filename: string
    UniqueID:string
}




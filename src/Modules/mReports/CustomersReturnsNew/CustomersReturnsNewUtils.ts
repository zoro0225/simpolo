export interface ICustomerReturnsReports {
    WarehouseDropdownData :IKeyValueData[],
TenantDropdownData :IKeyValueData[],
    WarehouseID: number
    WHCode: string
    TenantID: number
    TenantCode: string
    MaterialMasterID: number
    MCode: string
    sticky_show: boolean
    sticky_type: string
    sticky_title: string
    sticky_message: string
    FromDate: string
    ToDate: string
}
export interface IKeyValueData {
    key: number,
    value: string
}
export type WarehouseEntityObject = {
    UserId: number
    prefix: string
}

export type TenantEntityObject = {
    WarehouseID: number
    prefix: string
}

export type CustomerReturnsServiceEntityObj = {
    FromDate: string
    ToDate: string
    AccountID_New: number
    TenantID_New: number
    WarehouseID: number
    IsForExcel:number
}
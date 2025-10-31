export interface ISupplierReturnsReports {
    WarehouseDropdownData :IKeyValueData[],
    TenantDropdownData :IKeyValueData[],
    WarehouseID:number
    WHCode:string
    TenantID:number
    TenantCode:string
    MaterialMasterID:number
    MCode:string
    sticky_show:boolean
    sticky_type:string
    sticky_title:string
    sticky_message:string
    FromDate:string
    ToDate:string
    PageSize: number
    PageIndex: number
    TotalCount : number
}
export interface IKeyValueData {
    key: number,
    value: string
}
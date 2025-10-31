export interface IKeyValueData {
    key: number,
    value: string
}
export interface IExpiredMaterialType {
    visible: boolean;
    WHDropdownData :IKeyValueData[],
    TenantDropdownData :IKeyValueData[],
    SKUDropdownData :IKeyValueData[],
    UserId: number;
    WHCode: string;
    WarehouseID: number;
    TenantID: number,
    TenantCode: string;
    MCode: string;
    MaterialMasterID: number;
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string,
    TotalCount:number,    
    PageSize:number,    
    PageIndex:number,    
}

export type MaterialWithTenantEntityObject = {
    WarehouseID: number;
    TenantID: number;
    prefix: string,
}

export type GetExpMaterialListEntityObject = {
    AccountID_New: number,
    TenantID_New: number,
    mmiD:number,
    Warehouseid: number,
    IsExport: number,
    NoofRecords:number,
    PageNo:number,
}
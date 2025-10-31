export interface IKeyValueData {
    key: number,
    value: string
}
export interface IBinReplacementType {
    visible: boolean;
    WHDropdownData: IKeyValueData[],
    TenantDropdownData: IKeyValueData[],
    SKUDropdownData: IKeyValueData[],
    UserId: number;
    WHCode: string;
    WarehouseID: number;
    TenantID: number,
    TenantCode: string;
    MaterialMasterID: number,
    MCode: string,

    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string,


}

export type MaterialEntityObject = {
    AccountID: number,
    TenantID: number,
    prefix: string,
}

export type GetBinReplenishmentReportEntityObject = {
    MaterialMasterId: number,
    AccountID_New: number,
    TenantID_New: number,
    WarehouseID: number,
}
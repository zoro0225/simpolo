export interface IKeyValueData {
    key: number,
    value: string
}
export interface IMaterialAgeingType {
    visible: boolean;
    WHDropdownData :IKeyValueData[],
TenantDropdownData :IKeyValueData[],
SKUDropdownData :IKeyValueData[],
ZoneDropdownData :IKeyValueData[],
    UserId: number;
    WHCode: string;
    WarehouseID: number;
    TenantID: number,
    TenantCode: string;
    MaterialMasterID: number;
    MCODE: string;
    LocationZoneID: number;
    LocationZoneCode: string;
    StatusID: number;
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string,
    PageSize:number;
    page:number;
    TotalCount:number
}
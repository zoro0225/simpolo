export interface IKeyValueData {
    key: number,
    value: string
}
export interface IMaterialTrackingType {
    visible: boolean;
    WHDropdownData :IKeyValueData[],
    TenantDropdownData :IKeyValueData[],
    SKUDropdownData :IKeyValueData[],
    GRNDropdownData:IKeyValueData[],
    PoTypeDropdownData:IKeyValueData[],
    SOTypeDropdownData:IKeyValueData[],
    UserId: number;
    WHCode: string;
    WarehouseID: number;
    TenantID: number,
    TenantCode: string;
    MaterialMasterID: number;
    MCode: string;
    grnnumber:string;
    BatchNo:string;
    SerialNo:string,
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string,
}
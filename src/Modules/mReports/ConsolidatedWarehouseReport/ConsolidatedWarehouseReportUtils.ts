export interface IKeyValueData {
    key: number,
    value: string
}
export interface ISummaryType {
    visible: boolean;
    WHDropdownData: IKeyValueData[],
    TenantDropdownData: IKeyValueData[],
    StoreRefNoDropdownData: IKeyValueData[],
    UserId: number;
    WHCode: string;
    WarehouseID: number;
    TenantID: number,
    TenantCode: string;
    InboundID: number;
    StoreRefNo: string;
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string,
    PageSize: number;
    PageIndex: number;
    TotalCount: number
    SKUDropdownData: IKeyValueData[]
    SKU: string
    SKUID: number
    WHReportData:any

}

export type StoreRefEntityObject = {
    TenantID: number;
    WarehouseID: number;
    AccountID: number;
    prefix: string,
}

export type GetConsolidatedWHReportEntityObject = {
    InboundID: number;
    TenantID: number;
    WarehouseID: number;
    Date: string,
    PageSize: number;
    PageIndex: number;
    IsForExcel: number
}
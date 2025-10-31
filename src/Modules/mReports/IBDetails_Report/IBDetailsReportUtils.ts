export interface IKeyValueData {
    key: number,
    value: string
}
export interface ISummaryType {
    visible: boolean;
    WHDropdownData:IKeyValueData[],
    TenantDropdownData:IKeyValueData[],
    StoreRefNoDropdownData:IKeyValueData[],
    IBStatusDropdownData: IKeyValueData[],
    UserId: number;
    WHCode: string;
    WarehouseID: number;
    TenantID: number,
    TenantCode: string;
    InboundID: number;
    StoreRefNo: string;
    ToDate: string;
    FromDate: string;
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
    InboundStatusID : number,
    InboundStatus: string,
}

export type StoreRefEntityObject = {
    TenantID: number;
    WarehouseID:number;
    AccountID: number;
    prefix: string,
}

export type GetIBSummaryReportEntityObject = {
    InboundID: number;
    TenantID: number;
    WarehouseID: number;
    FromDate:  string,
    ToDate: string,
    PageSize: number;
    PageIndex:number;
    IsForExcel:number
}
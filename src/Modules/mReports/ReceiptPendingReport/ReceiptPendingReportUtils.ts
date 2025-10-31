export interface IKeyValueData {
    key: number,
    value: string
}
export interface IPendingType {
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
    page: number;
    TotalCount: number;
    FromDate: string,
    ToDate: string,
}
export interface IKeyValueData {
    key: number,
    value: string
}
export interface IReleaseOBDItems {
    dropdownData: IKeyValueData[],
    DockID: number,
    DockNo: string,
    SelecteRowsValues: any,
    DeliveryQtyArray: any,
    ReleaseOBDItemsData: any,
    sticky_show: boolean,
    sticky_message: string,
    sticky_type: string,
    sticky_title: string,
    DeliveryStatusID: number,
    WarehouseID: number,
    WHCode: string,
    Suggestion: string
    BatchNo: string
    BatchNoDropdownData: any
    ReleaseOBDData: any
    AvailableQty: number
    ReleaseOutboundColumns: any
    selectedRowKeys:any
}

export type ReleaseOBDItemsEntityObject = {
    AccountID: number,
    OutboundID: number,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,
};
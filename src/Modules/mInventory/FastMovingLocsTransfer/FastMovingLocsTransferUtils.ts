export interface IKeyValueData {
    key: number,
    value: string
}
export interface IFastMovingLocsTransfer {
    TTypeDropdownData: IKeyValueData[],
    StatusDropdownData: IKeyValueData[],
    WHDropdownData: IKeyValueData[],
    SAPRefDropdownData:IKeyValueData[],
    sticky_show: boolean,
    sticky_message: string,
    sticky_type: string,
    sticky_title: string,
    TransferType: string,
    TransferTypeID: number,
    FulfillStatusID: number,
    FulfillStatus: string,
    WarehouseID: number,
    WHCode: string,
    TransferRequestID: number,
    DeleteConfirmationShow: boolean,
    DeleteMessage: string,
    DeleteMessageTitle: string,
    AccountID:number,
    SAPReferenceNumber:string
    PickListModalVisible:boolean,
    ViewPicklistModalTableData:any
}

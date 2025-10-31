export interface IKeyValueData {
    key: number,
    value: string
}
export interface IOutboundRelease {
    TenantDropdownData:IKeyValueData[],
    OBDNumberDropdownData:IKeyValueData[],
    DockDropdownData: IKeyValueData[],
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string,
    TenantID: number,
    TenantName: string,
    OutBoundID:number,
    OBDNumber:string,
    PageSize:number,
    PageIndex:number,
    visible:boolean
    ReleaseOBDItemsData:any
    DeliveryStatusID:number
    SelecteRowsValues:any
    DockID: number
    DockNo: string
    Suggestion: string
    OBDID:number,
    selKeys:any
    DeliveryQty:number
    // selectedRowKeys:any,
    // selectedRowKeys1:any,
    // ReleaseOutboundData:any
}
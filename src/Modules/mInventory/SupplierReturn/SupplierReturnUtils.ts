export interface IKeyValueData {
    key: number,
    value: string
}
export interface ITableRows {

    AvailableQty: number
    BatchNo: string
    CartonCode: string
    ExpDate: string
    GRNHeaderID: number
    HasDiscrepancy: number
    IsKitParent: number
    KitPlannerID: number
    LineNumber: number
    Location:string
    MCode: string
    MRP: string
    MaterialMasterID: number
    MaterialMaster_InvUoMID: number
    MfgDate: string
    PendingReturnQty: number
    ProjectRefNo: string
    ReturnQty: number
    SerialNo: string
    StorageLocation: string
}
export interface ISupplierReturns {
    WHDropDown:IKeyValueData[],
    TenantDropDown:IKeyValueData[],
    PONoDropDown:IKeyValueData[],
    InvoiceDropDown:IKeyValueData[],
    DockDropDown:IKeyValueData[],
    VTypeDropDown:IKeyValueData[],
    TenantID:number,
    TenantName:string,
    PONumber:string,
    POHeaderID:number,
    WarehouseID: number,
    WHCode:string,
    SupplierInvoiceID:number,
    InvoiceNumber:string,
    VehicleTypeID:number,
    VehicleType:string,
    DockID:number,
    DockNo:string,

    ///
    selectedRowKeys:any
    SelecteRowsValues:any,
    ReturnQtyArray:any,
    AvailableQty: number
    BatchNo: string
    CartonCode: string
    ExpDate: string
    GRNHeaderID: number
    HasDiscrepancy: number
    IsKitParent: number
    KitPlannerID: number
    LineNumber: number
    Location:string
    MCode: string
    MRP: string
    MaterialMasterID: number
    MaterialMaster_InvUoMID: number
    MfgDate: string
    PendingReturnQty: number
    ProjectRefNo: string
    ReturnQty: number
    SerialNo: string
    StorageLocation: string,
    VehicleNo:string,
    DriverName:string,
    MobileNo:string,
    sticky_show: boolean,
    sticky_message: string,
    sticky_type: string,
    sticky_title: string,
    TableData: any
    columns: any
}

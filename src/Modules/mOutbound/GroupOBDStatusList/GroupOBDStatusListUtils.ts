export interface IKeyValueData {
    key: number,
    value: string
}
export interface IOBDLoadPointMapping {
    WHDropdownData: IKeyValueData[],
    TenantDropdownData: IKeyValueData[],
    WarehouseID: number,
    WHCode: string,
    TenantID: number,
    TenantName: string,
    selectedRowKeys: any,
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string,
    FromDate: string
    ToDate: string
    Customerdropdown: any
    SOTypeDropdownData: any
    DeliverySiteDropdownData: any
    VehicleNumberDropdownData: any
    LoadingPointDropdownData: any
    DeliverySite: string
    Customers: any
    SOTypeID: number
    SOType: string
    DeliveryType: string
    OBDType: string
    CustomerID: any
    CustomerName: string
    OBDLoadPointMappingModifiedTable: any
    DockDropdownData: any
    DockID: number
    Dock: string
    IsPickListCreate: number
    CustomerValue: any
    VehicleNumbers: any
    VehicleNumber: any
    OBDNumber: string
    LoadingPointID: number
    LoadingPoint: string,
    TokenNumberDropdownData : IKeyValueData[],
    TokenNumber : string,
    VLPDStatus : string,
    VLPDStatusDropDown : IKeyValueData[],
    VLPDStatusID : number,
    isModalVisible : boolean,
    SelectedRow : any
}
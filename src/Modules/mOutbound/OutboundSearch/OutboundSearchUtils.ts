export interface IKeyValueData {
    key: number,
    value: string
}
export interface IOutboundSearch {
    TenantCode: string
    AWBNoslip: any,
    Addressslip: string,
    Courierslip: string,
    CustomerNameslip: string,
    MobileNoslip: string,
    Notesslip: string,
    SODateslip: string,
    SONumberslip: string,
    ZipCodeslip: string,
    show: boolean;
    WHDropdownData: IKeyValueData[],
    TenantDropdownData: IKeyValueData[],
    OutboundTypeDropdownData: IKeyValueData[],
    DeliveryStatusDropDown : IKeyValueData[],
    WarehouseID: number,
    WHCode: string,
    TenantID: number,
    TenantName: string,
    DocumentTypeID: number,
    DocumentType: string,
    FromDate: string,
    ToDate: string,
    DeliveryStatusID: number,
    CategoryID: number,
    SearchText: string,
    AWBNo: string,
    DueDate: string,
    selectedRowKeys: any,
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string,
    checkedIDsTempArray: any,
    checkedIDsTemp: string,
    selectedRecordData: any
    TotalCount:number,
    TotalRecords: number
    SerialNmberPopUpShow: boolean
    LTropdownData: any
    LabelTypeID: number
    LabelType: string
    Cartons:string,
    DeliveryStatus : string
    VehicleNumber: string
    VehicleNumberDropdownData: IKeyValueData[],
    LoadingPointDropdownData : IKeyValueData[],
    LoadingPointID : number,
    LoadingPoint : string,
    TokenNumberDropdownData : IKeyValueData[],
    TokenNumber : string
}

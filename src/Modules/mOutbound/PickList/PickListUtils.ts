export interface IKeyValueData {
    key: number,
    value: string
}
export interface IPickList {
    WHDropdownData: IKeyValueData[],
    TenantDropdownData: IKeyValueData[],
    LoadingPointDropdownData: IKeyValueData[],
    WarehouseID: number,
    WHCode: string,
    TenantID: number,
    TenantName: string,
    PopupselectedRowKeys: any
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string,
    FromDate: string
    ToDate: string
    ModalVisible: boolean,
    SummerizedPickListModalVisible: boolean,
    PickModalVisible: boolean
    GroupOBDDropdownData: any
    GroupOBD: any
    TableData: any
    ViewPicklistModalTableData: any
    ViewSummerizedPicklistModalTableData: any,
    FilterData: any
    ViewPendingSKUListPicklistModalTableData: any,
    ViewReservedSKUListPicklistModalTableData : any,
    ReleaseConfirmationTable: any
    PendingSKUListModalVisible: boolean
    ReleaseConfirmationModal: boolean
    ReReleaseConfirmationShow: boolean
    VLPDID: number
    VLPDNumber: number
    VLPDDate: string
    GroupOBDPopUpShow: boolean
    LabelTypeID: number
    LabelType: string
    LTropdownData: any
    GroupOBDdetailsPopUpTable: any
    PDFData: any
    ReleaseConfirmationShow: boolean
    ReleaseMessage: string
    ReleaseMessageTitle: string
    ReleaseConfirmationShow1: boolean
    ReleaseMessage1: string
    ReleaseMessageTitle1: string
    searchText: string,
    vlpdid: number,
    OBDNumber: string
    VehicleNumber: string
    VehicleNumberDropdownData: IKeyValueData[],
    ReservedSKUListModalVisible : boolean
    LoadingPointID: number
    LoadingPoint: string
    TokenNumberDropdownData : IKeyValueData[],
    TokenNumber : '',
    StatusId : number
}
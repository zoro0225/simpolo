import { match } from "react-router";

export interface ICurrentStockReport {

}
export interface IKeyValueData {
    key: number,
    value: string
}
export interface IAllColumnOptions {
    GEN_MST_DynamicColumn_ID: number,
    DisplayText: string,
    IsMandatory: boolean,
    IsDisplayedByDefault: boolean
}
export interface ISelectedColumnOptions {
    GEN_MST_DynamicColumn_ID: number,
    SortSequence: number,
    DisplaySequence: boolean,
    IsDisplay: number,
    SortType: number
}
export interface ISetColumnOptions {
    GEN_MST_DynamicColumn_ID: number,
    IsDisplay: number,
    DisplaySequence: number,
    IsSort: number,
    SortSequence: number,
    SortType: number
}
export interface IDetailsProps {
    match?: match<ICurrentStockReport>;
    dropdownData: IKeyValueData[],
    WHdropdownData:IKeyValueData[],
    TNdropdowndownData:IKeyValueData[],
    SKUdropdownData:IKeyValueData[],
    MTdropdownData:IKeyValueData[],
    LCTNdropdownData:IKeyValueData[],
    KITdropdownData:IKeyValueData[],
    INDRYdropdownData:IKeyValueData[],
    PLTdropdownData:IKeyValueData[],
    SRCTdropdownData:IKeyValueData[],
    WarehouseID: number,
    WHCode: string,
    UserId: number,
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    visible: boolean,
    PrintVisible: boolean,
    sticky_message: string,
    TenantID: number,
    TenantCode: string,
    MaterialMasterID: number,
    MCode: string,
    MTypeID: number,
    MTypeDesc: string,
    AccountID: number,
    LocationID: number,
    Location: string,
    KitCode: string,
    KitPlannerID: number,
    IndustryID: number,
    IndustryName: string,
    CartonID: number,
    CartonCode: string,
    ID: number,
    SearchType: string,
    TenantBarcodeTypeID: number,
    BatchNo: string,
    OEMPartNo: string,
    Data: '',
    SearchText: string,
    LB: string,
    show: boolean,
    print: number,
    AllColumnOptions: IAllColumnOptions[],
    SelectedColumnOptions: ISelectedColumnOptions[],
    SetColumnOptions: ISetColumnOptions[],
    PageSize: number,
    PageIndex: number,
    PageSize1: number,
    PageIndex1: number,
    Item1:number,
    PrintArray: any,
    LTypeID: number,
    SelectLType: string,
    TotalCount:number,
    TotalCount1:number,
    LTypeID_Value: string,
    record:any
    P_Part: string
    P_Tenant:string
    P_PrintQty: number
    P_MaterialMasterID:number
    P_TenantID:number

    TenantShow: boolean

    DropdownList: any
    DropdownListData: any
    DropdownListDataTemp: any
    DropdownListDefaultValue: any
    UpdateExtendedAttributesArray: any,
    
    

    CurrentStckData:any,
    CurrentStockDataKeys:any,
    CurrentStckData1:any,
    CurrentStockDataKeys1:any,
    /////
    SKUModal:boolean,
    
    selectedRowKeys: any,
    isActive: null,
    LabelTypeID: number,
    LabelType: string,
    LabelDropdownData: any,
    printdesc: string

    MDrawType: string
    MdrawtypedropdownData: any
    SLOCdropdownData: any
    SLOC: string
    MDrawTypeID: number,
    SLOCID: number
    SearchingType: string
    PrintersDropdownData: any,
    PrinterName: string,
    PrinterIP: string
    SelectPrintType: string,
    PTypeID_Value: string,
    PrintersPort: number,
    PTypeID: number,
    MGrade: string,
    MGradeID: number,
    MGradedropdownData: IKeyValueData[],
    activeStockDetailsID : number, 
    MovementStockData : IKeyValueData[], 
    MovementStockReport : IKeyValueData[],
    DeleteMessage: string,
    DeleteMessageTitle: string,
    DeleteConfirmationShow: boolean,
    CustomerDropdownData : IKeyValueData[],
    CustomerName : string,
    CustomerCode : number,
    PrintModalTableData : []
}
export type GetColumnOptionsEntityObject = {
    TenantID: number,
    AccountID: number,
    UserId: number,
    MenuID: number
}


export type PalletDropdownEntityObject = {
    prefix: string,
    WarehouseID: number
}

export type WarehouseDropdownEntityObject = {
    Prefix: string,
    UserId: number
}

export type TenantDropdownEntityObject = {
    prefix: string,
    whid: number
}


export type MaterialDropdownEntityObject = {
    prefix: string,
    TenantID: number
}

export type MaterialTypeDropdownEntityObject = {
    prefix: string,
    TenantID: number
}

export type LocationDropdownEntityObject = {
    prefix: string,
    AccountID: number,
    WarehouseID: number
}

export type KitCodeDropdownEntityObject = {
    prefix: string,
    TenantID: number
}

export type IndustryDropdownEntityObject = {
    prefix: string
}
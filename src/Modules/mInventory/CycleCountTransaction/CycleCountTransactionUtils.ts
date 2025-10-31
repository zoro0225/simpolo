export interface IKeyValueData {
    key: number,
    value: string
}
export interface ICycleCountTransaction{
    TenantID:number,
    visible:boolean,
    visibleCapture:boolean,
    AM_MST_Account_ID: number
    AccountCycleCountName: string
    CCM_CNF_AccountCycleCount_ID: number
    CCM_MST_CycleCount_ID: number
    CCM_MST_Freequency_ID: number
    CCM_TRN_CycleCount_ID: number
    CompletionDate: string
    CompletionRemarks: string
    CycleCountDuration: number
    CycleCountName: string
    CycleTimeInDays: number
    InitiatedDate: string
    InitiationRemarks: string
    IsActive: boolean
    IsBlindCycleCount: boolean
    PlannedEndDate: string
    PlannedStartDate: string
    SeqNo: number
    StatusName:string
    ValidFrom: string
    ValidThru: string
    sticky_show: boolean,
    sticky_type:string,
    sticky_title: string,
    sticky_message: string,
    date:any
    Table: any
    AddCC_Capture: boolean,
    LocationDropdownData: any,
    Location: string,
    LocationID: number,
    Container: string,
    ContainerID: number,
    ContainerDropdownData: any,
    SKUDropdownData: any,
    SLOCDropdownData:any,
    SKU: string,
    SKUID: number,
    BatchNo: string,
    SerialNo: string,
    MDesc: string,
    SLOC: string,
    SLOCID:number,
    MfgDate: string,
    ExpDate: string,
    ProjRefNo: string,
    MRP: string,
    Quantity: string
    AlertMessageTitle: string
    AlertMessage: string
    AlertConfirmationShow: boolean
    WarehouseID: number
    ZoneId:number
}
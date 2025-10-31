export interface IKeyValueData {
    key: number,
    value: string
}
export interface IInternalTransferRequest {
    WHDropdownData: IKeyValueData[],
    TenantDropdownData: IKeyValueData[],
    TTypeDropdownData: IKeyValueData[],
    MaterialDropdownData: IKeyValueData[],
    LocationDropdownData: IKeyValueData[],
    ToLocationDropdownData: IKeyValueData[],
    BatchNoDropdownData: IKeyValueData[],
    ProjRefNoDropdownData: IKeyValueData[]
    PalletDropdownData: IKeyValueData[],
    ToPalletDropdownData: IKeyValueData[],
    FBinDropdownData: IKeyValueData[],
    ToBinDropdownData: IKeyValueData[],
    QuantityDropdownData: IKeyValueData[],
    sticky_show: boolean,
    sticky_message: string,
    sticky_type: string,
    sticky_title: string,
    TransferType: string,
    TransferTypeID: number,
    FulfillStatusID: number,
    FulfillStatus: string,
    WarehouseID: number,
    WarehouseId: number,
    WHCode: string,
    TenantID: number,
    TenantName: string,
    MCode: string,
    MaterialMasterID: number,
    LocationID: number,
    Location: string,
    FromLoction: string,
    FromLocationID: number,
    TOLocationID: number,
    TOLOCATION: string,
    Quantity: number,
    ToLocation: string,
    ToLocationID: number,
    CartonID: number,
    CartonCode: string,
    TOCartonID: number,
    TOCartonCode: string,
    FromId: number,
    Code: string,
    TOSL: string,
    FromSL: string,
    ToId: number,
    CodeTo: string,
    FromStorageLocationID: number,
    ToStorageLocationID: number,
    BatchNo: string,
    TransferRequestID: number,
    TransferRequestNumber: string,
    Remarks: string,
    TransferRequestDetailsID: number,
    IsTransfer: number,
    AVAILQTY: number,
    BATCHNO: string,
    ProjRefNo: string,
    FromEXPDate: string,
    ToEXPDate: string
    FromBatchGradeDropdownData: IKeyValueData[]
    FromBatchGrade: string
    ToBatchGradeDropdownData: IKeyValueData[]
    ToBatchGrade: string
    SLocForBatchGradeID: number,
    SLocForBatchGrade: string,
    SLocForBatchGradeDropdownData: IKeyValueData[]
    ToMaterialDropdownData:IKeyValueData[]
    ToGradeDropdownData:IKeyValueData[]
    ToMCode:string,
    ToMaterialMasterID:number
    FromGrade:string
    ToGrade:string
    ManualToBatchGrade:string
    AlertConfirmationShow: boolean,
    AlertMessage: string,
    AlertMessageTitle: string
    IsApproved:number
    PrintConfirm:boolean
    PrintRecordData: any,
    ToSLocDropdownData : IKeyValueData[],
    ToSLocID : number,
    ToSLoc : string,
    ToSLocForBatchGrade : string
}
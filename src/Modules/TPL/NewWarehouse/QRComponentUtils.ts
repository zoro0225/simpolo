export interface IKeyValueData {
    key: number,
    value: string
}

export interface IQRComponent {
    visibleQR:boolean,
    sticky_show: boolean;
    sticky_type: string;
    sticky_title: string;
    sticky_message: string;
    LocationZoneID: number,
    LabelType:string,
    DensityID:number,
    DensityValue:string,
    PrintDesc:string,
    BarcodeTypeID:number,
    BarcodeType:string,
    LabelTypeID:number,
    LabelType1:string,
    Width:number,
    Length:number,
    ZPLScript:string,
    BarCodeDropdownData:IKeyValueData[],
    LBDropdownData:IKeyValueData[],
    PrintDensityDropdownData:IKeyValueData[],
    TenantBarcodeTypeID:number

}



import { match } from "react-router";

export interface IMiscellaneousReceipt {
}

export interface IKeyValueData {
    key: number,
    value: string
}

export interface IDetailsProps {
    match? : match<IMiscellaneousReceipt>;
    WHDropdownData:IKeyValueData[],
	TenantDropdownData:IKeyValueData[],
	MaterialDropdownData:IKeyValueData[],
    LocationDropdownData:IKeyValueData[],
    PalletDropdownData:IKeyValueData[],
    SLocDropdownData:IKeyValueData[],
    sticky_show: boolean,
    sticky_type:string,
    sticky_title: string,
    sticky_message: string,
    WarehouseID:number,
    WHCode:string,
    TenantID:number,
    TenantCode:string,
    MaterialMasterID:number,
    MCode:string,
    UoM:string,
    MDescription:string,
    LocationID:number,
    Location:string,
    CartonCode:string,
    CartonID:number,
    Id: number, 
    Code: string,
    POQuantity:number,
    IsDamaged:number,
    HasDiscipency:number,
    Remarks:string,
    StorageLocationID:number,
    UpdatedBy:number,
    BatchNo:string,
    SerialNo:string,
    ProjectRefNo:string,
    MfgDate:string,
    ExpDate:string,
    MRP:number,
    MMID:number,
    MfgDateIsTrue: boolean,
    ExpDateIsTrue: boolean,
    SerialNoIsTrue: boolean,
    BatchNoIsTrue: boolean,
    MRPIsTrue: boolean,
    ProjectRefNoIsTrue: boolean
    GradeDropdownData: IKeyValueData[],
    Grade: string
}
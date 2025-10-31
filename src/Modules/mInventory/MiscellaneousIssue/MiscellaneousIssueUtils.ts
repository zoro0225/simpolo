import { match } from "react-router";

export interface IMiscellaneousIssue {
}

export interface IKeyValueData {
    key: number,
    value: string
}

export interface IDetailsProps {
    match? : match<IMiscellaneousIssue>;
    WHDropdownData:IKeyValueData[],
	TenantDropdownData:IKeyValueData[],
	MaterialDropdownData:IKeyValueData[],
    LocationDropdownData:IKeyValueData[],
    SLocDropdownData:IKeyValueData[],
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string,
    WarehouseID:number,
    WHCode:string,
    TenantID:number,
    TenantCode:string,
    MaterialMasterID:number,
    MCode:string,
    UoM: string,
    MDescription: string,
    GoodsMovementDetailsID:number,
    Location:string,
    AVAILABLE:number,
    Code: string,
    BatchNo: string,
    MfgDate: string,
    ExpDate: string,
    SerialNo: string,
    ProjectRefNo: string,
    CartonCode: string,
    MRP: string,
    SOQuantity:number,
    LocationID:number,
    Id:number,
    Remarks:string,
    CartonCoderecord:string,
    POQuantity:number,
    StorageLocation:string,
    StorageLocationID:number,
    selectedRowKeys: any
}
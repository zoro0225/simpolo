import { match } from "react-router";

export interface IInboundTracking{
     
}
export interface IKeyValueData {
    key: number,
    value: string
}
export interface IDetailsProps {
    match? : match<IInboundTracking>;
    dropdownData: IKeyValueData[],
    spin_loading:boolean,
    AccountID: number,
    Account: string,
    WarehouseID: number,
    WHCode: string,
    TenantID: number,
    TenantName: string,
    InboundID:number,
    StoreRefNo:string,
    ShipmentTypeID: number,
    ShipmentType: string,
    SupplierID: number,
    SupplierName: string,
    ConsignmentNoteTypeID: number,
    ConsignmentNoteType: string,
    ClearanceCompanyID:number,
    ClearanceCompany:string,
    FreignhtCompanyID:number,
    FreignhtCompany:string,
    sticky_show: boolean,
    sticky_message: string,
    sticky_type: string,
    sticky_title: string,
}
import { match } from "react-router";

export interface ISOList{
     
}
export interface IKeyValueData {
    key: number,
    value: string
}
export interface IDetailsProps {
    match? : match<ISOList>;
    TenantDropDown:IKeyValueData[],
    OutwardStatusDropDown:IKeyValueData[],
  OutwardNumberDropDown: IKeyValueData[],
  OrderTypeDropDown: IKeyValueData[],
    selectedKey: number,
    StatusName:string,
    SOStatusID:number,
    TenantID:number,
    TenantName:string,
    SOHeaderID:number,
    SONumber:string,
    selectText:string,
    spin_loading: boolean,
    sticky_show: boolean,
    sticky_type:string,
    sticky_title: string,
    sticky_message: string,
    FromDate:string,
  ToDate: string,
  OrderType: string,
  OrderTypeID: number,
}
export type TenantDataEntityObject = {
  prefix: string,
  AccountID: number,
  TenantID: number
}
export type OutwardNumberDataEntityObject = {
    LogTenantID: number,
    LogAccountID: number,
    Prefix: string,
    IsToolItem: number
}
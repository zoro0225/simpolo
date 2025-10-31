import { number, string } from "prop-types";
import { match } from "react-router";

export interface IPOList {

}
export interface IKeyValueData {
    key: number,
    value: string
}
export interface IDetailsProps {
    match?: match<IPOList>;
    TenantDropDown: IKeyValueData[],
    InwardStatusDropDown: IKeyValueData[],
    InwardNumberDropDown: IKeyValueData[],
    OrderTypeDropDown: IKeyValueData[],
    searchText: string,
    selectedKey: number,
    StatusName: string,
    POStatusID: number,
    TenantID: number,
    TenantName: string,
    PONumber: string,
    POHeaderID: number,
    spin_loading: boolean,
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string,
    FromDate:string,
    ToDate: string,
    OrderType: string,
    OrderTypeID: number,
}
export type POListEntityObject = {
    poNumber: string,
    poStatusID: number,
    tenantID: number,
    accountID: number
    userTypeID: number,
    userID: number,                       
    todate: string
    fromdate: string,                                        
    tenant: string,                                        
};
export type InwardNumberDataEntityObject = {
    tenantID: number
    accountID: number
    prefix: string
    logTenantID: number
}

export type TenantDataEntityObject = {
    prefix: string
    accountID: number
    tenantID: number
    userid: number
}

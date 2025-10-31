import { match } from "react-router";

export interface IPOList {

}
export interface IKeyValueData {
    key: number,
    value: string
}
export interface IDetailsProps {
    match?: match<IPOList>;
    TenantDropDown: any,
    EmpDropdownData: any,
    InwardNumberDropDown: any,
    InwardStatusDropDown: any,
    LocationDropDown:any,
    Materialdata: any,
    MDetails_Columns:any,
    HeaderData: any,
    searchText: string,
    selectedKey: number,
    StatusName: string,
    POStatusID: number,
    TenantID: number,
    TenantCode: string,
    SAP_MDNumber: string,
    POHeaderID: number,
    spin_loading: boolean,
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string,

    Employee: string,
    EmployeeID: number,
    LocationID: number,
    Location: string
    OrderNo: string,
    QOrderNo: string,
    SODate: any,
    QAD: string,
    Remarks: string,
    ReturnQty: number,
    RequestedQty: number,
    PickQuantity:number,
}
export type POListEntityObject = {
    SAP_MDNumber: string,
    POStatusID: number,
    TenantID: number,
    Tenant: string,
    AccountID_New: number,
    UserTypeID_New: number,
    TenantID_New: number,
    UserID_New: number,
    SearchText: string,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,
};
export type InwardNumberDataEntityObject = {
    prefix: string,
    AccountID: number,
    TenantID: number,
    StatusID: number
}

export type TenantDataEntityObject = {
    prefix: string,
    AccountID: number,
    TenantID: number
}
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
    OrdersDropDown: IKeyValueData[],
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
    EmpDropdownData:any,
    EmployeeID: number, 
    EmployeeName: string
    RequestHeaderID: number, 
    RequestRefNo: string
    QOHeaderID: number, 
    QONumber: string
    QO_DropDownData:IKeyValueData[],
    EmpRequestStatusID: number, 
    RequestStatus: string,
    StatusDropdownData:IKeyValueData[],

}
export type POListEntityObject = {
    "employeeID": number,
    "requestHeaderID": number,
    "requestTypeID": number,
    "saP_MDNumber": number,
    "empRequestStatusID": number,
    "tenantId": number,
    "rownumber": number,
    "nofRecordsPerPage": number
    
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
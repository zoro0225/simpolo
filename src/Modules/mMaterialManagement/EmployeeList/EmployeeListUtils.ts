import { match } from "react-router";

export interface IKitPlannerList {
    //TenantID:number;
}

interface IKeyValueData {
    key: number,
    value: string
}

export interface IDetailsProps {
    match?: match<IKitPlannerList>;
    EmpDropdownData: IKeyValueData[],
    KitDropdownData: IKeyValueData[],
    EmployeeID: number;
    AccountID: number,
    visible:boolean
    Employee:string,
    EmployeeCode:string,
    EmployeeName: string,
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string

}

export type TenantDropdownEntityObject = {
    AccountID: number,
    prefix: string
}

export type KitPlannerListEntityObject = {
    TenantID: number,
    AccountID: number,
    MMid: number,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,
};

export type KitMaterialDropdownEntityObject = {
    TenantID: number,
    Prefix: string
}
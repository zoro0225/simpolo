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
    TenantDropdownData: IKeyValueData[],
    KitDropdownData: IKeyValueData[],
    TenantID: number;
    materialmasterid: number;
    mcode: string,
    AccountID: number,
    MMid: number,
    TenantName: string,
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string,
    KitChildVisible:boolean
}

export type TenantDropdownEntityObject = {
    AccountID: number,
    prefix: string
}

export type KitPlannerListEntityObject = {
    TenantID: number,
    AccountID: number,
    KitRefNo: string,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,
};

export type KitMaterialDropdownEntityObject = {
    TenantID: number,
    Prefix: string
}
export interface IMGroupMaster {
    visible: boolean;
    loading: boolean;
    dropdownData: any;
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string
    TenantID: number;
    TenantName: string
    MG_MGroupID: number
    MG_MaterialGroup: string,
    MG_MaterialGroupDesc: string,
    MG_TenantID: number,
    MG_TenantName: string,
    DeleteConfirmationShow: boolean,
    DeleteMessage: string,
    DeleteMessageTitle: string,
    MGroupID: number,
    WarehouseCondition: boolean,
    MaterialGroupListdata: any,
    FilterData: any,
    searchText: string
}

export type DeleteGroupMasterEntityObject = {
    mGroupID: number
}
export type SaveMGroupMasterDataEntityObject = {
    mGroupID: number,
    materialGroup: string,
    materialGroupDesc: string,
    tenantID: number,
    userID: number,
}

export type GetMGroupMasterDataEntityObject = {
    AccountID: number,
    UserID: number,
    TenantID: number,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,
}
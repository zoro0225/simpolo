export interface IMaterialType {
    visible: boolean;
    dropdownData: any;
    TenantID: number;
    TenantName: string;
    MT_MTypeID: number,
    MT_MType: string,
    MT_TenantID: number,
    MT_Description: string,
    MT_TenantName: string,


    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string,
    MTypeID: number,
    DeleteConfirmationShow: boolean,
    DeleteMessage: string,
    DeleteMessageTitle: string,
    WarehouseCondition: boolean,
    searchText:string,
    MaterialTypeListdata:any,
    FilterData:any
}

export type DeleteMaterialTypeStoreEntityObject = {
    mtypeID: number
}

export type TenantDropdownEntityObject = {
    prefix: string,
    AccountID: number,
    UserID: number,
    TenantID: number
}
export type getMaterialTypeListEntityObject = {
    AccountID: number,
    UserID: number,
    TenantID: number,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,

}
export type SaveUpdateMaterialTypeEntityObject = {
    MTypeID: number,
    MType: string,
    DESCRIPTION: string,
    TenantID: number,
    CreatedBy: number,
    IsActive: number,
    IsDeleted: number,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,
}
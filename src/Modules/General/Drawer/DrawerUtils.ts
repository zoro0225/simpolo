export type DrawerExtendedItems= {
    DisplayMenuID: number
    displayOrder: number
    IconFileName:string
    isDeleteRight: number
    isDisplay: boolean
    isUpdateRight: number
    isViewRight: number
    link: string
    MenuID: number
    LMenuText: string
    ParentMenuId: number
}

export type LoadGenericMenuServiceEntityObj = {
    CurrentUserTypeIDs: number
    TenantID: number
}
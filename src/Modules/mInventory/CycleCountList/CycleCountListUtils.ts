export interface IKeyValueData {
    key: number,
    value: string
}
export interface ICycleCountList {
    searchText: string,
    sticky_show: boolean,
    sticky_message: string,
    sticky_type: string,
    sticky_title: string,
    DeleteConfirmationShow: boolean,
    DeleteMessage: string,
    DeleteMessageTitle: string,
    CCM_CNF_AccountCycleCount_ID: number
    CycleCountListdata: any,
    FilterData: any,
    searchInput: string
}
export type DeleteCycleCountItemEntityObject = {
    ids: number,
    LoggedInUserID: number,
    CCID: number,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,

}
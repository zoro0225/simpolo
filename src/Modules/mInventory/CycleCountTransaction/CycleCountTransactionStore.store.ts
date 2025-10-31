import { action, makeObservable, observable } from "mobx";
import { CycleCountTransactionService } from "./CycleCountTransactionService.service";

export class CycleCountTransactionStore extends CycleCountTransactionService {
    constructor() {
        super();
        makeObservable(this);
    }

    @observable
    public CycleCountTransactionList: any = [];

    @observable
    public CapturePopupList: any = [];
 
    @action('get all Cycle Count Transaction List data by status')
    async GetCycleCountTransactionListByStatusStore(CycleCountTransactionListByStatusEntityObject: any) {
        const res: any = await this.GetCycleCountTransactionListByStatusService(CycleCountTransactionListByStatusEntityObject);
        var table = JSON.parse(res.data.result).Table;
        var table1 = JSON.parse(res.data.result).Table1;
        var Table2 = JSON.parse(res.data.result).Table2;
        var tempTable : any = [];
        for(let i = 0; i < table.length; i++ ) {
            var date = new Date();
            var flag = 0;
            var flag1 = 0;
            var flag2 = 0;
            var btnStatus=""
            if (table[i].StatusName === "Planned") {
                flag1 = 1;
                let configData = Table2.findIndex((item: any) => item.CCM_CNF_AccountCycleCount_ID === table[i].CCM_CNF_AccountCycleCount_ID);
                if (configData > -1) {
                    if (date >= new Date(table[i].PlannedStartDate)) {
                        flag = 1;
                    }
                }
            }
            else if (table[i].StatusName === "Initiated") {
                flag2 = 1;
                let configData = table1.findIndex((item: any) => item.CCM_TRN_CycleCount_ID === table[i].CCM_TRN_CycleCount_ID);
                if (configData > -1) {
                    btnStatus = "Captured";
                }
                else {
                    btnStatus = "Capture";
                }
            }
            tempTable.push({
                "S_No": i + 1,
                "WarehouseID": table[i].WarehouseID,
                "ZoneId": table[i].ZoneId,
                "TenantID": table[i].TenantID,
                // "ValidThru": table[i].ValidThru,
                "AccountCycleCountName":table[i].AccountCycleCountName,
                "SeqNo":table[i].SeqNo,
                "PlannedStartDate":table[i].PlannedStartDate,
                "PlannedEndDate":table[i].PlannedEndDate,
                "InitiatedDate":table[i].InitiatedDate,
                "CompletionDate":table[i].CompletionDate,
                "StatusName":table[i].StatusName,
                "AM_MST_Account_ID":table[i].AM_MST_Account_ID,
                "ActualTimeEnd":table[i].ActualTimeEnd,
                "ActualTimeStart":table[i].ActualTimeStart,
                "AvailableQuantity":table[i].AvailableQuantity,
                "AvailableQuantity1":table[i].AvailableQuantity1,
                "CCM_CNF_AccountCycleCount_ID":table[i].CCM_CNF_AccountCycleCount_ID,
                "CCM_MST_CycleCountStatus_ID":table[i].CCM_MST_CycleCountStatus_ID,                
                "CCM_MST_CycleCount_ID":table[i].CCM_MST_CycleCount_ID,
                "CCM_MST_Freequency_ID":table[i].CCM_MST_Freequency_ID,
                "CCM_TRN_CycleCount_ID":table[i].CCM_TRN_CycleCount_ID,
                "CompletionRemarks":table[i].CompletionRemarks,
                "CycleCountDuration":table[i].CycleCountDuration,
                "CycleCountName":table[i].CycleCountName,
                "CycleTimeInDays":table[i].CycleTimeInDays,
                "FoundQuantity":table[i].FoundQuantity,
                "InitiationRemarks":table[i].InitiationRemarks,
                "IsActive":table[i].IsActive,
                "IsBlindCycleCount":table[i].IsBlindCycleCount,
                "LostQuantity":table[i].LostQuantity,
                "ValidFrom":table[i].ValidFrom,
                "ValidThru":table[i].ValidThru,
                "flag":flag,
                "flag1":flag1,
                "flag2":flag2,
                "btnStatus":btnStatus
            })
        }
        return tempTable 
    }

    @action('get all Cycle Count Transaction List data')
    async GetCycleCountTransactionListStore(CycleCountTransactionListEntityObject: any) {
        const res: any = await this.GetCycleCountTransactionListService(CycleCountTransactionListEntityObject);
        var table = JSON.parse(res.data.result).Table;
        for(var i = 0; i < table.length; i++ ) {
            table[i].flag3 = 1
        }
        return table 
    }
    
    @action('get all Captured List data')
    async CCCapture_CaptureStore(CCCapture_CompleteEntityObject: any) {
         
        const res: any = await this.CCCapture_CaptureService(CCCapture_CompleteEntityObject);
        var CCCaptureListData = JSON.parse(res.data.result);
        this.CapturePopupList = CCCaptureListData.Table.length ? CCCaptureListData.Table : [];
    }

    @action('update Cycle Count Transaction modal data')
    async UpdateCycleCountTransactionStore(UpdateCycleCountTransactionEntityObject: any) {
        const res: any = await this.UpdateCycleCountTransactionService(UpdateCycleCountTransactionEntityObject);
        return res
    }

    @action('update Cycle Count Details modal data')
    async UpdateCycleCountDetailsStore(UpsertCycleCountDetailsEntityObject: any) {
        const res: any = await this.UpdateCycleCountDetailsService(UpsertCycleCountDetailsEntityObject);
        var temp = JSON.parse(res.data.result);
        return temp
    }
}

export const CycleCountTransactionStoreCreation = new CycleCountTransactionStore();
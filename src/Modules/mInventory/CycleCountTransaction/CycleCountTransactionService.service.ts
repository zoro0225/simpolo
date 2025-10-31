import { SIMPOLO_END_POINT } from '../../../Auth/Api/Endpoint';
import { Service } from './../../../common/axiosSetup';

export class CycleCountTransactionService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async GetCycleCountTransactionListService (CycleCountTransactionListEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'HouseKeeping/GetCycleCountTransactionList',CycleCountTransactionListEntityObject)
    }
    async GetCycleCountTransactionListByStatusService (CycleCountTransactionListByStatusEntityObject:any) {        
        return await this.Service.post(SIMPOLO_END_POINT,'HouseKeeping/GetCycleCountTransactionListByStatus',CycleCountTransactionListByStatusEntityObject)
    } 
    async CCCapture_InitiateToInProcessService (CCCapture_InitiateToInProcessEntityObject:any) {         
        return await this.Service.post(SIMPOLO_END_POINT,'HouseKeeping/UpsertCCtransactionInitiate',CCCapture_InitiateToInProcessEntityObject)
    }
    async CCCapture_CompleteService (CCCapture_CompleteEntityObject:any) {         
        return await this.Service.post(SIMPOLO_END_POINT,'Orders/CompleteMasterDetailsSetLFO',CCCapture_CompleteEntityObject)
    }
    async CCCapture_CaptureService (CCCapture_CaptureEntityObject:any) {        
        return await this.Service.post(SIMPOLO_END_POINT,'Orders/GetSuccessInfoCapture',CCCapture_CaptureEntityObject)
    }
    async UpdateCycleCountTransactionService (UpdateCycleCountTransactionEntityObject:any) {         
        return await this.Service.post(SIMPOLO_END_POINT,'HouseKeeping/UpsertCycleCountHeader',UpdateCycleCountTransactionEntityObject)
    }
    async UpdateCycleCountDetailsService(UpsertCycleCountDetailsEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Orders/UpsertCycleCountDetails', UpsertCycleCountDetailsEntityObject)
    }
}
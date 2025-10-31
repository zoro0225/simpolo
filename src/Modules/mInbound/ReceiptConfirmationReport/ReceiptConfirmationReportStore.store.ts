import {  action, makeObservable, observable } from "mobx";
import { ReceiptConfirmationReportService } from './ReceiptConfirmationReportService.service';

export class ReceivingConfirmationReportStore extends ReceiptConfirmationReportService {
    constructor() {
        super();
        makeObservable(this);
    }

    @observable
    public ReceivingConfirmationReport: any = [];

   
    @action('get Receiving Confirmation Report Data')
    async ReceivingConfirmationReportStore(ReceivingConfirmationReportEntityObject: any) {
        const res: any = await this.ReceivingConfirmationReportService(ReceivingConfirmationReportEntityObject);
         
        var getData = JSON.parse(res.data.entityObject.result);
        if (res.status === 200) {
        this.ReceivingConfirmationReport = getData.Table;
        return  getData;
        }
    }
    @action('get data for excel')
    async GetDataForExcel() {
        return this.ReceivingConfirmationReport
    }
}

export const ReceivingConfirmationReportStoreCreation = new ReceivingConfirmationReportStore();

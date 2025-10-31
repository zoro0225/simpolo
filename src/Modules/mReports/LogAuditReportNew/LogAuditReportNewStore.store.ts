import { action, makeObservable, observable } from "mobx";
import { LogAuditReportService } from "./LogAuditReportNewService.service";



export class LogAuditReportStore extends LogAuditReportService{
    constructor(){
        super();
        makeObservable(this);
    }
    @observable
    public LogAuditReturns: any[]=[];

    @action('Get LogAudit Data in page load')
    async GetLogAuditDataStore(CustomerReturnsServiceEntityObj : any) {
        const res: any = await this.getLogAuditService(CustomerReturnsServiceEntityObj);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
            this.LogAuditReturns = getData.Table;   
            return this.LogAuditReturns;  
        }
    }
    @action('Clear Store')
    async ClearStore() {
        this.LogAuditReturns = [];    
        
    }
}

export const LogAuditStoreCreation = new LogAuditReportStore();
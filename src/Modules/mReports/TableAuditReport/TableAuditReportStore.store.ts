import { action, makeObservable, observable } from "mobx";
import { TableAuditReportService } from "./TableAuditReportService.service";

export class TableAuditReportStore extends TableAuditReportService {
    constructor() {
        super();
        makeObservable(this);
    }
    @observable
    public SkipLogReturns: any[] = [];

    @action('Get LogAudit Data in page load')
    async GetTableAuditReportStore(GetTableAuditReportEntityObj: any) {
        const res: any = await this.GetTableAuditReportService(GetTableAuditReportEntityObj);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
            return getData;
        }
    }
    @action('Export LogAudit Data in Excel')
    async SkipLogDataExport(SkipLogServiceEntityObj: any) {
        const res: any = await this.GetTableAuditReportService(SkipLogServiceEntityObj);
        var getData = JSON.parse(res.data.entityObject.result);
        if (res.status === 200) {
            return getData ? getData.Table : []
        }
    }
    @action('ClearStore')
    async ClearStore() {
        this.SkipLogReturns = []
    }
    
}

export const TableAuditReportStoreCreation = new TableAuditReportStore();
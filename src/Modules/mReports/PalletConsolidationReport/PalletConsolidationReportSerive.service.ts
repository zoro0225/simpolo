import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";

export class PalletConsolidationReportService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getPalletConsolidatedDataService(GetLoadingScanObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, "Reports/GetPalletConsolidationReport", GetLoadingScanObject)
    }
    async getPalletUtilizationDataService(GetLoadingScanObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, "Reports/GetPalletUtilizationReport", GetLoadingScanObject)
    }
}
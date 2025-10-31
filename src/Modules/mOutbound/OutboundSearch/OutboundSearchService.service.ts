import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";

export class OutboundSearchService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getOutboundSearchService (OutboundSearchEntityObject:any) {
        
        return await this.Service.post(SIMPOLO_END_POINT,'Outbound/GetSearchOutboundDetails',OutboundSearchEntityObject)
    }
    async OutboundGenaratedSlips (OutboundSearchEntityObject:any) {
        
        return await this.Service.post("",'SearchOutBound/OutboundGenaratedSlips',OutboundSearchEntityObject)
    }
    async OutboundGenaratedSerialNumber(GenerateSerialNumberEntityObject: any) {

        return await this.Service.post("", 'PickingList/GetPackSlipQRCode', GenerateSerialNumberEntityObject)
    }
    async GenerateINvoiceService(GenerateINvoiceEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Outbound/GeneratePGIInvoice', GenerateINvoiceEntityObject)
    }
}
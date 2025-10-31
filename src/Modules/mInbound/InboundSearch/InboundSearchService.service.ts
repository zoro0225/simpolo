import { SIMPOLO_END_POINT } from './../../../Auth/Api/Endpoint';
import { Service } from './../../../common/axiosSetup';

export class InboundSearchService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
   
    async getSearchInboundService (SearchInboundDataEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'Inbound/GetSearchInboundDetails',SearchInboundDataEntityObject)
    }   
}
import { SIMPOLO_END_POINT } from './../../../Auth/Api/Endpoint';
import { Service } from './../../../common/axiosSetup';

export class InboundTrackingService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }

    async getInTransitService(InTransitEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Inbound/GetInboundTracking_ShipmentTransit', InTransitEntityObject)
    }
    async getExpectedListService(ExpectedListEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Inbound/GetInboundTracking_ShipmentExpected', ExpectedListEntityObject)
    }
    async getInProcessListService(InProcessListEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Inbound/GetInboundTracking_ShipmentInProcess', InProcessListEntityObject)
    }
    async getShipmentVerificationPendingService(ShipmentVerificationPendingEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Inbound/GET_INB_GRNList', ShipmentVerificationPendingEntityObject)
    }
}
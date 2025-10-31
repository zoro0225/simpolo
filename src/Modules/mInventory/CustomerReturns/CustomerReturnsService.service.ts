import { Service } from "../../../common/axiosSetup";

export class CustomerReturnsService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getCustomerReturnsService (CustomerReturnsEntityObject:any) {
        // 
        return await this.Service.post("",'Returns/GetReturnsCustomerList',CustomerReturnsEntityObject)
    }
    async getTransferCustomerReturnsService (TransferCustomerReturnsEntityObject:any) {
        // 
        return await this.Service.post("",'Returns/TransferCustomerReturns',TransferCustomerReturnsEntityObject)
    }
}
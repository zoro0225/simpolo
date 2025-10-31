import { Service } from '../../../common/axiosSetup';

export class ErrorService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async errorService(errorEntityObject: any) {
        // return await this.Service.post("", 'Common/GetErrorlogReport', errorEntityObject)
    }
}
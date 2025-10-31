import { action, makeObservable, observable } from "mobx";
import { TenantRegistrationService } from './TenantRegistrationService.service';
import { ITenantRegistration } from "./TenantRegistrationUtils";

export class TenantRegistrationStore extends TenantRegistrationService {
    constructor() {
        super();
        makeObservable(this);
    }

    @observable
    public TR_Contract_Data: ITenantRegistration[] = [];
    @observable
    public QR_Code_Data: ITenantRegistration[] = [];

    @action('get all tenant data')
    async getTenantRegistraionStore(TenantListEntityObject: any) {
        const res: any = await this.getTenantRegistraionService(TenantListEntityObject);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
            return [getData.Table[0], getData.Table1[0], getData.Table5];
        }
    }

    @action('get Tenant Registraion Contract Store')
    async getTenantRegistraionContractStore(TR_Contract_EntityObject: any) {
        const res: any = await this.getTenantRegistrationContractService(TR_Contract_EntityObject);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
            this.TR_Contract_Data = getData.Table;
        }
    }
    @action('get all QR Code data')
    async getQRCodeStore(QRCodeEntityObject: any) {
        const res: any = await this.SaveQRCodeService(QRCodeEntityObject);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
            this.QR_Code_Data = getData;
            return getData;
        }
    }
}

export const TenantRegistrationStoreCreation = new TenantRegistrationStore();
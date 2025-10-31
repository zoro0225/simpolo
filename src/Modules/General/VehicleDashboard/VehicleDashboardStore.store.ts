import { action, makeObservable, observable } from "mobx";
import { VehicleDashboardService } from "./VehicleDashboardService.service";
import { VehicleDashboardUtils } from "./VehicleDashboardUtils";

export class VehicleDashboardStore extends VehicleDashboardService {
    constructor() {
        super();
        makeObservable(this)
    }

    @observable
    public VehicleDashboard: VehicleDashboardUtils[] = [];

    @action('get all Vehicle data')
    async getVehicleDesignStore(VehicleDesignEntityObject: any) {
        const res: any = await this.getVehicleDesignService(VehicleDesignEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.entityObject.result)
            getData = getData.length === 0 || getData === undefined || getData === null ? 0 : getData;
            if (getData) {
                this.VehicleDashboard = getData
            }
            else {
                this.VehicleDashboard = []
            }
        }
    }
}

export const VehicleDashboardStoreCreation = new VehicleDashboardStore();
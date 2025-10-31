import { action, makeObservable, observable } from "mobx";
import { NewWarehouseService } from './NewWarehouseService.service';
import { INewWarehouse, WarehouseListEntityObject } from "./NewWarehouseUtils";

export class NewWarehouseStore extends NewWarehouseService{
    constructor () {
        super();
        makeObservable(this);
    }
    @observable
    public WarehouseList: INewWarehouse[] = [];
    @observable
    public ZoneListData:  INewWarehouse[] = [];
    @observable
    public deleteZoneData:  INewWarehouse[] = [];
    @observable
    public QR_Code_Data: INewWarehouse[] = [];
    @action('get all ZoneList data')
    async getZoneListStore(ZoneListEntityObject: any) {
        //
        const res: any = await this.getZoneListService(ZoneListEntityObject);
        var getData = JSON.parse(res.data.entityObject.result);
        if (res.status === 200) {
            this.ZoneListData = getData;     
        }
    }
    @action('delete zone data')
    async deleteZone(SaveUpdateZoneinfoEntityObject: any) {
        //
        const res: any = await this.SaveUpdateDockinfo(SaveUpdateZoneinfoEntityObject);
        var getData = JSON.parse(res.data.entityObject.result);
        if (res.status === 200) {
            this.deleteZoneData = getData;     
        }
    }
    // @action('get bar code')
    // async getBarcodeStore(DockIDEntyityObject: any) {
    //     //
    //     //console.log('getBarcodeStore');
    //     const res: any = await this.getBarcodeService(DockIDEntyityObject);
    //     var getData = res.data.entityObject.result;
    //     if (res.status === 200) {
    //         //console.log(getData);
    //         return getData;     
            
    //     }
    // }
    @action('get all QR Code data')
    async getQRCodeStore(QRCodeEntityObject: any) {
        const res: any = await this.SaveQRCodeService(QRCodeEntityObject);
        var getData = JSON.parse(res.data.entityObject.result);
        if (res.status === 200) {
            this.QR_Code_Data = getData;
            return getData;
        }
    }
}

export const NewWarehouseStoreCreation = new NewWarehouseStore();

import { action, makeObservable, observable } from "mobx";
import { LoadTPLActivityDetailsEntityObject } from "./3PLActivityDetails";
import { OutboundDetailsService } from "./OutboundDetailsService.service";
import { PickandChcekEntityObject, PickStorEntityObject } from "./Pick&CheckandPGI";

export class OutboundDetailsStore extends OutboundDetailsService {
    constructor() {
        super();
        makeObservable(this);
    }

    @observable
    public OutboundData: any = [];
    @observable
    public OutboundData1: any = [];
    @observable
    public OutboundData2: any = [];
    @observable
    public DeliveryPickData: any = [];
    @observable
    public DeliveryDocumentLineItem: any = [];
    @observable
    public updateDeliveryDocumentLineItem: any = []
    @observable
    public LoadMaterialItems: any = []
    @observable
    public getMaterialItems: any = []
    @observable
    public UpdateMaterialItems: any = []
    @observable
    GetPendingGoodsOutListData: any = []
    @observable
    public ReceivingDockData: any = []
    
    //ALL Data from table 1
    @action('get Page Load Outbound Delivery Details')
    async getPageLoadOutboundDeliveryStore(InitiateOutboundDeliveryEntityObject: any) {
        const res: any = await this.getInitiateOutboundDeliveryService(InitiateOutboundDeliveryEntityObject);
        if (res.status === 200) {
            var Getdata = JSON.parse(res.data.result);
            this.OutboundData = Getdata.Table;
            this.OutboundData2 = Getdata.Table1;
            return Getdata.Table;
        }
    }
    //ALL Data from table 2
    @action('get Page Load Outbound Delivery Details')
    async getPageLoadOutboundDeliverytableStore(InitiateOutboundDeliveryEntityObject: any) {
        const res: any = await this.getInitiateOutboundDeliveryService(InitiateOutboundDeliveryEntityObject);
        if (res.status === 200) {
            var Getdata = JSON.parse(res.data.entityObject.result);
            this.OutboundData1 = Getdata.Table1;
            return Getdata.Table1;
        }
    }
    //Panel 1 Data 
    @action('get Initiate Outbound Delivery Details')
    async getInitiateOutboundDeliveryStore() {
        if (this.OutboundData1.length) {
            return  this.OutboundData1;
        }
        else {
            return 0
        }
    }
    // Panel 2 Data
    @action('get Delivery Document Line Items Table Data')
    async getDeliveryDocumentLineItemsStore(DeliveryDocumentLineItemsEntityObject: any) {
        const res: any = await this.getDeliveryDocumentLineItemsService(DeliveryDocumentLineItemsEntityObject);
        if (res.status === 200) {
            var Getdata = JSON.parse(res.data.result);
            this.DeliveryDocumentLineItem = Getdata;
        }
    }

    //Panel 3 Data 
    @action('get Pick & PGI Details')
    async getPickandPGIStore(InitiateOutboundDeliveryEntityObject: PickandChcekEntityObject) {
        const res: any = await this.getInitiateOutboundDeliveryService(InitiateOutboundDeliveryEntityObject);
        if (res.status === 200) {
            var Getdata = JSON.parse(res.data.result);
            this.OutboundData1 = Getdata.Table1;
            return Getdata.Table1;
        }
    }
    @action('get GetPendingGoodsOutList')
    async GetPendingGoodsOutList(PickStorEntityObject: PickStorEntityObject) {
        const res: any = await this.GetPendingGoodsOutListService(PickStorEntityObject);
        if (res.status === 200) {
            var Getdata = JSON.parse(res.data.result);
            this.GetPendingGoodsOutListData = Getdata ? Getdata : [];
        }
    }

    //panel 4
    @action('get 3PL Table Data')
    async LoadTPLActivityDetailStore(LoadTPLActivityDetailEntityObject: LoadTPLActivityDetailsEntityObject) {
        const res: any = await this.LoadTPLActivityDetailService(LoadTPLActivityDetailEntityObject);
        if (res.status === 200) {
            var Getdata = JSON.parse(res.data.entityObject.result);
            this.updateDeliveryDocumentLineItem = Getdata;
        }
    }
    
    //pannel 5
    @action('load the PSN material details')
    async LoadPSNMaterialItemsStore(GetDeliverypackslipEntityObject: any) {
        const res: any = await this.GetDeliverypackslipService(GetDeliverypackslipEntityObject);
        if (res.status === 200) {
            var Getdata = JSON.parse(res.data.entityObject.result);
            this.LoadMaterialItems = Getdata;
            return Getdata;
        }
    }
    @action('get the PSN material details')
    async GetPSNMaterialItemsStore(GetPSNmaterialDetails: any) {
        const res: any = await this.GetPSNmaterialDetailsservice(GetPSNmaterialDetails);
        if (res.status === 200) {
            var Getdata = JSON.parse(res.data.result);
            this.getMaterialItems = Getdata;

        }
    }

    @action('OutboundGenaratedSlipsstor')
    async OutboundGenaratedSlipsstor(GenerateDeliveryPackSlipEntitiyObject: any) {
        const res: any = await this.GetGenerateDeliveryPackSlipservice(GenerateDeliveryPackSlipEntitiyObject);
        if (res.status === 200) {
            var Getdata = JSON.parse(res.data.result);
            return Getdata
        }
    }
    //panel 6
    @action('update the DELIVERY material details')
    async updateMaterialtemsStore(updatedeliverdBYModEntityObject: any) {
        const res: any = await this.updatedeliverdBYModservice(updatedeliverdBYModEntityObject);
        if (res.status === 200) {
            var Getdata = JSON.parse(res.data.entityObject.result);
            this.UpdateMaterialItems = Getdata;
            return Getdata;
        }
    }
    @action('GetDeliveryDetails')
    async GetDeliveryDetailsStore(DeliveryDetailsEntityobject: any) {
        const res: any = await this.GetDeliveryDetailsService(DeliveryDetailsEntityobject);
        if (res.status === 200) {
            var Getdata = JSON.parse(res.data.entityObject.result);
            return Getdata.Table[0];
        }
    }
    @action('GetOBDDeliveryPackSlipPrint')
    async GetOBDDeliveryPackSlipPrintStore(DeliveryDetailsEntityobject: any) {
        const res: any = await this.GetOBDDeliveryPackSlipPrint(DeliveryDetailsEntityobject);
        if (res.status === 200) {
            var Getdata = JSON.parse(res.data.entityObject.result);
            return Getdata
        }
    }
    @action('ReceivingDockStore')
    async GetReceivingDockStore(GetReceivingDockDataEntityObject: any) {
        const res: any = await this.GetReceivingDockService(GetReceivingDockDataEntityObject);
        if (res.status === 200) {
            var GetData = JSON.parse(res.data.result).Table;
            return GetData;
        }
    }

}
export const OutboundDetailsStoreCreation = new OutboundDetailsStore();
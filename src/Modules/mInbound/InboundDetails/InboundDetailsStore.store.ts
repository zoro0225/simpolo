import { action, makeObservable, observable } from "mobx";
import { InboundDetailsService } from "./InboundDetailsService.service";
import { InboundBasicDataEntityObject } from './InboundDetailsUtils'

export class InboundDetailsStore extends InboundDetailsService {
    constructor() {
        super();
        makeObservable(this);
    }
    @observable
    public GetInboundBasicData: any = [];
    @observable
    public InboundBasicData: any = [];
    @observable
    public InwardOrderInvoiceDetails: any = [];
    @observable
    public ReceivingDockData: any = [];
    @observable
    public ASNData: any = [];
    @observable
    public TPLInitiateDetailsData: any = [];
    @observable
    public TPLShipmentReceivingData: any = [];
    @observable
    public GRNDetails: any = [];
    @observable
    public FetchGRNData: any = [];
    @observable
    public DiscrepancyData: any = [];
    @observable
    public DiscrepancyPendingData: any = [];
    @observable
    public ShipmentVerificationData: any = [];
    @observable
    public UserData: any = []
    @observable
    public ResponseCode: any = ""

    // page load
    @action('get page load Inbound data')
    async getInboundPageLoadStore() {
        return this.InboundBasicData
    }
    // panel 1 
    @action('get all basic Inbound data')
    async getIbBasicDataStore(BasicDataEntityObject: InboundBasicDataEntityObject) {
        const res: any = await this.getIbBasicDataService(BasicDataEntityObject);
        
        var BasicData = JSON.parse(res.data.result);
        if (res.status === 200) {
            this.InboundBasicData = BasicData;
            this.ResponseCode = JSON.parse(res.data.responseCode);
            return BasicData;
        }
    }
    // panel 2
    @action('Get all InwardOrder Invoice Details')
    async getInwardOrderInvoiceDetailsStore(InwardOrderInvoiceDetailsEntityObject: any) {
        const res: any = await this.getInwardOrderInvoiceDetailsService(InwardOrderInvoiceDetailsEntityObject);
        var GetData = JSON.parse(res.data.result).Table;
        if (res.status === 200) {
           return this.InwardOrderInvoiceDetails = GetData;
        }
    }

    // panel 3
    @action('Get all InwardOrder Invoice Details')
    async getASNDataDetailsStore(InwardOrderInvoiceDetailsEntityObject: any) {
        const res: any = await this.getASNDataDetailsService(InwardOrderInvoiceDetailsEntityObject);
        var GetData = JSON.parse(res.data.result);
        if (res.status === 200) {
            return this.ASNData = GetData;
        }
    }

    // panel 4
    @action('Get all Receiving Dock Data')
    async ReceivingDockStore(ReceivingDockEntityObject: any) {
        const res: any = await this.ReceivingDockService(ReceivingDockEntityObject);       
        var GetData = JSON.parse(res.data.result);
        if (res.status === 200) {
           this.ReceivingDockData = GetData.Table;
           return GetData
        }
    }
    // panel 5
    @action('Get 3PL Shipment Intiation Details Data')
    async Get3PLShipmentInitiationDetailsStore(TPLInitiateDetailsEntityObject: any) {
        const res: any = await this.Get3PLShipmentInitiationDetailsService(TPLInitiateDetailsEntityObject);       
        var GetData = JSON.parse(res.data.entityObject.result);
        if (res.status === 200) {
            this.TPLInitiateDetailsData = GetData;
        }
    }
    // panel 6
    @action('Get Shipment Received Details Data')
    async ShipmentReceivedDetailsStore(ShipmentReceivedDetailsEntityObject: any) {
        const res: any = await this.ShipmentReceivedDetailsService(ShipmentReceivedDetailsEntityObject);
        var GetData = JSON.parse(res.data.result);
        if (res.status === 200) {
            return GetData;
        }
    }
    @action('Get User Shipment Received Details Data')
    async UserDetailsStore(UserDetailsEntityObject: any) {
        const res: any = await this.GetInboundUser(UserDetailsEntityObject);
        var getData = JSON.parse(res.data.entityObject.result)       
        if (res.status ===200){
            this.UserData = getData;
        }
    }
    //panel 7
    @action('Get 3PL Shipment Received Details Data')
    async GetTPLShipmentReceivedDetailsStore(TPLReceivedDetailsEntityObject: any) {
        const res: any = await this.GetTPLShipmentReceivedDetailsService(TPLReceivedDetailsEntityObject);        
        var GetData = JSON.parse(res.data.entityObject.result);
        if (res.status === 200) {
            this.TPLShipmentReceivingData = GetData;
        }
    }
    //panel 8
    @action('Get GRN Details ')
    async GetGRNDetailsStore(GRNDetailsEntityObject: any) {
        const res: any = await this.GetGRNDetailsService(GRNDetailsEntityObject);
        var GetData = JSON.parse(res.data.result);
        if (res.status === 200) {
            return this.GRNDetails = GetData;
        }
    }
    @action('Fetch GRN Details ')
    async FetchGRNDetailsStore(FetchGRNEntityObject: any) {
        const res: any = await this.FetchDataInGRNDetailsService(FetchGRNEntityObject);        
        if (res.status === 200) {
            return res
        }
    }
    @action('Create GRN Details ')
    async CreateGRNDetailsStore(CraeteGRNEntityObject: any) {
        const res: any = await this.CreateGRNDetailsService(CraeteGRNEntityObject);        
        if (res.status === 200) {
            return res
        }
    }
    @action('Create GRN Details ')
    async CreateGRNDetailsSAPStore(CraeteGRNEntityObject: any) {
        const res: any = await this.CreateGRNDetailsSAPService(CraeteGRNEntityObject);        
        if (res.status === 200) {
            return res
        }
    }
    @action('Create GRN QAD')
    async CreateGRNDetailsQADStore(CraeteGRNQADEntityObject: any) {
        const res: any = await this.CreateGRNDetailsQADService(CraeteGRNQADEntityObject);        
        if (res.status === 200) {
            return res
        }
        else{
            return res
        }
        
    }  
    //panel 9
    @action('Get Discrepancy Details Table')
    async GetDiscrepancyDataStore(DiscrepancyDataEntityObject: any) {
        const res: any = await this.GetDiscrepancyDataService(DiscrepancyDataEntityObject);
        var GetData = JSON.parse(res.data.result);        
        if (res.status === 200) {
            if (GetData?.Table?.length) {
                this.DiscrepancyData = GetData
            }
        }
    }
    @action('Get Discrepancy Details')
    async GetDiscrepancyDetailsStore(DiscrepancyDetailsEntityObject: any) {
        const res: any = await this.GetDiscrepancyDetailsService(DiscrepancyDetailsEntityObject);
        var GetData = JSON.parse(res.data.result);
        if (res.status === 200) {
            if (GetData) {
                return GetData.Table[0];
            }
        }
    }
    //panel 10
    @action('Get Shipment Verification Details ')
    async GetShipmentVerificationDataStore(VerificationDataEntityObject: any) {
        const res: any = await this.GetShipmentVerificationDataService(VerificationDataEntityObject);
        var GetData = JSON.parse(res.data.result).Table;
        if (res.status === 200) {
            return  GetData;
        }
    }
    @action('Get clear Details ')
    async ClearData() {
        this.DiscrepancyData = []
        this.ResponseCode=""
    }
}
export const InboundDetailsStoreCreation = new InboundDetailsStore();
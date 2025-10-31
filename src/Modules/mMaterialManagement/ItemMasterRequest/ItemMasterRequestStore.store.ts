import { action, makeObservable, observable } from "mobx";
import {ItemMasterRequestService} from "./ItemMasterRequestService.service"

export class ItemMasterRequestStore extends ItemMasterRequestService {
    // [x: string]: any;
    constructor() {
        super();
        makeObservable(this);
    }

    @observable
    public BasicMaterialData:any=[];
    public BasicMaterailListTemp :any = [];
    @observable
    public SupplierDetailsList:any=[];
    public SupplierDetailsListTemp:any=[];
    @observable
    public UOMList: any = [];
    public UOMListTemp: any = [];
    @observable
    public InwardInspectionList:any=[];
    public InwardInspectionListTemp:any=[];
    @observable
    public MaterialReplenismentList:any=[];
    public MaterialReplenismentListTemp :any = [];
    @observable
    public BinReplenismentList:any=[];
    public BinReplenismentListTemp :any = [];
    @observable
    public AdditionalInformationData:any=[];
    public AdditionalInformationTemp :any = [];
    @observable
    public LoadCheckBoxesData :any = [];
    @observable
    public GetCheckBoxValuesTemp : any = [];
    public GetCheckBoxValuesData : any = [];
    @observable
    public UOMConverstion :any=[];
    @observable 
    public SupplierAttachments:any=[];
    @observable
    public ItemMasterAutoCompletes:any=[];

    @action('get Table Data Details')
    async getPageLoadDataStoreAutoCompletes(UoMEntityObject: any) {
         
        const res: any = await this.getMaterialParameterAutoCompleteService(UoMEntityObject);
        if(res.status === 200){
            this.ItemMasterAutoCompletes = JSON.parse(res.data.result);
        }
        
    }
 
    @action('get Table Data Details')
    async getPageLoadDataStore(UoMEntityObject: any) {
         
        this.BasicMaterailListTemp = [];
        this.AdditionalInformationTemp = [];
        this.GetCheckBoxValuesData = [];
        this.SupplierDetailsList = [];
        this.SupplierDetailsListTemp = [];
        this.UOMList = [];
        this.InwardInspectionListTemp = [];
        this.MaterialReplenismentListTemp = [];
        this.BinReplenismentListTemp = [];

        const res: any = await this.getMaterialParameterService(UoMEntityObject);
        var tempData = JSON.parse(res.data.result);
        if (res.status === 200) {
            this.BasicMaterailListTemp = tempData.Table;
            this.AdditionalInformationTemp = tempData.Table;
            this.GetCheckBoxValuesData = tempData.Table1;
            this.SupplierDetailsList = tempData.Table3;
            this.SupplierDetailsListTemp = tempData.Table3;
            this.UOMList = tempData.Table5;
            this.InwardInspectionListTemp = tempData.Table9;
            this.MaterialReplenismentListTemp = tempData.Table10;
            this.BinReplenismentListTemp = tempData.Table2;
        }
        return [ this.BasicMaterailListTemp[0], this.GetCheckBoxValuesData];
    }
    
    @action('clear store')
    async pageLoad(){
            this.BasicMaterailListTemp = [];
            this.AdditionalInformationTemp = [];
            this.GetCheckBoxValuesData = [];
            this.SupplierDetailsList = [];
            this.SupplierDetailsListTemp = [];
            this.UOMList = [];
            this.InwardInspectionListTemp = [];
            this.MaterialReplenismentListTemp = [];
            this.BinReplenismentListTemp = [];
    }
    @action('load check boxes Details')
    async LoadBasicMaterialCheckBoxDataStore(LoadCheckboxDataEntityObject:any){
        const res: any = await this.LoadBasicMaterialCheckBoxDataService(LoadCheckboxDataEntityObject);
        if (res.status === 200) {
            var LoadCheckBoxesData =  JSON.parse(res.data.result);
            return LoadCheckBoxesData
        }
    }

    @action('get basic SKU Details')
    async getBasicMaterialStore() {
         
        return [ this.BasicMaterailListTemp[0], this.GetCheckBoxValuesData];
    }

    @action('get Additional Information')
    async getAdditionalInformationStore() {
        return this.AdditionalInformationTemp[0];
    }



    @action('get Supplier Details panel ')
    getSupplierDetailsStore() {
        return this.BasicMaterailListTemp
    }


    @action('get Inward Inspection panel ')
    async getInwardInspectionStore() {
        this.InwardInspectionList = this.InwardInspectionListTemp;
    }

    @action('get Material Replenisment panel ')
    async getBinReplenismentStore() {
        this.BinReplenismentList = this.BinReplenismentListTemp;
    }

    @action('get Material Replenisment panel ')
    async getMaterialReplenismentStore() {
        this.MaterialReplenismentList = this.MaterialReplenismentListTemp;
    }
    
    @action('get Conversion data')
    async getConvertionStore(GetUOMConverstionEntityObject: any) {
        const res: any = await this.GetUOMConverstionService(GetUOMConverstionEntityObject);
        var getData = JSON.parse(res.data.entityObject.result);
        if (res.status === 200) {
            this.UOMConverstion = getData.Table[0].N;
            return this.UOMConverstion
        }
    }

    // @action('get Supplier Attachments')
    // async GetSupplierAttachmentStore(GetSupplierAttachmentEntityObject: any) {
    //    this.SupplierAttachments=[];
    //     const res: any = await this.GetSupplierAttachmentService(GetSupplierAttachmentEntityObject);
    //     var SupplierAttchmentData = JSON.parse(res.data.entityObject.result);
    //     if (res.status === 200) {
    //         this.SupplierAttachments = SupplierAttchmentData.Table;
    //         return this.SupplierAttachments;
    //     }
    // }
   
}

export const ItemMasterRequestStoreCreation = new ItemMasterRequestStore();
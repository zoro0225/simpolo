import 'antd/dist/antd.css';
import { Layout, Row, Col, Checkbox, Button, Select } from 'antd';
import { SearchOutlined, SaveOutlined, CheckOutlined, CloseOutlined } from '@ant-design/icons';
import { observer } from 'mobx-react';
import React from 'react';
import { ItemMasterRequestService } from './ItemMasterRequestService.service';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { DropdownService } from '../../../common/Services/MasterDataAutoComplete/DropdownService.service';
import { MaterialMasterService } from '../MaterialMasterList/MaterialMasterService.service';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import StickyText from '../../../common/StickyText/StickyText';
import { ItemMasterRequestStoreCreation } from './ItemMasterRequestStore.store';
import { IBasicMaterialDetails } from './IItemMasterUtils';
import { IKeyValueData } from '../MaterialMasterList/MaterialMasterUtils';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';

const { Content } = Layout;
const { Option } = Select

@observer
class BasicMaterialDetailsComponent extends React.Component<any, IBasicMaterialDetails> {
    DropdownServiceobj: DropdownService;
    MaterialMasterListObj: MaterialMasterService;
    ItemMasterRequestServiceObj: ItemMasterRequestService;
    UserInfo: UserInfoEntity;
    CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
    constructor(props: any) {
        super(props);
        this.DropdownServiceobj = new DropdownService();
        this.MaterialMasterListObj = new MaterialMasterService();
        this.ItemMasterRequestServiceObj = new ItemMasterRequestService();
        this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            AccountDropdownData: [],
            TenantDropdownData: [],
            MaterialGroupDrownData: [],
            MaterialTypeDrownData: [],
            StorageConditionDrownData: [],
            CatagoryDrownData: [],
            selectedKey: 0,
            sticky_show: false,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',
            AccountID: 0,
            Account: '',
            WarehouseID:0,
            TenantID: 0,
            TenantName: '',
            MGroupID: 0,
            MaterialGroup: '',
            MTypeID: 0,
            MTypeDesc: '',
            MultiPackage: -1,
            StorageConditionID: 0,
            StorageCondition: '',
            ProductCategoryID: 0,
            ProductCategory: '',
            Tenant: 0,
            MCode: '',
            MDescription: '',
            MinShelfLifeinDays: 0,
            TotalShelfLifeinDays: 0,
            MLength: 0,
            MHeight: 0,
            MWidth: 0,
            MWeight: 0,
            CapacityPerBin: 0,
            OEMPartNo: "0",
            MCodeAlternative1: '',
            MCodeAlternative2: '',
            ProductCategoryID1: "",
            MDescriptionLong: '',
            MaterialMasterID: this.props.MMID,
            ChechBoxDataValue: [],
            UserID: this.UserInfo.UserID,
            DrawType: "",
            SKUExistORNot: 0,
            Grossweight: 0,
            Unitofweight: "",
            Manufacturernumber: "",
            Plant: "",
            StorageLocation: "",
            Salesorganization: "",
            Distributionchannel: "",
            Taxcategory: "",
            Taxclassification: "",
            ZoneDropdownData: [],
            LocationZoneID: 0,
            LocationZoneCode: "",
            Size: "",
            Labor: ""
        }
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            AccountDropdownData: [],
            TenantDropdownData: [],
            MaterialGroupDrownData: [],
            MaterialTypeDrownData: [],
            StorageConditionDrownData: [],
            CatagoryDrownData: [],
        })
    }
    AccountAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ AccountID: 0, Account: '', TenantID: 0, TenantName: '',sticky_show: false });
        }
        this.ClearDropdownData();
        let AccountDropdownEntityObject: any = {
            AccountID: this.UserInfo.AccountID
        }
        const res: any = await this.CommonAutoCompleteServicesObj.getAccountDropdownService(AccountDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].AccountID, value: getData[i].Account })
            }
        }
        this.setState({ AccountDropdownData: tempData });
    }
    onSelectAccount = (data: IKeyValueData[]) => {
        this.setState({ AccountID: data[0].key, Account: data[0].value })
        this.ClearDropdownData();
    }
    TenantAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ TenantID: 0, TenantName: "", MGroupID: 0, MaterialGroup: "", MTypeID: 0, MTypeDesc: "", StorageConditionID: 0, StorageCondition: "" })
        }
        this.ClearDropdownData();
        let TenantDropdownEntityObject: any = {
            flag: 0,
            accountID: this.UserInfo.AccountID
        };
        const res: any = await this.CommonAutoCompleteServicesObj.getGetTenantDropdown_AccountService(TenantDropdownEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var tempData = [];
            if (getData.length) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].TenantID, value: getData[i].TenantName })
                }
                this.setState({ TenantDropdownData: tempData });
            }
            else {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.No_Data_Found'));
            }
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        }
    }
    onSelectTenant = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantName: data[0].value })
        this.ClearDropdownData();
    }
    MaterialGroupAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ MGroupID: 0, MaterialGroup: "" })
        }

        this.ClearDropdownData();
        if (this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.Please_Select_Account'));
            return false;
        }
        let CheckSKUEntityObject = {
            "tenantID": this.state.TenantID,
            "mCode": this.state.MCode
        }
        const temp: any = await this.ItemMasterRequestServiceObj.CheckSKUExistOrNotervice(CheckSKUEntityObject);
        
        this.setState({ SKUExistORNot : Number(temp.data.result)})
        let MaterialGroupDataEntityObject = {
            prefix: prefix,
            TenantID: this.state.TenantID
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetMGroupDropdownService(MaterialGroupDataEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var tempData = [];
            if (getData.length) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].MGroupID, value: getData[i].MaterialGroup })
                }
                this.setState({ MaterialGroupDrownData: tempData });
            }
            else {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.No_Data_Found'));
            }
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        }
    }
    onSelectMaterialGroup = (data: IKeyValueData[]) => {
        this.setState({ MGroupID: data[0].key, MaterialGroup: data[0].value })
        this.ClearDropdownData();
    }
    MaterialTypeAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ MTypeID: 0, MTypeDesc: "" })
        }
        this.ClearDropdownData();
        if (this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        let MaterialTypeDataEntityObject = {
            accountID: this.UserInfo.AccountID,
            tenantID: this.UserInfo.TenantID
        }
        const res: any = await this.ItemMasterRequestServiceObj.getMaterialParameterAutoCompleteService(MaterialTypeDataEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var tempData = [];
            if (getData.Table.length) {
                for (var i = 0; i < getData.Table.length; i++) {
                    tempData.push({ key: getData.Table[i].MTypeID, value: getData.Table[i].MTypeDesc })
                }
                this.setState({ MaterialTypeDrownData: tempData });
            }
            else {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.No_Data_Found'));
            }
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        }
    }
    onSelectMaterialType = (data: IKeyValueData[]) => {
        this.setState({ MTypeID: data[0].key, MTypeDesc: data[0].value })
        this.ClearDropdownData();
    }
    StorageConditionAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ StorageConditionID: 0, StorageCondition: "" })
        }
        this.ClearDropdownData();
        if (this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        let StorageConditionEntityObject = {
            accountID: this.UserInfo.AccountID,
            tenantID: this.UserInfo.TenantID
        }
        const res: any = await this.ItemMasterRequestServiceObj.getMaterialParameterAutoCompleteService(StorageConditionEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var tempData = [];
            if (getData.Table1.length) {
                for (var i = 0; i < getData.Table1.length; i++) {
                    tempData.push({ key: getData.Table1[i].StorageConditionID, value: getData.Table1[i].StorageCondition })
                }
                this.setState({ StorageConditionDrownData: tempData });
            }
            else {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.No_Data_Found'));
            }
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        }
    }
    onSelectStorageCondition = (data: IKeyValueData[]) => {
        this.setState({ StorageConditionID: data[0].key, StorageCondition: data[0].value })
        this.ClearDropdownData();
    }
    CategoryAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ ProductCategoryID: 0, ProductCategory: "" })
        }
        this.ClearDropdownData();
        let CategoryEntityObject = {
            prefix: prefix,
            TenantID: this.state.TenantID,
            LoginAccountId: this.UserInfo.AccountID,
            LoginUserId: this.UserInfo.UserID,
            LoginTanentId: this.UserInfo.TenantID
        }
        const res: any = await this.MaterialMasterListObj.getCategoryService(CategoryEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.entityObject.result);
            var tempData = [];
            if (getData.length) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].ProductCategoryID, value: getData[i].ProductCategory })
                }
                this.setState({ CatagoryDrownData: tempData });
            }
            else {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.No_Data_Found'));
            }
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        }
    }
    onSelectCategory = (data: IKeyValueData[]) => {
        this.setState({ ProductCategoryID: data[0].key, ProductCategory: data[0].value })
        this.ClearDropdownData();
    }

    getDataFromSticky(show: boolean) {
        this.setState({ sticky_show: show })
    }
    stickyText(show: boolean, type: string, title: string, message: string) {
        this.setState({
            sticky_show: show,
            sticky_type: type,
            sticky_title: title,
            sticky_message: message
        })
        return false;
    }
    MultiPackage = (e: any) => {

        var val = Number(e);
        this.setState({ MultiPackage: val, sticky_show: false })
    }
    async SaveUpdateBasicMaterailsData() {
        var MaterialMasterID = this.props.MMID;
        const { AdditionalInformationTemp } = ItemMasterRequestStoreCreation
        if (isNaN(this.props.MMID)) {
            MaterialMasterID = 0;
        }
        if (this.state.AccountID === undefined || this.state.AccountID === null || this.state.AccountID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.Please_Select_Account'));
            return false;
        }
        if (this.state.TenantID === undefined || this.state.TenantID === null || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        if (this.state.MCode === undefined || this.state.MCode === null || this.state.MCode === '') {
            this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.Please_Enter_SKU'));
            return false;
        }
        // else {
        //     var PartNumber = this.state.MCode;
        //     // var resultPartNumberAT = PartNumber.indexOf('&');
        //     var resultPartNumberHash = PartNumber.indexOf('#');
        //     var resultPartNumberDollor = PartNumber.indexOf('$');
        //     var resultPartNumberStrar = PartNumber.indexOf('*');
        //     if (/*resultPartNumberAT >= 0 || */resultPartNumberHash >= 0 || resultPartNumberDollor >= 0 || resultPartNumberStrar >= 0) {
        //         this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.Contains_special_character_in_SKU'));
        //         return false;
        //     }
        // }
        else {
            var PartNumber = this.state.MCode;
            var regex = /[%\[\]'";^~]/;
            if (regex.test(PartNumber)) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.Contains_special_character_in_SKU'));
                return false;
            }
        }
        if (this.state.MGroupID === undefined || this.state.MGroupID === null || this.state.MGroupID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.Please_select_Material_Group'));
            return false;
        }
        if (this.state.MDescription === undefined || this.state.MDescription === null || this.state.MDescription === '') {
            this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.Please_Enter_SKU_Description'));
            return false;
        }
        if (this.state.MTypeID === undefined || this.state.MTypeID === null || this.state.MTypeID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.Please_Select_Material_Type'));
            return false;
        }
        if (this.state.StorageConditionID === undefined || this.state.StorageConditionID === null || this.state.StorageConditionID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.Please_Select_Storag_Condition'));
            return false;
        }
        if (this.state.MinShelfLifeinDays > 0) {
            if (this.state.ChechBoxDataValue[0].IsActive === false || this.state.ChechBoxDataValue[0].IsActive === null || this.state.ChechBoxDataValue[0].IsActive === undefined || this.state.ChechBoxDataValue[0].IsActive === 0) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.Please_check_Mfg_Date'));
                return false;
            }
        }
        // if ([this.state.MWeight, this.state.MLength, this.state.MHeight, this.state.MWidth, this.state.CapacityPerBin, this.state.Grossweight].some(val => !val || val <= 0)) {
        //     this.stickyText(true, 'warning', 'Warning', "Please enter dimensions more than zero");
        //     return false;
        // }
        let SaveUpdateBasicMaterialDetailsEntityObject = {
            xmlData: {
                accountID: this.state.AccountID,
                tenant: this.state.Tenant,
                mcode: this.state.MCode.trim(),
                mGroupID: this.state.MGroupID,
                mDescription: this.state.MDescription.trim(),
                mDrawType: this.state.DrawType,
                mop: "",
                mTypeID: this.state.MTypeID,
                storageConditionID: this.state.StorageConditionID,
                minShelfLifeinDays: this.state.MinShelfLifeinDays === null ? 0 : this.state.MinShelfLifeinDays,
                totalShelfLifeinDays: this.state.TotalShelfLifeinDays === null ? 0 : this.state.TotalShelfLifeinDays,
                mLength: this.state.MLength === null ? 0 : this.state.MLength,
                mHeight: this.state.MHeight === null ? 0 : this.state.MHeight,
                mWidth: this.state.MWidth === null ? 0 : this.state.MWidth,
                mWeight: this.state.MWeight === null ? 0 : this.state.MWeight,
                GrossWeight: this.state.Grossweight === null ? 0 : this.state.Grossweight,
                UnitOfWeight: this.state.Unitofweight === null ? "" : this.state.Unitofweight,
                capacityPerBin: this.state.CapacityPerBin === null || this.state.CapacityPerBin === undefined ? 0 : this.state.CapacityPerBin,
                productCategoryID: this.state.ProductCategoryID === null ? 0 : this.state.ProductCategoryID,
                oemPartNo: this.state.OEMPartNo === null ? "0" : this.state.OEMPartNo,
                mCodeAlternative1: this.state.MCodeAlternative1 === null ? '' : this.state.MCodeAlternative1,
                mCodeAlternative2: this.state.MCodeAlternative2 === null ? '' : this.state.MCodeAlternative2,
                productCategoryID1: this.state.ProductCategoryID1 === null ? "" : this.state.ProductCategoryID1,
                mDescriptionLong: this.state.MDescriptionLong === null ? '' : this.state.MDescriptionLong,
                materialMasterID: MaterialMasterID,
                manufacturernumber: this.state.Manufacturernumber,
                plant: this.state.Plant,
                storageLocation: this.state.StorageLocation,
                salesorganization: this.state.Salesorganization,
                distributionchannel: this.state.Distributionchannel === "0" ? "" : this.state.Distributionchannel,
                taxcategory: this.state.Taxcategory,
                taxclassification: this.state.Taxclassification === "0" ? "" : this.state.Taxclassification,
                zoneID: AdditionalInformationTemp[0]?.LocationZoneID?.toString()
            },
            loggedInUserID: this.state.UserID,
            accountID: this.state.AccountID,
            tenantID: this.state.TenantID,
            materialMasterID: MaterialMasterID,
            mcode: this.state.MCode.trim(),
        }
        var copy = this.props.copy;
        var res: any = [];
        if (copy === 'copy') {
            res = await this.ItemMasterRequestServiceObj.SaveUpdateCopyMaterialDetailsService(SaveUpdateBasicMaterialDetailsEntityObject);
        }
        else {
            res = await this.ItemMasterRequestServiceObj.SaveUpdateBasicMaterialDetailsService(SaveUpdateBasicMaterialDetailsEntityObject);
        }
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var ID = getData;
            if (ID === -1) {
                this.stickyText(true, 'error', 'Error', this.props.t('EditItemMasterRequest_StickyMsg.Item_Code_SKU_Already_Exists'));
            }
            else if (ID > 0) {
                this.stickyText(true, 'success', 'Success', this.props.MMID ? this.props.t('EditItemMasterRequest_StickyMsg.Item_Details_Updated_Successfully') : this.props.t('EditItemMasterRequest_StickyMsg.Item_Details_Created_Successfully'));
                this.setState({ MaterialMasterID: getData });
                this.UpdateChechBoxData();
                setTimeout(() => {
                    this.props.MMID ?
                        this.componentDidMount()
                        :
                        this.props.Location.history.push(`${`/MasterData/EditItemMasterRequest`}/${getData}/${this.state.TenantID}`)
                }, 2000);
            }
            // else if (ID === 3) {
            //     this.stickyText(true, 'success', 'Success', this.props.t('EditItemMasterRequest_StickyMsg.Item_Details_Updated_Successfully'));
            //     this.setState({ MaterialMasterID: getData });
            //     setTimeout(() => {
            //         this.componentDidMount();
            //     }, 3000);
            // }
            else if (ID === 4) {
                this.stickyText(true, 'error', 'Error', this.props.t('EditItemMasterRequest_StickyMsg.Material_is_already_mapped_to_PO_cannot_edit'));
             }
            else {
                this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
            }
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        }
    }
    UpdateChechBoxData() {
        let DataJSON:any = [];
        this.state.ChechBoxDataValue.forEach((element:any) => {
            DataJSON.push({
                "IsRequired": element.IsRequired,
                "IsActive": element.IsActive,
                "IsDeleted": element.IsDeleted,
                "MaterialMasterID": this.state.MaterialMasterID,
                "MaterialStorageParameterID": element.MaterialStorageParameterID,
                "MaterialMaster_MaterialStorageParameterID": element.MaterialMaster_MaterialStorageParameterID
            })
        });
        let SaveUpdateCheckBoxEntityObject = {
            data: DataJSON,
            userID: this.state.UserID,
        }
        const res: any = this.ItemMasterRequestServiceObj.SaveUpdateCheckBoxService(SaveUpdateCheckBoxEntityObject);
        if (res.status === 200) {

        }
    }
    public handleChange = (e: any) => {
        var input = e.target.value.replace(/ +/g, ' ');
        const { name } = e.target;
        if (input === ' ') {
            input = '';
        }
        if (name === "MinShelfLifeinDays" || name === "TotalShelfLifeinDays" ) {
            if (input === "" || input === "0") {
                this.setState({ ...this.state, [name]: 0, sticky_show: false });
            }
            else {
                const re = /^([1-9][0-9]*)$/;
                if (re.test(input)) {
                    this.setState({ ...this.state, [name]: input, sticky_show: false });
                }
            }
        }
        else if (["MWeight", "MLength", "MHeight", "MWidth", "CapacityPerBin", "Grossweight"].includes(e.target.name)) {
            if (input === "") {
                this.setState({ ...this.state, [name]: 0, sticky_show: false });
            }
            else {
                const re = /^0(\.\d{0,4})?$|^[1-9]\d{0,9}(\.\d{0,4})?$/;
                if (re.test(input)) {
                    this.setState({ ...this.state, [name]: input, sticky_show: false });
                }
            }
        }
        else {
            this.setState({ ...this.state, [name]: input, sticky_show: false })
        }
    }
    public handleChange1 = (e: any, record: any) => {
        var index = this.state.ChechBoxDataValue.findIndex((item: any) => item.MaterialStorageParameterID === record.MaterialStorageParameterID);
        var ChechBoxDataValueArray = this.state.ChechBoxDataValue
        if (e.target.checked) {
            ChechBoxDataValueArray[index].IsRequired = 1;
            ChechBoxDataValueArray[index].IsActive = 1;
            ChechBoxDataValueArray[index].IsDeleted = 0;
            this.setState({ ...ChechBoxDataValueArray })
        }
        else {
            ChechBoxDataValueArray[index].IsRequired = 0;
            ChechBoxDataValueArray[index].IsActive = 0;
            ChechBoxDataValueArray[index].IsDeleted = 1;
            this.setState({ ...ChechBoxDataValueArray })
        }
        this.setState({ sticky_show: false })
        this.forceUpdate();
    }
    componentDidMount = async () => {
        let BasicMaterialData: any = [[],[]];
        if (this.props.MMID) {
            let ItemMasterRequestEntityObject = {
                accountID_New: this.UserInfo.AccountID,
                materialMasterID: this.props.MMID,
                tenantid: Number(this.props.Location.match.params.TenantID) || 0
            };
            BasicMaterialData = await ItemMasterRequestStoreCreation.getPageLoadDataStore(ItemMasterRequestEntityObject);
            if (BasicMaterialData[0] === undefined || BasicMaterialData[0] === null) {
                LoginStoreCreation.ErrorURL(true)
            }
            else {
                this.setState({ ...BasicMaterialData[0], MTypeDesc: BasicMaterialData[0].MaterialType,  sticky_show: false });
            }
        }
        else {
            ItemMasterRequestStoreCreation.pageLoad();
        }
        setTimeout(async () => {
            var MMID = this.props.MMID
            if (isNaN(this.props.MMID)) {
                MMID = 0
            }
            let LoadCheckboxDataEntityObject = {
                accountID: this.UserInfo.AccountID,
                tenantID: Number(this.props.Location.match.params.TenantID) || 0
            }
            const res: any = await this.ItemMasterRequestServiceObj.getMaterialParameterAutoCompleteService(LoadCheckboxDataEntityObject);
            var ChechBoxDataValuetemp = JSON.parse(res.data.result);
            var data = ChechBoxDataValuetemp.Table11;
            var selectedData = BasicMaterialData[1];
            if (data.length) {
                for(let i =0; i < data.length; i++) {
                        var index = selectedData.findIndex((item: any) => item.MaterialStorageParameterID === data[i].MaterialStorageParameterID);
                        if(index > -1){
                            data[i].IsActive = 1;
                            data[i].IsRequired = 1;
                            data[i].IsDeleted = 0;
                            data[i].MaterialMaster_MaterialStorageParameterID = selectedData[index].MaterialMaster_MaterialStorageParameterID
                        }
                        else {
                            data[i].IsActive = 0;
                            data[i].IsRequired = 0;
                            data[i].IsDeleted = 1;
                            data[i].MaterialMaster_MaterialStorageParameterID = 0
                        }
                }
                this.setState({ ChechBoxDataValue: data, sticky_show: false });
            }
            var copy = this.props.copy;
            if (copy !== undefined) {
                if (copy !== 'copy') {
                    LoginStoreCreation.ErrorURL(true)
                }
                else {
                    this.setState({ MaterialMasterID: 0, MCode: "", sticky_show: false })
                }
            }
        }, 500)
    }

    public render() {
        const { t } = this.props;
        return (
            <div>
                <Content>
                    <div>
                        <>
                            {
                                this.state.sticky_show ?
                                    <StickyText
                                        display={this.state.sticky_show}
                                        sticky_type={this.state.sticky_type}
                                        sticky_title={this.state.sticky_title}
                                        sticky_message={this.state.sticky_message}
                                        sendData={this.getDataFromSticky}
                                        key={this.state.sticky_title}
                                    />
                                    :
                                    <></>
                            }
                        </>
                        <Row gutter={16}>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <Autocomplete
                                        options={this.state.AccountDropdownData}
                                        onValueSelect={this.onSelectAccount}
                                        defaultValue={this.state.Account}
                                        AutocompleteOnChange={this.AccountAutoComplete}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        key={this.state.Account}
                                        label={t('SupplierList.Account')}
                                        disabled
                                    />
                                    <SearchOutlined className="Icon_Align" />
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <Autocomplete
                                        options={this.state.TenantDropdownData}
                                        defaultValue={this.state.TenantName}
                                        onValueSelect={this.onSelectTenant}
                                        AutocompleteOnChange={this.TenantAutoComplete}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        key={this.state.TenantName}
                                        label={t('EditItemMasterRequest.Tenant_Name')}
                                        disabled
                                    />
                                    <SearchOutlined className="Icon_Align" />
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <input type="text" required autoComplete="off"
                                        name="MCode"
                                        maxLength={40}
                                        onChange={this.handleChange}
                                        value={this.state.MCode}
                                        // disabled
                                    />
                                    <label>{t('EditItemMasterRequest.SKU')}</label>
                                    {this.state.SKUExistORNot === 1 ?
                                        <CloseOutlined className="Icon_Align" style={{ color: 'red', fontWeight: 'bolder' }}/>
                                        : this.state.SKUExistORNot === -1 ? <CheckOutlined className="Icon_Align" style={{ color: 'green', fontWeight: 'bolder' }} /> : <></> 
                                        }
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <Autocomplete
                                        options={this.state.MaterialGroupDrownData}
                                        onValueSelect={this.onSelectMaterialGroup}
                                        defaultValue={this.state.MaterialGroup}
                                        AutocompleteOnChange={this.MaterialGroupAutoComplete}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        key={this.state.MaterialGroup}
                                        label={t('EditItemMasterRequest.Material_Group')}
                                        disabled
                                    />
                                    <SearchOutlined className="Icon_Align" />
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <input type="text" required autoComplete="off"
                                        name="MDescription"
                                        onChange={this.handleChange}
                                        maxLength={100}
                                        value={this.state.MDescription}
                                    />
                                    <label>{t('EditItemMasterRequest.SKU_Description_Short')}</label>
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <input type="text" required autoComplete="off"
                                        name="Labor"
                                        onChange={this.handleChange}
                                        maxLength={100}
                                        value={this.state.Labor}
                                        disabled
                                    />
                                    <label>Labor</label>
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <input type="text" required autoComplete="off"
                                        name="Size"
                                        onChange={this.handleChange}
                                        maxLength={100}
                                        value={this.state.Size}
                                        disabled
                                    />
                                    <label>Size</label>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <input type="text" required autoComplete="off"
                                        name="DrawType"
                                        onChange={this.handleChange}
                                        maxLength={100}
                                        value={this.state.DrawType}
                                    />
                                    <label>{t('EditItemMasterRequest.DrawType')}</label>
                                </div>
                            </Col>
                        </Row>
                        <Row gutter={16} className='MTypeCard'>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <Autocomplete
                                        options={this.state.MaterialTypeDrownData}
                                        defaultValue={this.state.MTypeDesc}
                                        onValueSelect={this.onSelectMaterialType}
                                        AutocompleteOnChange={this.MaterialTypeAutoComplete}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        key={this.state.MTypeDesc}
                                        label={t('EditItemMasterRequest.Material_Type')}
                                        disabled
                                    />
                                    <SearchOutlined className="Icon_Align" />
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            {/* <Col className="gutter-row" span={3}>
                                <div className="divFlex" id='divFlex'>
                                    <Select
                                        showSearch
                                        style={{ fontSize: 11 }}
                                        placeholder="Select"
                                        optionFilterProp="children"
                                        value={this.state.MultiPackage === -1 ? t('EditItemMasterRequest.Select') : this.state.MultiPackage === 1 ? t('EditItemMasterRequest.Yes') : t('EditItemMasterRequest.No')}
                                        onSelect={(event: any) => this.MultiPackage(event)}
                                        options={[
                                            {
                                                value: '-1',
                                                label: t('EditItemMasterRequest.Select')
                                            },
                                            {
                                                value: '1',
                                                label: t('EditItemMasterRequest.Yes')
                                            },
                                            {
                                                value: '0',
                                                label: t('EditItemMasterRequest.No')
                                            }
                                        ]}
                                        getPopupContainer={(trigger: any) => trigger.parentElement}
                                    />
                                    <label style={{ top: '-25px' }} >{t('EditItemMasterRequest.Multi_Package')}</label>
                                    <span className="required-label"></span>
                                </div>
                            </Col> */}


                            <Col className="gutter-row" span={15}>
                                {
                                    this.state.ChechBoxDataValue.length ? this.state.ChechBoxDataValue.map((item: any) =>
                                        <label style={{ 'paddingRight': '20px' }}>
                                            <Checkbox
                                                key={this.state.ChechBoxDataValue.ParameterName}
                                                checked={(item.IsActive === true || item.IsActive === 1) ? true : false}
                                                onChange={(event) => this.handleChange1(event, item)}
                                                type="checkbox"
                                                name={this.state.ChechBoxDataValue.ParameterName}
                                                style={{ 'paddingRight': '5px' }}
                                            />
                                            {item.ParameterName}
                                        </label>
                                    )
                                        : null
                                }
                            </Col>
                        </Row>
                        <Row gutter={16}>
                            <Col span={10} className="pl-0">
                                <fieldset className="field">
                                    <legend className="legend_style">{t('EditItemMasterRequest.Storage_Condition')}</legend>
                                    <Row gutter={16}>
                                        <Col className="gutter-row" span={24}>
                                            <div className="divFlex">
                                                <Autocomplete
                                                    options={this.state.StorageConditionDrownData}
                                                    onValueSelect={this.onSelectStorageCondition}
                                                    defaultValue={this.state.StorageCondition}
                                                    AutocompleteOnChange={this.StorageConditionAutoComplete}
                                                    aPICallRequired={true}
                                                    PrefixMinLenght={0}
                                                    key={this.state.StorageCondition}
                                                    label={t('EditItemMasterRequest.Storage_Condition')}
                                                    disabled
                                                />
                                                <SearchOutlined className="Icon_Align" />
                                                <span className="required-label"></span>
                                            </div>
                                        </Col>
                                    </Row>
                                    <Row gutter={16}>
                                        <Col className="gutter-row" span={24}>
                                            <div className="divFlex">
                                                <input type="text" required autoComplete="off"
                                                    name="MinShelfLifeinDays"
                                                    onChange={this.handleChange}
                                                    maxLength={4}
                                                    value={this.state.MinShelfLifeinDays !== 0 ? this.state.MinShelfLifeinDays : ''}
                                                />
                                                <label>{t('EditItemMasterRequest.Min_Self_Life_Days')}</label>
                                            </div>
                                        </Col>
                                    </Row>
                                    <Row gutter={16}>
                                        <Col className="gutter-row" span={24}>
                                            <div className="divFlex">
                                                <input type="text" required autoComplete="off"
                                                    name="TotalShelfLifeinDays"
                                                    onChange={this.handleChange}
                                                    maxLength={4}
                                                    value={this.state.TotalShelfLifeinDays !== 0 ? this.state.TotalShelfLifeinDays : ''}
                                                />
                                                <label>{t('EditItemMasterRequest.Total_Self_Life_Days')}</label>
                                            </div>
                                        </Col>
                                    </Row>
                                </fieldset>
                            </Col>
                            <Col span={14} className="pr-4">
                                <fieldset className="field">
                                    <legend className="legend_style">{t('EditItemMasterRequest.Dimensions')}</legend>
                                    <Row gutter={16}>
                                        <Col className="gutter-row" span={12}>
                                            <div className="divFlex">
                                                <input type="text" required autoComplete="off"
                                                    name="MLength"
                                                    maxLength={15}
                                                    onChange={this.handleChange}
                                                    value={this.state.MLength !== 0 ? this.state.MLength : ''}
                                                />
                                                <label>{t('EditItemMasterRequest.Length_cm')}</label>
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={12}>
                                            <div className="divFlex">
                                                <input type="text" required autoComplete="off"
                                                    name="MHeight"
                                                    maxLength={15}
                                                    onChange={this.handleChange}
                                                    value={this.state.MHeight !== 0 ? this.state.MHeight : ''}
                                                />
                                                <label>{t('EditItemMasterRequest.Height_cm')}</label>
                                            </div>
                                        </Col>
                                    </Row>
                                    <Row gutter={16}>
                                        <Col className="gutter-row" span={12}>
                                            <div className="divFlex">
                                                <input type="text" required autoComplete="off"
                                                    name="MWidth"
                                                    maxLength={15}
                                                    onChange={this.handleChange}
                                                    value={this.state.MWidth !== 0 ? this.state.MWidth : ''}
                                                />
                                                <label>{t('EditItemMasterRequest.Width_cm')}</label>
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={12}>
                                            <div className="divFlex">
                                                <input type="text" required autoComplete="off"
                                                    name="CapacityPerBin"
                                                    maxLength={15}
                                                    onChange={this.handleChange}
                                                    value={this.state.CapacityPerBin !== 0 ? this.state.CapacityPerBin : ''}
                                                />
                                                <label>{t('EditItemMasterRequest.Capacity_per_Bin')}</label>
                                            </div>
                                        </Col>
                                    </Row>
                                    <Row gutter={14}>
                                        <Col className="gutter-row" span={8}>
                                            <div className="divFlex">
                                                <input type="text" required autoComplete="off"
                                                    name="MWeight"
                                                    maxLength={15}
                                                    onChange={this.handleChange}
                                                    value={this.state?.MWeight !== 0 ? this.state?.MWeight : ''}
                                                />
                                                <label>Net Weight</label>
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={8}>
                                            <div className="divFlex">
                                                <input type="text" required autoComplete="off"
                                                    name="Grossweight"
                                                    maxLength={15}
                                                    onChange={this.handleChange}
                                                    value={this.state?.Grossweight !== 0 ? this.state?.Grossweight : ''}
                                                />
                                                <label>Gross Weight</label>
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={8}>
                                            <div className="divFlex">
                                                <input type="text" required autoComplete="off"
                                                    name="Unitofweight"
                                                    maxLength={10}
                                                    onChange={this.handleChange}
                                                    value={this.state?.Unitofweight}
                                                />
                                                <label>Unit of weight</label>
                                            </div>
                                        </Col>
                                    </Row>
                                </fieldset>
                            </Col>
                        </Row>
                        <Row gutter={16}>
                            <Col className="gutter-row" span={21}>
                            </Col>
                            {
                                this.props.MMID === 0 ?
                                    <Col className="gutter-row button-alignment IsButtonRequired" span={3}>
                                        <Button key="save" onClick={() => this.SaveUpdateBasicMaterailsData()}>{t('EditItemMasterRequest.Save')} <SaveOutlined /></Button>
                                    </Col>
                                    :
                                    <Col className="gutter-row button-alignment IsButtonRequired" span={3}>
                                        <Button key="save" onClick={() => this.SaveUpdateBasicMaterailsData()}>{t('EditItemMasterRequest.Update')} <SaveOutlined /></Button>
                                    </Col>
                            }
                        </Row>
                    </div>
                </Content>
            </div>
        );
    }
}
export default withTranslation()(BasicMaterialDetailsComponent)
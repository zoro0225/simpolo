import React from 'react'
import Image from '../../../Assets/Images/RackingSystem.webp'
import { Layout, Row, Col, Button, Tooltip, Select, Modal, Checkbox, Card } from 'antd';
import {
    IItemData,
    IColumnList,
    ILevelList,
    IbinList,
    IRackData,
    GetSingleBinDetailsEntityObject,
    SinglePrintEntityObject,
    GetColumnAndLevelbulkEntityObject,
    WarehousesEntityObject,
    BinPrintEntityObject
} from './LocationManagerUtils'
import Activelocation from '../../../Assets/Images/checkmark-circle_active.svg';
import Inactivelocation from '../../../Assets/Images/checkmark-circle_inactive.svg';
import openBoxFilledActive from '../../../Assets/Images/open-box-filled-active.png';
import openBoxFilledInActive from '../../../Assets/Images/open_box_filled_inactive.png';
import doNotDropActive from '../../../Assets/Images/do-not-drop-filled-active.png';
import doNotDropInActive from '../../../Assets/Images/do_not_drop_filled_inactive.png';
import ExerciseInActive from '../../../Assets/Images/exercise_filled_inactive.png';
import ExerciseActive from '../../../Assets/Images/exercise-filled-active.png';
import {
    AimOutlined, DiffOutlined,
    DeleteOutlined,
    EditOutlined,
    FormOutlined,
    MoreOutlined,
    SearchOutlined,
    PrinterFilled, ClearOutlined, CloseOutlined, SaveOutlined
} from '@ant-design/icons';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { DropdownService } from '../../../common/Services/MasterDataAutoComplete/DropdownService.service';
import { IKeyValueData } from '../CustomerList/CustomerListUtils';
import { LocationsList } from './LocationManagerStore.store';
import { observer } from 'mobx-react';
import StickyText from '../../../common/StickyText/StickyText';
import { GetLocations } from './LocationManagerService.service';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import Bincomponent from './BinComponent';
import DeleteConfirmationComponent from '../../../common/DeleteConfirmationComponent/DeleteConfirmationComponent';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
// function onChange(pagination: any, filters: any, sorter: any, extra: any) {
//     //console.log('params', pagination, filters, sorter, extra);
// }
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import { LoadPrintScript } from './../../../common/PrintService/PrintService';
const { Content } = Layout;
const { Option } = Select
// function handleChange(value: any) {
//     //console.log(`selected ${value}`);
// }

declare global {
    interface Window {
        printLables(cmds: string): void;
        getPrintersListManually(): void;
    }
}
@observer
class LocationManager extends React.Component<any, IRackData, IItemData> {
    ItemsList: any = [];
    DropdownServiceobj: DropdownService;
    CommonAutoCompleteServicesobj: CommonAutoCompleteServices;
    ZonesListEntityObject: any = [];
    GetWarehouseZoneEntityObject: any = [];
    GetLocationsEntityObject: any = [];
    GetTenentDataByCategoryEntityObject: any = [];
    GetRackListEntityObject: any = [];
    GetLevelListEntityObject: any = [];
    GetColumnListEntityObject: any = [];
    GetBinListEntityObject: any = [];
    GetTenantListEntityObject: any = [];
    GetSuppliersListEntityObject: any = [];
    DeleteLocationsEntityObject: any = [];
    GetSingleBinDetailsEntityObject: any = [];
    UpdateLocationDetailsBulkEntityObject: any = [];
    GetRacksbulkEntityObject: any = [];
    table: any = [];
    data: any;
    LableDropdownEntityObject: any = [];
    UserInfo: UserInfoEntity;
    LocationManagerobj: GetLocations;
    constructor(props: any) {
        super(props);
        this.ActiveLocation = this.ActiveLocation.bind(this);
        this.QuarantineLocation = this.QuarantineLocation.bind(this);
        this.AllowMixedMaterial = this.AllowMixedMaterial.bind(this);
        this.FastMovingLocation = this.FastMovingLocation.bind(this);
        this.DropdownServiceobj = new DropdownService();
        this.LocationManagerobj = new GetLocations();
        this.CommonAutoCompleteServicesobj = new CommonAutoCompleteServices();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            show: false,
            RackID: 0,
            ItemsList: [],
            dropdownData: [],
            WareHouseID: 0,
            WHCode: '',
            LocationZoneID: 0,
            LocationZoneCode: '',
            MaterialMasterID: 0,
            CompanyName: '',
            Account: '',
            RackName: '',
            ColumnList: [],
            ColumnName: '',
            LevelList: [],
            LevelName: '',
            binList: [],
            BinName: 0,
            FullLocation: '',
            DisplayCode:"",
            IsActive: 0,
            IsFastMoving: false,
            IsMixedMaterialOK: 0,
            IsQuarantine: 0,
            LocationID: '',
            MCode: '',
            Status: 0,
            Suppliers: '',
            Tenant: '',
            TenantID: 0,
            Zone: '',
            binRepdata: '',
            bindata: '',
            CTypeID: 0,
            PTypeID: 0,
            LTypeID: 0,
            LocationTypeID: 0,
            From_Rack: '',
            From_Level: '',
            From_Column: 0,
            From_Bin: 0,
            To_Rack: '',
            To_Level: '',
            To_Column: 0,
            To_Bin: 0,
            To_WidthCm: 0,
            To_Height: 0,
            To_Length: 0,
            To_MaxWt: 0,
            visible: false,
            visibleModify: false,
            visibleBulkModify: false,
            visibleBulkPrint: false,
            GetBinDataByBinID: 0,
            ID: 0,
            Value: "",
            ValueFR: '',
            ValueTR: '',
            ValueFL: '',
            ValueTL: '',
            VALUE1: '',
            ValueTB: '',
            ValueFB: '',
            ValueFC: '',
            ValueTC: '',
            WidthCm: 0,
            SupplierID: 0,
            Supplier: '',
            Height: 0,
            Length: 0,
            MaxWt: 0,
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            LocationIDs: '',
            LocationIDsArray: [],
            Rack: "",
            Column1: '',
            Level1: '',
            SelectedBinID: 0,
            SelectedBinIDArray: [],
            SelectedBinIDs: '',
            Bin_MaxWt: 0,
            Bin_Height: 0,
            Bin_Length: 0,
            Bin_Width: 0,
            Bin_LocationID: 0,
            Bin_IsMixedMaterialOK: 0,
            Bin_IsActive: 0,
            Bin_IsQuarantine: 0,
            Bin_IsFastMoving: false,
            Bin_TenantID: '',
            Bin_TenantName: '',
            Bin_LocationTypeID: 0,
            Bin_SupplierName: '',
            Bin_MCode: '',
            Bin_SupplierID: 0,
            Bin_FixedMaterialMasterID: 0,
            Bin_SupplierList: '',
            Bin_Location: '',

            ///////
            FromRackID: 0,
            FromRackValue: "",
            ToRackID: 0,
            ToRackValue: "",

            FromLevelID: 0,
            FromLevelValue: "",
            ToLevelID: 0,
            ToLevelValue: "",

            FromColumnID: 0,
            FromColumnValue: "",
            ToColumnID: 0,
            ToColumnValue: "",

            FromBinID: 0,
            FromBinValue: "",
            ToBinID: 0,
            ToBinValue: "",
            btn_class: "",
            blue: false,
            ActiveQuarantineMaterial: false,
            ActiveLocationMaterial: true,
            ActiveMixedMaterial: true,
            ActiveFastMove: false,
            SelectLocationType: `${this.props.t('LocationManger.Select_Location_Type')}`,
            BulkShowError: false,
            DeleteConfirmationShow: false,
            DeleteMessage: "",
            DeleteMessageTitle: '',

            BinPrint: '',

            SelectedBinFullLocation: '',
            SelectedBinDisplayFullLocation:"",
            SElectedBinFullLocationArray: [],
            SElectedDisplayFullLocationArray: [],
            SelectedBinCodeArrayIDs: '',
            SelectedBinDispalyCodeArrayIDs:'',
            SelectedDisplayArrayIDs: '',
            WarehouseDropdownData: [],
            ZoneDropdownData: [],
            TenantDropdownData: [],
            PartNumberDropdownData: [],

            FromRackDropdownData: [],
            FromLevelDropdownData: [],
            FromColumnDropdownData: [],
            FromBinDropdownData: [],
            ToRackDropdownData: [],
            ToLevelDropdownData: [],
            ToColumnDropdownData: [],
            ToBinDropdownData: [],
            CNL_TenantDropdownData: [],
            CNL_SupplierDropdownData: [],

            M_TenantDropdownData: [],
            M_SupplierDropdownData: [],

            BM_RackDropdownData: [],
            BM_LevelDropdownData: [],
            BM_ColumnDropdownData: [],
            BM_TenantDropdownData: [],
            BM_SupplierDropdownData: [],
            LabelDropdownData: [],
            LabelTypeID: 0,
            LabelType: "",
            printdesc: "",
            tenantbarcodetypeid: 0,

            PrintersDropdownData: [],
            PrinterName: "",
            PrinterIP: "0",
            BCIsVNATypeID: 0,
            PrintersPort: 0,
            PTypeID_Value: '1',
            SelectPrintType: "Use Default Printer",
        }
    }


    clearDropdownData = () => {
        this.setState({
            WarehouseDropdownData: [],
            ZoneDropdownData: [],
            TenantDropdownData: [],
            PartNumberDropdownData: [],

            FromRackDropdownData: [],
            FromLevelDropdownData: [],
            FromColumnDropdownData: [],
            FromBinDropdownData: [],
            ToRackDropdownData: [],
            ToLevelDropdownData: [],
            ToColumnDropdownData: [],
            ToBinDropdownData: [],
            CNL_TenantDropdownData: [],
            CNL_SupplierDropdownData: [],

            M_TenantDropdownData: [],
            M_SupplierDropdownData: [],

            BM_RackDropdownData: [],
            BM_LevelDropdownData: [],
            BM_ColumnDropdownData: [],
            BM_TenantDropdownData: [],
            BM_SupplierDropdownData: [],


            sticky_show: false
        })
    }

    //////////////////////////////////////////

    WarehouseAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ dropdownData: [], WareHouseID: 0, WHCode: '', LocationZoneID: 0, LocationZoneCode: '', sticky_show: false });
        }
        let WarehousesEntityObject = {
            warehouseIDs: this.UserInfo.Warehouses,
            inOutID: 0,
            accountID_New: this.UserInfo.AccountID,
            userTypeID_New: this.UserInfo.UserTypeID,
            tenantID_New: this.UserInfo.TenantID,
            userID_New: this.UserInfo.UserID
        }
        const res: any = await this.LocationManagerobj.GetWarehouseService(WarehousesEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].WarehouseID, value: getData[i].WHCode })
            }
        }
        this.setState({ WarehouseDropdownData: tempData, sticky_show: false });
    }
    onSelectWarehouse = (data: IKeyValueData[]) => {
        this.clearDropdownData();
        this.setState({ WareHouseID: data[0].key, WHCode: data[0].value, LocationZoneID: 0, LocationZoneCode: "" })
    }
    ZoneAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ LocationZoneID: 0, LocationZoneCode: "", dropdownData: [], sticky_show: false });
        }
        if (this.state.WareHouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        this.ZonesListEntityObject = {
            "warehouseID": this.state.WareHouseID.toString(),
            "accountID": this.UserInfo.AccountID
        }
        const res: any = await this.CommonAutoCompleteServicesobj.GetZonesListLMService(this.ZonesListEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            if (getData.length) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].LocationZoneID, value: getData[i].LocationZoneCode })
                }
                this.setState({ ZoneDropdownData: tempData, sticky_show: false });
            }
            else {
                this.stickyText(true, 'error', 'error', `${this.props.t('Location_StickyMsg.No_data_found')}`);
                return false;
            }
        }
    }
    onSelectZone = (data: IKeyValueData[]) => {
        this.clearDropdownData();
        this.setState({ LocationZoneID: data[0].key, LocationZoneCode: data[0].value })
    }

    TenantAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ dropdownData: [], TenantID: 0, Tenant: "", CompanyName: "", MaterialMasterID: 0, MCode: '', sticky_show: false });
        }
        if (this.state.WareHouseID === 0) {
            this.stickyText(true, 'error', 'error', `${this.props.t('Location_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        if (this.state.LocationZoneID === 0) {
            this.stickyText(true, 'error', 'error', `${this.props.t('Location_StickyMsg.Please_Select_Zone')}`);
            return false;
        }
        this.GetTenentDataByCategoryEntityObject = {
            "flag": 0,
            "accountID": this.UserInfo.AccountID
        }
        const res: any = await this.DropdownServiceobj.GetTenentDataByCategoryService(this.GetTenentDataByCategoryEntityObject);
        var getData = JSON.parse(res.data.result);

        var tempData = [];
        if (res.status === 200) {
            if (getData.length) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].TenantID, value: getData[i].TenantName })
                }
            }
            else {
                this.stickyText(true, "error", "Error", `${this.props.t('Location_StickyMsg.No_data_found')}`);
                return false
            }
        }
        this.setState({ TenantDropdownData: tempData, sticky_show: false });
    }
    onSelectTenant = (data: IKeyValueData[]) => {
        this.clearDropdownData();
        this.setState({ TenantID: data[0].key, CompanyName: data[0].value })
    }
    PartNumberAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ dropdownData: [], sticky_show: false });
        }
        if (this.state.WareHouseID === 0) {
            this.stickyText(true, 'error', 'error', `${this.props.t('Location_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        if (this.state.LocationZoneID === 0) {
            this.stickyText(true, 'error', 'error', `${this.props.t('Location_StickyMsg.Please_Select_Zone')}`);
            return false;
        }
        this.GetTenentDataByCategoryEntityObject = {
            "WarehouseID": this.state.WareHouseID,
            "UserTypeID": this.UserInfo.UserTypeID,
            "AccountID": this.UserInfo.AccountID,
            "TenantID": this.UserInfo.TenantID,
            "Did": 2,
            "prefix": prefix,
            "LoginAccountId": this.UserInfo.AccountID,
            "LoginUserId": this.UserInfo.UserID,
            "LoginTanentId": this.UserInfo.TenantID
        }

        const res: any = await this.DropdownServiceobj.GetSKUDataByCategoryService(this.GetTenentDataByCategoryEntityObject);
        var getData = JSON.parse(res.data.result);

        var tempData = [];
        if (res.status === 200) {
            if (getData.length) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].MaterialMasterID, value: getData[i].MCode })
                }
            }
            else {
                this.stickyText(true, "error", "Error", `${this.props.t('Location_StickyMsg.No_data_found')}`);
                return false
            }
        }
        this.setState({ PartNumberDropdownData: tempData, sticky_show: false });
    }
    onSelectPartNumber = (data: IKeyValueData[]) => {
        this.clearDropdownData();
        this.setState({ MaterialMasterID: data[0].key, MCode: data[0].value, dropdownData: [], sticky_show: false })
    }
    PrinterAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ PrintersDropdownData: [],PrinterIP:"0",PrinterName:"", sticky_show: false });
        }
        let PrinterDropdownEntityObject = {
        };
        const res: any = await this.CommonAutoCompleteServicesobj.GetPrinterListService(PrinterDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({
                    key: getData[i].DeviceIP,
                    value: getData[i].ClientResourceName,
                });
            }
        }
        this.setState({ PrintersDropdownData: tempData });
    }
    onSelectPrinter = (data: any) => {
        this.setState({ PrinterIP: data[0].key, PrinterName: data[0].value });
    }
    LBAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({
                LabelTypeID: 0,
                LabelType: ""
            });
        }
        this.LableDropdownEntityObject = {
        };
        const res: any = await this.CommonAutoCompleteServicesobj.getBarCodeLabelDropdownService(
            this.LableDropdownEntityObject
        );
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({
                    key: getData[i].TenantBarcodeTypeID,
                    value: getData[i].LB,
                });
            }
        }
        this.setState({ LabelDropdownData: tempData });
    };
    onSelectLabel = (data: IKeyValueData[]) => {
        this.setState({ LabelTypeID: data[0].key, LabelType: data[0].value });
    };
    ////////////////////////// create new loctions /////////////////////////////////////////////
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            LabelDropdownData: []
        })
    }

    FromRackAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ FromRackID: 0, FromRackValue: "", ToRackID: 0, ToRackValue: "" });
        }
        this.GetRackListEntityObject = {
            ZoneID:this.state.LocationZoneID
        }
        const res: any = await this.CommonAutoCompleteServicesobj.GetRackService(this.GetRackListEntityObject);
        var getData = JSON.parse(res.data.result);

        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].ID, value: getData[i].Value })
            }
        }
        this.setState({ FromRackDropdownData: tempData, sticky_show: false });
    }
    onSelectFromRack = (data: IKeyValueData[]) => {
        this.clearDropdownData();
        this.setState({ FromRackID: data[0].key, FromRackValue: data[0].value, dropdownData: [], sticky_show: false })
    }
    FromLevelAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ dropdownData: [], sticky_show: false });
        }
        this.GetLevelListEntityObject = {
            ZoneID:this.state.LocationZoneID
        }
        const res: any = await this.CommonAutoCompleteServicesobj.GetLevelListService(this.GetLevelListEntityObject);
        var getData = JSON.parse(res.data.result);

        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].ID, value: getData[i].Value })
            }
        }
        this.setState({ FromLevelDropdownData: tempData });
    }
    onSelectFromLevel = (data: IKeyValueData[]) => {
        this.clearDropdownData();
        this.setState({ FromLevelID: data[0].key, FromLevelValue: data[0].value })
    }
    FromColumnAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ dropdownData: [], sticky_show: false });
        }
        this.GetColumnListEntityObject = {
            ZoneID:this.state.LocationZoneID
        }
        const res: any = await this.CommonAutoCompleteServicesobj.GetColumnListService(this.GetColumnListEntityObject);
        var getData = JSON.parse(res.data.result);

        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].ID, value: getData[i].VALUE })
            }
        }
        this.setState({ FromColumnDropdownData: tempData });
    }
    onSelectFromColumn = (data: IKeyValueData[]) => {
        this.clearDropdownData();
        this.setState({ FromColumnID: data[0].key, FromColumnValue: data[0].value })
    }
    FromBinAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ dropdownData: [], sticky_show: false });
        }
        this.GetBinListEntityObject = {
            // ZoneID:this.state.LocationZoneID
        }
        const res: any = await this.CommonAutoCompleteServicesobj.GetBinListService(this.GetBinListEntityObject);
        var getData = JSON.parse(res.data.result);

        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].ID, value: getData[i].Value })
            }
        }
        this.setState({ FromBinDropdownData: tempData });
    }
    onSelectFromBin = (data: IKeyValueData[]) => {
        this.clearDropdownData();
        this.setState({ FromBinID: data[0].key, FromBinValue: data[0].value })
    }

    ToRackAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ dropdownData: [], sticky_show: false, ToRackID: 0, ToRackValue: "" });
        }
        this.GetRackListEntityObject = {
            ZoneID:this.state.LocationZoneID
        }
        const res: any = await this.CommonAutoCompleteServicesobj.GetRackService(this.GetRackListEntityObject);
        var getData = JSON.parse(res.data.result);

        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].ID, value: getData[i].Value })
            }
        }
        this.setState({ ToRackDropdownData: tempData, sticky_show: false });
    }
    onSelectToRack = (data: IKeyValueData[]) => {
        this.setState({ ToRackID: data[0].key, ToRackValue: data[0].value })
    }
    ToLevelAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ dropdownData: [], sticky_show: false });
        }
        this.GetLevelListEntityObject = {
            ZoneID:this.state.LocationZoneID
        }
        const res: any = await this.CommonAutoCompleteServicesobj.GetLevelListService(this.GetLevelListEntityObject);
        var getData = JSON.parse(res.data.result);

        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].ID, value: getData[i].Value })
            }
        }
        this.setState({ ToLevelDropdownData: tempData });
    }
    onSelectToLevel = (data: IKeyValueData[]) => {
        this.setState({ ToLevelID: data[0].key, ToLevelValue: data[0].value })
    }
    ToColumnAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ dropdownData: [], sticky_show: false });
        }
        this.GetColumnListEntityObject = {
            ZoneID:this.state.LocationZoneID
        }
        const res: any = await this.CommonAutoCompleteServicesobj.GetColumnListService(this.GetColumnListEntityObject);
        var getData = JSON.parse(res.data.result);

        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].ID, value: getData[i].VALUE })
            }
        }
        this.setState({ ToColumnDropdownData: tempData });
    }
    onSelectToColumn = (data: IKeyValueData[]) => {
        this.setState({ ToColumnID: data[0].key, ToColumnValue: data[0].value })
    }
    ToBinAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ dropdownData: [], sticky_show: false });
        }
        this.GetBinListEntityObject = {
            // ZoneID:this.state.LocationZoneID
        }
        const res: any = await this.CommonAutoCompleteServicesobj.GetBinListService(this.GetBinListEntityObject);
        var getData = JSON.parse(res.data.result);

        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].ID, value: getData[i].Value })
            }
        }
        this.setState({ ToBinDropdownData: tempData });
    }
    onSelectToBin = (data: IKeyValueData[]) => {
        this.setState({ ToBinID: data[0].key, ToBinValue: data[0].value })
    }
    CNL_TenantAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ dropdownData: [], TenantID: 0, Tenant: "", CompanyName: "", MaterialMasterID: 0, MCode: '', sticky_show: false });
        }
        if (this.state.WareHouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        if (this.state.LocationZoneID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_Select_Zone')}`);
            return false;
        }
        this.GetTenentDataByCategoryEntityObject = {
        }
        const res: any = await this.CommonAutoCompleteServicesobj.GetTenentDataByCategoryService(this.GetTenentDataByCategoryEntityObject);
        var getData = JSON.parse(res.data.result);

        var tempData = [];
        if (res.status === 200) {
            if (getData.length) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].ID, value: getData[i].Value })
                }
            }
            else {
                this.stickyText(true, "error", "Error", `${this.props.t('Location_StickyMsg.No_data_found')}`);
                return false
            }
        }
        this.setState({ CNL_TenantDropdownData: tempData, sticky_show: false });
    }
    onSelectTenant_CNL = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, Tenant: data[0].value })
    }


    CNL_SupplierAutoComplete = async (prefix: string) => {

        if (prefix === '') {
            this.setState({ dropdownData: [], SupplierID: 0, Supplier: "", MaterialMasterID: 0, MCode: '', sticky_show: false });
        }
        if (this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_Select_Tenant')}`);
            return false
        }
        this.GetSuppliersListEntityObject = {
            "TenantID": this.state.TenantID
        }
        const res: any = await this.CommonAutoCompleteServicesobj.GetSuppliersListService(this.GetSuppliersListEntityObject);
        var getData = JSON.parse(res.data.result);

        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].ID, value: getData[i].Value })
            }
        }
        this.setState({ CNL_SupplierDropdownData: tempData });
    }
    onSelectSupplier_CNL = (data: IKeyValueData[]) => {
        this.setState({ SupplierID: data[0].key, Supplier: data[0].value, CNL_SupplierDropdownData :[], sticky_show: false})
    }


    //////////////////////////// Modify //////////////////////////

    M_TenantAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ dropdownData: [], TenantID: 0, Tenant: "", CompanyName: "", MaterialMasterID: 0, MCode: '', sticky_show: false });
        }
        if (this.state.WareHouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        if (this.state.LocationZoneID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_Select_Zone')}`);
            return false;
        }
        this.GetTenentDataByCategoryEntityObject = {
        }
        const res: any = await this.CommonAutoCompleteServicesobj.GetTenentDataByCategoryService(this.GetTenentDataByCategoryEntityObject);
        var getData = JSON.parse(res.data.result);

        var tempData = [];
        if (res.status === 200) {
            if (getData.length) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].ID, value: getData[i].Value })
                }
            }
            else {
                this.stickyText(true, "error", "Error", `${this.props.t('Location_StickyMsg.No_data_found')}`);
                return false
            }
        }
        this.setState({ M_TenantDropdownData: tempData, sticky_show: false });
    }
    onSelectTenant_M = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, Tenant: data[0].value })
    }

    M_SupplierAutoComplete = async (prefix: string) => {

        if (prefix === '') {
            this.setState({ dropdownData: [], SupplierID: 0, Supplier: "", MaterialMasterID: 0, MCode: '', sticky_show: false });
        }
        if (this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', 'Please select tenant');
            return false
        }
        this.GetSuppliersListEntityObject = {
            "TenantID": this.state.TenantID
        }
        const res: any = await this.CommonAutoCompleteServicesobj.GetSuppliersListService(this.GetSuppliersListEntityObject);
        var getData = JSON.parse(res.data.result);

        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].ID, value: getData[i].Value })
            }
        }
        this.setState({ M_SupplierDropdownData: tempData });
    }
    onSelectSupplier_M = (data: IKeyValueData[]) => {
        this.setState({ SupplierID: data[0].key, Bin_SupplierName: data[0].value })
    }

    /////////////////////////////////////////////////////



    RackBulkAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ dropdownData: [], sticky_show: false });
        }
        this.GetRacksbulkEntityObject = {
            "ZoneID": this.state.LocationZoneID
        }
        const res: any = await this.CommonAutoCompleteServicesobj.GetRacksbulkService(this.GetRacksbulkEntityObject);
        var getData = JSON.parse(res.data.result);

        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: i, value: getData[i].Rack })
            }
        }
        this.setState({ BM_RackDropdownData: tempData });
    }
    onSelectRackBulk = (data: IKeyValueData[]) => {
        this.setState({ ID: data[0].key, Rack: data[0].value })
    }
    ColumnBulkAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ dropdownData: [], sticky_show: false });
        }
        let GetColumnAndLevelbulkEntityObject: any = {
            ZoneID: this.state.LocationZoneID,
            rackCode: this.state.Rack,
        }
        const res: any = await this.CommonAutoCompleteServicesobj.GetColumnAndLevelbulkService(GetColumnAndLevelbulkEntityObject);

        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.Table.length; i++) {
                tempData.push({ key: i, value: getData.Table[i].Column })
            }
        }
        this.setState({ BM_ColumnDropdownData: tempData });
    }
    onSelectColumnbulk = (data: IKeyValueData[]) => {
        this.setState({ ID: data[0].key, Column1: data[0].value })
    }
    LevelbulkAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ dropdownData: [] });
        }
        let GetColumnAndLevelbulkEntityObject: any = {
            ZoneID: this.state.LocationZoneID,
            rackCode: this.state.Rack,
        }
        const res: any = await this.CommonAutoCompleteServicesobj.GetColumnAndLevelbulkService(GetColumnAndLevelbulkEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.Table1.length; i++) {
                tempData.push({ key: i, value: getData.Table1[i].Level })
            }
        }
        this.setState({ BM_LevelDropdownData: tempData });
    }
    onSelectLevelbulk = (data: IKeyValueData[]) => {
        this.setState({ ID: data[0].key, Level1: data[0].value })
    }
    BM_TenantAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ dropdownData: [], TenantID: 0, Tenant: "", CompanyName: "", MaterialMasterID: 0, MCode: '', sticky_show: false });
        }
        if (this.state.WareHouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        if (this.state.LocationZoneID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_Select_Zone')}`);
            return false;
        }
        this.GetTenentDataByCategoryEntityObject = {
        }
        const res: any = await this.CommonAutoCompleteServicesobj.GetTenentDataByCategoryService(this.GetTenentDataByCategoryEntityObject);
        var getData = JSON.parse(res.data.result);

        var tempData = [];
        if (res.status === 200) {
            if (getData.length) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].ID, value: getData[i].Value })
                }
            }
            else {
                this.stickyText(true, "error", "Error", `${this.props.t('Location_StickyMsg.No_data_found')}`);
                return false
            }
        }
        this.setState({ BM_TenantDropdownData: tempData, sticky_show: false });
    }
    onSelectTenant_BM = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, Tenant: data[0].value })
    }


    BM_SupplierAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ dropdownData: [], SupplierID: 0, Supplier: "", MaterialMasterID: 0, MCode: '', sticky_show: false });
        }
        if (this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.tenant')}`);
            return false
        }
        this.GetSuppliersListEntityObject = {
            "TenantID": this.state.TenantID
        }
        const res: any = await this.CommonAutoCompleteServicesobj.GetSuppliersListService(this.GetSuppliersListEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].ID, value: getData[i].Value })
            }
        }
        this.setState({ BM_SupplierDropdownData: tempData });
    }
    onSelectSupplier_BM = (data: IKeyValueData[]) => {
        this.setState({ SupplierID: data[0].key, Bin_SupplierName: data[0].value })
    }

    //////////////////////////////////////


    BinPrintAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ dropdownData: [] });
        }
        let BinPrintEntityObject: BinPrintEntityObject = {
            ZoneID: this.state.LocationZoneID,
            Rack: this.state.Rack,
            Col: this.state.Column1,
            Lev: this.state.Level1,
            LoginAccountId: this.UserInfo.AccountID,
            LoginUserId: this.UserInfo.UserID,
            LoginTanentId: this.UserInfo.TenantID
        }
        const res: any = await this.CommonAutoCompleteServicesobj.GetBinListService(BinPrintEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].ID, value: getData[i].Value })
            }
        }
        this.setState({ dropdownData: tempData, sticky_show: false });
    }
    onSelectBinPrint = (data: IKeyValueData[]) => {
        this.setState({ ID: data[0].key, BinPrint: data[0].value, dropdownData: [], sticky_show: false })
    }
    //..........................Locations Reports...................................
    async LocationsReport() {
        this.ItemsList = []
        if (this.state.WareHouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        if (this.state.LocationZoneID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_Select_Zone')}`);
            return false;
        }
        this.GetLocationsEntityObject = {
            "zoneID": this.state.LocationZoneID.toString(),
            "TenantID": 0
        }
        const res: any = await LocationsList.GetLocationsStore(this.GetLocationsEntityObject);
        if (res.length === 0) {
            this.stickyText(true, 'error', 'error', `${this.props.t('Location_StickyMsg.No_data_found')}`);
            // this.ItemsList = []
            this.forceUpdate();
            setTimeout(() => {
                this.setState({ BulkShowError: true, SelectedBinID: 0, SelectedBinIDs: '', SelectedBinIDArray: [], sticky_show: false })
                // this.ReloadMehod();
            }, 1000);
        }
        else {
            this.ItemsList = res
            this.setState({ BulkShowError: true, SelectedBinID: 0, SelectedBinIDs: '', SelectedBinIDArray: [], sticky_show: false })
            this.forceUpdate();
            // this.ReloadMehod();
        }

    }
    //...............................Modals...........................
    IsFastMoving = (event: any) => {
        this.setState({ IsFastMoving: event.target.checked })
    }
    BulkCreateOpenModal = async (record: any) => {
        if (this.state.LocationZoneID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_Select_Zone')}`);
            return false;
        }
        this.setState({
            visible: true,
            sticky_show: false,
            WidthCm: 0,
            Height: 0,
            Length: 0,
            MaxWt: 0,
            FromRackID: 0,
            ToRackID: 0,
            FromColumnID: 0,
            ToColumnID: 0,
            FromLevelID: 0,
            ToLevelID: 0,
            FromBinID: 0,
            ToBinID: 0,
            FromRackValue: "",
            ToRackValue: "",
            FromColumnValue: "",
            ToColumnValue: "",
            FromLevelValue: "",
            ToLevelValue: "",
            FromBinValue: "",
            ToBinValue: "",
            IsFastMoving: false

        })
    }
    SaveBulkCreate = async () => {
        if (this.state.FromRackID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_Select_From_Rack')}`);
            return false;
        }
        if (this.state.FromColumnID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_Select_From_Column')}`);
            return false;
        }
        if (this.state.FromLevelID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_Select_From_Level')}`);
            return false;
        }
        if (this.state.FromBinID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_Select_From_Bin')}`);
            return false;
        }

        if (this.state.ToRackID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_Select_To_Rack')}`);
            return false;
        }
        if (this.state.ToColumnID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_Select_To_Column')}`);
            return false;
        }
        if (this.state.ToLevelID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_Select_To_Level')}`);
            return false;
        }
        if (this.state.ToBinID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_Select_To_Bin')}`);
            return false;
        }
        if (this.state.WidthCm === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_Enter_Width')}`);
            return false;
        }
        if (this.state.Height === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_Enter_Height')}`);
            return false;
        }
        if (this.state.Length === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_Enter_Length')}`);
            return false;
        }
        if (this.state.MaxWt === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_Enter_Max_Weight')}`);
            return false;
        }
        // var nameArr = [];
        // var LocationZoneCode = '';
        // if(this.state.LocationZoneCode !== "") {
        //     nameArr = this.state.LocationZoneCode.split('-');
        //     LocationZoneCode = nameArr[0];
        // }

        this.GetSingleBinDetailsEntityObject = {
            "RackFrom": this.state.FromRackID.toString(),
            "RackTo": this.state.ToRackID.toString(),
            "ColumnFrom": this.state.FromColumnID.toString(),
            "ColumnTo": this.state.ToColumnID.toString(),
            "LevelFrom": this.state.FromLevelID.toString(),
            "LevelTo": this.state.ToLevelID.toString(),
            "BinFrom": this.state.FromBinID.toString(),
            "BinTo": this.state.ToBinID.toString(),
            "PhaseName": this.state.LocationZoneCode,
            "WhCode": this.state.WHCode.toString(),
            "Suppliers": this.state.Bin_SupplierName,
            "Zone": this.state.LocationZoneCode,
            "IsFastMoving": this.state.IsFastMoving === true ? "1" : "0",
            "Length": this.state.Length.toString(),
            "Width": this.state.WidthCm.toString(),
            "Height": this.state.Height.toString(),
            "weight": this.state.MaxWt.toString(),
            "ZoneID": this.state.LocationZoneID.toString(),
            "locationType": this.state.LocationTypeID.toString(),
            "AccountID": this.UserInfo.AccountID,
            "userID": this.UserInfo.UserID,
            "tenantID": this.state.TenantID.toString(),
            "aisleName": "",
            "supList": "",
            "rackList": [
                {
                    "id": 0,
                    "value": ""
                }
            ],
            "columnList": [
                {
                    "id": 0,
                    "value": ""
                }
            ],
            "levelList": [
                {
                    "id": 0,
                    "value": ""
                }
            ],
            "binList": [
                {
                    "id": 0,
                    "value": ""
                }
            ],
            "tenantName": this.state.Tenant
        }
        const res: any = await this.LocationManagerobj.CreateLocationsService(this.GetSingleBinDetailsEntityObject);
        if (res === 'error') {
            this.stickyText(true, 'error', 'error', `${this.props.t('Location_StickyMsg.Error')}`);
            return false;
        }
        else if (res.status === 200) {

            this.stickyText(true, 'success', 'Success', `${this.props.t('Location_StickyMsg.Bulk_locations_created_successfully')}`);
            //var getData = JSON.parse(res.data.entityObject.result)
            //console.log(getData)
            setTimeout(() => {
                this.setState({ visible: false, sticky_show: false, visibleBulkModify: false });
                this.LocationsReport();
            }, 2000);
        }

    }
    Modify = async () => {

        if (this.state.SelectedBinIDArray.length === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_select_at_least_one_bin')}`);
            return false;
        }
        else if (this.state.SelectedBinIDArray.length > 1) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_select_only_one_bin')}`);
            return false;
        }
        else {
            let GetSingleBinDetailsEntityObject: any = 
            {
            locationID: Number(this.state.SelectedBinIDArray[0]),
                // LoginAccountId: this.UserInfo.AccountID,
                // LoginUserId: this.UserInfo.UserID,
                // LoginTanentId: this.UserInfo.TenantID
            }
            const res: any = await this.LocationManagerobj.GetSingleBinDetailsService(GetSingleBinDetailsEntityObject);
            var getData = JSON.parse(res.data.result)
            this.setState({
                Bin_LocationID: getData[0].LocationID,
                Bin_Location: getData[0].Location,
                Bin_Length: getData[0].Length,
                Bin_Height: getData[0].Height,
                Bin_Width: getData[0].Width,
                Bin_MaxWt: getData[0].MaxWeight,
                ActiveMixedMaterial: getData[0].IsMixedMaterialOK === 1 ? true : false ,
                ActiveLocationMaterial: getData[0].IsActive === 1 ? true : false,
                ActiveQuarantineMaterial: getData[0].IsQuarantine === 1 ? true : false,
                ActiveFastMove: getData[0].IsFastMoving,
                Bin_TenantID: getData[0].TenantID,
                Bin_TenantName: getData[0].TenantName,
                Bin_LocationTypeID: getData[0].LocationTypeID,
                Bin_SupplierName: getData[0].SupplierName,
                Bin_MCode: getData[0].MCode,
                Bin_SupplierID: getData[0].SupplierID,
                Bin_FixedMaterialMasterID: getData[0].FixedMaterialMasterID,
                Bin_SupplierList: getData[0].SupplierList,
                visibleModify: true,
                sticky_show: false
            })
        }

    }
    //////tttttttttttttttttt
    ModifyBulk(record: any) {

        if (this.state.LocationZoneID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_Select_Zone')}`);
            return false;
        }
        if (this.state.BulkShowError === false) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_provide_data_to_modify_bulk_locations')}`);
            return false;
        }
        this.setState({
            visibleBulkModify: true,
            sticky_show: false,
            Rack: '',
            Column1: '',
            Level1: '',
            Bin_Length: 0,
            Bin_Width: 0,
            Bin_Height: 0,
            Bin_MaxWt: 0,
            ActiveMixedMaterial: false,
            ActiveQuarantineMaterial: false,
            ActiveLocationMaterial: true,
            ActiveFastMove: false,
            MCode: '',
            Suppliers: "",
            TenantID: 0,
            CompanyName: "",
            Bin_TenantName: '',
            Tenant: ''
        })
    }
    //.....................Print.................
    Print = async (record: any) => {
        if (this.state.WareHouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        if (this.state.LocationZoneID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_Select_Zone')}`);
            return false;
        }
        if (this.state.PTypeID === 2) {
            if (this.state.PrinterIP === "0") {
                this.stickyText(true, 'warning', 'Warning', "Please select printer");
                return false;
            }
        }
        if (this.state.PTypeID === 3) {
            if (this.state.PrinterIP === "0") {
                this.stickyText(true, 'warning', 'Warning', "Please enter printer ip address");
                return false;
            }
            if (this.state.PrintersPort === 0) {
                this.stickyText(true, 'warning', 'Warning', "Please enter printer port number");
                return false;
            }
        }
        if (this.state.PTypeID === 4) {
            const PrinterValue: any = document.getElementById('lstPrinters');
            if (PrinterValue.value === "List of Printers") {
                this.stickyText(true, 'warning', 'Warning', "Please select printer");
                return false;
            }
        }
        if (!this.state.SelectedBinIDs.length) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_Select_Bin')}`);
            return false;
        }
        // this.setState({
        //     visibleBulkPrint: true,
        //     sticky_show: false
        // })
        let SinglePrintEntityObject: any = {
            Location: this.state.SelectedBinCodeArrayIDs,
            ipaddress: this.state.PrinterIP.toString(),
            printername: this.state.PrinterName,
            printertype: this.state.PTypeID,
            port: this.state.PrintersPort,
            LabelTypeID: this.state.LabelTypeID
            // TenantBarcodeTypeID: this.state.tenantbarcodetypeid,
            // DisplayCode:this.state.SelectedBinDispalyCodeArrayIDs
        }

        const res: any = await this.LocationManagerobj.SinglePrintService(SinglePrintEntityObject);
        if (res.data.isError || res.data.entityObject === '') {
            this.stickyText(true, 'error', 'Error', `${this.props.t('Location_StickyMsg.Error_while_printing')}`);
            return false;
        }
        if (this.state.PTypeID !== 4) {
            this.stickyText(true, 'success', 'Success', `${this.props.t('Location_StickyMsg.Successfully_printed')}`);
        }
        else {
            var PrintCMD = res.data.result;
            window.printLables(PrintCMD);
            this.stickyText(true, 'success', 'Success', `${this.props.t('Location_StickyMsg.Successfully_printed')}`);
        }
    }
    //.....................Bulk Print.................
    BulkPrintOpenModal = async () => {
        this.setState({
            visibleBulkPrint: true,
            Column1: "",
            Level1: "",
            BinPrint: "",
            Rack: "",
            sticky_show: false
        })
    }
    BulkPrint = async () => {

        if (this.state.WareHouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        if (this.state.LocationZoneID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_Select_Zone')}`);
            return false;
        }
        if (this.state.PTypeID === 2) {
            if (this.state.PrinterIP === "0") {
                this.stickyText(true, 'warning', 'Warning', "Please select printer");
                return false;
            }
        }
        if (this.state.PTypeID === 3) {
            if (this.state.PrinterIP === "0") {
                this.stickyText(true, 'warning', 'Warning', "Please enter printer ip address");
                return false;
            }
            if (this.state.PrintersPort === 0) {
                this.stickyText(true, 'warning', 'Warning', "Please enter printer port number");
                return false;
            }
        }
        if (this.state.PTypeID === 4) {
            const PrinterValue: any = document.getElementById('lstPrinters');
            if (PrinterValue.value === "List of Printers") {
                this.stickyText(true, 'warning', 'Warning', "Please select printer");
                return false;
            }
        }
        // if (this.state.PrinterIP === 0) {
        //     this.stickyText(true, 'warning', 'Warning', "Please select Printer");
        //     return false;
        // }
        this.setState({
            visibleBulkPrint: true,
            sticky_show: false
        })
        let BulkPrintEntityObject = {
            ZoneID: this.state.LocationZoneID,
            Zone: this.state.LocationZoneCode,
            Column: this.state.Column1,
            Level: this.state.Level1,
            Bin: this.state.BinPrint,
            Rack: this.state.Rack,
            ipaddress: this.state.PrinterIP.toString(),
            printername: this.state.PrinterName,
            printertype: this.state.PTypeID,
            port: this.state.PrintersPort,
            LabelTypeID: this.state.LabelTypeID
        }

        const res: any = await this.LocationManagerobj.BulkPrintService(BulkPrintEntityObject);
        if (res.data.isError || res.data.entityObject === '') {
            this.stickyText(true, 'error', 'Error', `${this.props.t('Location_StickyMsg.Error_while_printing')}`);
            return false;
        }
        if (this.state.PTypeID !== 4) {
            this.stickyText(true, 'success', 'Success', `${this.props.t('Location_StickyMsg.Successfully_printed')}`);
        }
        else {
            var PrintCMD = res.data.result;
            window.printLables(PrintCMD);
            this.stickyText(true, 'success', 'Success', `${this.props.t('Location_StickyMsg.Successfully_printed')}`);
            this.setState({
                visibleBulkPrint: false,
            })
        }
    }

    //..............................Create New.........................................
    // async saveupdateinfo() {
    //      
    //     this.SaveupdateActivityTaxationDataEntityobject = {
    //         "Locations": this.state.AT_ActivityTaxationID,
    //         "Tenant": this.state.AT_HSNCode,
    //         "CreatedBy": this.state.AT_TaxationID,
    //         "Supplier": this.state.AT_ActivityRateTypeID,
    //         "Zone": this.state.AT_TaxCode,
    //         "IsFastMoving": this.state.ActivityRateType,
    //         "Length": 1
    //         "Width": this.state.AT_HSNCode,
    //         "Height": this.state.AT_TaxationID,
    //         "MaxWeight": this.state.AT_ActivityRateTypeID,
    //         "ZoneID": this.state.AT_TaxCode,
    //         "LocationTypeID": this.state.ActivityRateType,
    //         "AccountID": 1

    //     }
    //     const res: any = await this.ActivityTaxtationObj.SaveupdateActivityTaxationDataService(this.SaveupdateActivityTaxationDataEntityobject);
    //     if (res.status === 200) {
    //         this.setState({
    //             visible: false,
    //         })

    //     }
    //     this.componentDidMount();
    // }
    // async componentDidMount() {
    //     this.ActivityTaxationEntityObject = {

    //     }
    //     ActivityTaxationCreation.GetActiviTaxationData(this.ActivityTaxationEntityObject);
    // }
    //.................................Select Bin............................
    async GetSingleBinDetails() {

        this.GetSingleBinDetailsEntityObject = {
            "Locations": this.state.SelectedBinID,

        }
        const res: any = await this.LocationManagerobj.GetSingleBinDetailsService(this.GetSingleBinDetailsEntityObject);
        if (res.status === 200) {
            this.setState({
                visible: false, sticky_show: false
            })
        }
    }
    selectButton = (data: any) => {

        var BinID = data.LocationID;
        var FullLocation = data.FullLocation;
        var DisplayCode = data.DisplayCode;
        var binary = this.state.SelectedBinIDArray;
        var FullLocationArray = this.state.SElectedBinFullLocationArray;
        var FulldisplayLocationArray = this.state.SElectedDisplayFullLocationArray;
        var index = this.state.SelectedBinIDArray.indexOf(BinID);
        if (index === -1) {
            binary.push(BinID);
            FullLocationArray.push(FullLocation) 
            FulldisplayLocationArray.push(DisplayCode)
        }
        else {
            binary.splice(index, 1);
            FullLocationArray.splice(index, 1)
            FulldisplayLocationArray.splice(index,1)
        }
        var binids = binary.join();
        var FullLocationArrayIds = FullLocationArray.join();
        var FullLocationDisplayArrayIds = FulldisplayLocationArray.join();
        this.setState({
            SelectedBinID: BinID,
            SelectedBinIDs: binids,
            SelectedBinIDArray: binary,
            SelectedBinFullLocation: FullLocation,
            SelectedBinDisplayFullLocation: DisplayCode,
            SElectedBinFullLocationArray: FullLocationArray,
            SElectedDisplayFullLocationArray: FulldisplayLocationArray,
            SelectedBinCodeArrayIDs: FullLocationArrayIds,
            SelectedBinDispalyCodeArrayIDs: FullLocationDisplayArrayIds,
            sticky_show: false
        })
        this.forceUpdate();
    }
    changeColor() {
        this.setState({ blue: !this.state.blue })
    }
    //.............................Delete Function..............................................
    // DeleteOnSelect(event: any, data: any, index: any) {

    //     var id = data.LocationID;
    //     var array = this.state.LocationIDsArray
    //     if (event.target.checked) {
    //         array.push(id);
    //     }
    //     else {
    //         var index = array.indexOf(id);
    //         array.splice(index, 1);
    //     }
    //     var LocationIDsTemp = array.join();
    //     this.setState({ LocationID: LocationIDsTemp });

    // }
    async DeleteDataShow() {

        if (this.state.LocationZoneID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_load_location_map')}`);
            return false;
        }
        if (this.state.SelectedBinIDArray.length === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_select_at_least_1_Location_to_delete')}`);
            return false;
        }
        // if (this.state.SelectedBinIDArray.length > 1) {
        //     this.stickyText(true, "error", "Error", "Please select only 1 Location to delete");
        //     return false;
        // }
        else {
            this.setState({
                DeleteConfirmationShow: true,
                DeleteMessage: `${this.props.t('Location_StickyMsg.Are_you_sure_you_want_to_delete_bin')}`
            })
        }
    }
    DeleteData = async (deleteconfirmation: boolean) => {

        this.setState({ DeleteConfirmationShow: false })
        if (deleteconfirmation) {

            this.DeleteLocationsEntityObject = {
                // "Locations": this.state.SelectedBinIDArray[0],
                "Locations": this.state.SelectedBinIDArray.toString(),
                "updatedBy": this.UserInfo.UserID
            }
            const res: any = await this.LocationManagerobj.DeleteLocationsService(this.DeleteLocationsEntityObject);
            if (res.status === 200) {
                var getData = [];
                getData = JSON.parse(res.data.result);
                var ID = Number(getData[0].N);
                if (ID === 1) {
                    this.stickyText(true, "success", "Success", `${this.props.t('Location_StickyMsg.Selected_bin_deleted_successfully')}`);
                    setTimeout(() => {
                        this.setState({ SelectedBinID: 0, SelectedBinIDArray: [] })
                        //this.LocationsReport();
                        window.location.reload();
                    }, 2000);
                } else {
                    this.stickyText(true, "error", "Error", `${this.props.t('Location_StickyMsg.Items_are_in_selected_bin')}`);
                }
            }
        }

    }
    //.........................Bin And Bulk Update..................................
    async binAndBulkUpdate(bin: any) {
        // if(1){
        //     this.stickyText(true, "error", "Error", "Please provide data to modify bulk location's");
        //     return false
        // }
        // Please provide data to modify bulk location's

        if (this.state.Bin_Width < 1) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_Enter_Width')}`);
            return false
        }
        if (this.state.Bin_Length < 1) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_Enter_Length')}`);
            return false
        }
        if (this.state.Bin_Height < 1) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_Enter_Height')}`);
            return false
        }
        if (this.state.Bin_MaxWt < 1) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_Enter_Max_Weight')}`);
            return false
        }
        if (bin === 2) {
            if (this.state.SelectedBinIDs.length === 0 && this.state.Rack === "" && this.state.Column1 === "" && this.state.Level1 === "") {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.No_bins_are_selected')}`);
                return false
            }
        }

        this.UpdateLocationDetailsBulkEntityObject = {
            "rackCode": this.state.Rack,
            "column": this.state.Column1,
            "level": this.state.Level1,
            "LocationID": this.state.SelectedBinIDs,
            "Length": this.state.Bin_Length,
            "Width": this.state.Bin_Width,
            "Height": this.state.Bin_Height,
            "MaxWeight": this.state.Bin_MaxWt,
            "IsMixedMaterialOK": this.state.ActiveMixedMaterial === true ? 1 : 0,
            "IsQuarantine": this.state.ActiveQuarantineMaterial === true ? 1 : 0,
            "IsFastMoving": this.state.ActiveFastMove === true ? 1 : 0,
            "MCode": this.state.MCode,
            "IsActive": this.state.ActiveLocationMaterial === true ? 1 : 0,
            "supplier": this.state.Bin_SupplierName,
            "Tenant": this.state.Tenant,
            "userID": this.UserInfo.UserID,
            "ZoneID": this.state.LocationZoneID,
            "LocationTypeID": this.state.LTypeID,
            "AccountID": this.UserInfo.AccountID
        }
        const res: any = await this.LocationManagerobj.UpdateLocationDetailsBulkService(this.UpdateLocationDetailsBulkEntityObject);

        //this.setState({ visibleModify: false, sticky_show: false })
        if (res.status === 200) {
            var getData = [];
            getData = JSON.parse(res.data.result);
            var ID = Number(getData);
            if (ID === 1) {
                if (bin === 1) {
                    this.stickyText(true, "success", "Success", `${this.props.t('Location_StickyMsg.location_is_updated_successfully')}`);
                    setTimeout(() => {
                        window.location.reload();
                    }, 2000)
                    //this.ReloadMehod()
                    // this.setState({ 
                    //     visibleModify: false, 
                    //     visibleBulkModify: false,
                    //     SelectedBinID: 0,
                    //     SelectedBinIDs: "",
                    //     SelectedBinIDArray: [],
                    //     SelectedBinFullLocation:"" ,
                    //     SElectedBinFullLocationArray: [],
                    //     SelectedBinCodeArrayIDs: ""
                    //  })
                }
                else if (bin === 2) {
                    this.stickyText(true, "success", "Success", `${this.props.t('Location_StickyMsg.location_is_updated_successfully')}`);
                    setTimeout(() => {
                        window.location.reload();
                    }, 2000)
                }
                this.setState({
                    visibleModify: false,
                    visibleBulkModify: false,
                    SelectedBinID: 0,
                    SelectedBinIDs: "",
                    SelectedBinIDArray: [],
                    SelectedBinFullLocation: "",
                    SelectedBinDisplayFullLocation:"",
                    SElectedBinFullLocationArray: [],
                    SelectedBinCodeArrayIDs: "",
                    SelectedBinDispalyCodeArrayIDs:""
                })
                this.LocationsReport()
            }
            else if (ID === 2) {
                this.stickyText(true, "error", "Error", `${this.props.t('Location_StickyMsg.Cannot_modify_the_Bin_due_to_materials_in_bin')}`);
                this.setState({
                    visibleModify: false,
                    visibleBulkModify: false,
                    SelectedBinID: 0,
                    SelectedBinIDs: "",
                    SelectedBinIDArray: [],
                    SelectedBinFullLocation: "",
                    SelectedBinDisplayFullLocation:"",
                    SElectedBinFullLocationArray: [],
                    SelectedBinCodeArrayIDs: "",
                    SelectedBinDispalyCodeArrayIDs:""
                })
                setTimeout(() => {
                    window.location.reload();
                }, 2000)
                this.componentDidMount()
            }
        }
    };
    showHide_Advanced_Options() {
        this.setState({
            show: !this.state.show, sticky_show: false
        })
        window.getPrintersListManually()
    }

    //..........................Sticky Text..............................
    stickyText(show: boolean, type: string, title: string, message: string) {
        this.setState({
            sticky_show: show,
            sticky_type: type,
            sticky_title: title,
            sticky_message: message
        })
        return false;
    }
    getDatafromChild(val: boolean) {
        this.setState({ sticky_show: val })
    }

    SelectCategoryType = (event: any) => {
        this.setState({ CTypeID: Number(event), TenantID: 0, CompanyName: "", MaterialMasterID: 0, MCode: "" })
    }
    SelectPrinterType = (event: any) => {
        if (event === "1") {
            this.setState({ PTypeID: Number(event), SelectPrintType: `${this.props.t('MaterialMasterList_StickyMsg.Use_Default_Printer')}`, sticky_show: false, PrintersPort: 0, PrinterIP: "0", PrinterName: "" })
        }
        else if (event === "2") {
            this.setState({ PTypeID: Number(event), SelectPrintType: `${this.props.t('MaterialMasterList_StickyMsg.Use_an_installed_Printer')}`, sticky_show: false, PrintersPort: 0, PrinterIP: "0", PrinterName: "" })
        }
        else if (event === "3") {
            this.setState({ PTypeID: Number(event), SelectPrintType: `${this.props.t('MaterialMasterList_StickyMsg.Use_an_IPEthernet_Printer')}`, sticky_show: false, PrintersPort: 0, PrinterIP: "0", PrinterName: "" })
        }
        else if (event === "4") {
            this.setState({ PTypeID: Number(event), SelectPrintType: `${this.props.t('MaterialMasterList_StickyMsg.Use_an_JS_Printer')}`, sticky_show: false, PrintersPort: 0, PrinterIP: "0", PrinterName: "" })
            window.getPrintersListManually()
        }
    }
    LocationTypeID = (event: any) => {
        if (event === "11") {
            this.setState({ LTypeID: Number(event) })
            this.setState({ LTypeID: Number(event), SelectLocationType: `${this.props.t('Location_StickyMsg.Rack_Location')}` })
        }
        else if (event === "12") {
            this.setState({ LTypeID: Number(event), SelectLocationType: `${this.props.t('Location_StickyMsg.Kitting_Location')}` })

        }
    }
    handleok = () => {
        this.setState({
            visible: false, visibleModify: false, visibleBulkModify: false, visibleBulkPrint: false, sticky_show: false
        })
    }
    handleCancel = () => {
        this.setState({
            visible: false, visibleModify: false, visibleBulkModify: false, visibleBulkPrint: false, sticky_show: false
        })
    }
    handleCancel_BM = () => {
        this.setState({
            visible: false, visibleModify: false, visibleBulkModify: false, visibleBulkPrint: false, sticky_show: false,
            ID:0,
            Rack: "",
            Column1: "",
            Level1: "",
            Tenant: "",
            TenantID: 0,
            Bin_SupplierName: "",
            SupplierID:0,
            Bin_MaxWt: 0,
            Bin_Height: 0,
            Bin_Length: 0,
            Bin_Width: 0,
            LTypeID: 0,
            SelectLocationType: `${this.props.t('LocationManger.Select_Location_Type')}`,
            ActiveFastMove:false,
            ActiveMixedMaterial:false,
            ActiveQuarantineMaterial:false,
            ActiveLocationMaterial:false
        })
    }
    handleCancel_CNL = () => {
        this.setState({
            visible: false,
            visibleModify: false,
            visibleBulkModify: false,
            visibleBulkPrint: false,
            sticky_show: false,
            WidthCm: 0,
            Height: 0,
            Length: 0,
            MaxWt: 0,
            FromRackID: 0,
            ToRackID: 0,
            FromColumnID: 0,
            ToColumnID: 0,
            FromLevelID: 0,
            ToLevelID: 0,
            FromBinID: 0,
            ToBinID: 0,
            FromRackValue: "",
            ToRackValue: "",
            FromColumnValue: "",
            ToColumnValue: "",
            FromLevelValue: "",
            ToLevelValue: "",
            FromBinValue: "",
            ToBinValue: "",
            IsFastMoving: false,
            TenantID: 0,
            Tenant: "",
            SupplierID: 0,
            Supplier: "",
            LocationTypeID: 0,
            SelectLocationType: `${this.props.t('Location_StickyMsg.Select_Location_Type')}`
        })
    }
    handleClearBulkCreate = () => {
        this.setState({
            WidthCm: 0,
            Height: 0,
            Length: 0,
            MaxWt: 0,
            FromRackID: 0,
            ToRackID: 0,
            FromColumnID: 0,
            ToColumnID: 0,
            FromLevelID: 0,
            ToLevelID: 0,
            FromBinID: 0,
            ToBinID: 0,
            FromRackValue: "",
            ToRackValue: "",
            FromColumnValue: "",
            ToColumnValue: "",
            FromLevelValue: "",
            ToLevelValue: "",
            FromBinValue: "",
            ToBinValue: "",
            IsFastMoving: false,
            sticky_show: false,
            TenantID: 0,
            Tenant: "",
            SupplierID: 0,
            Supplier: "",
            LocationTypeID: 0,
            SelectLocationType: `${this.props.t('Location_StickyMsg.Select_Location_Type')}`
        })
    }

    public handleChange = (e: any) => {
        var input = e.target.value.replace(/ +/g, ' ');
        if (input === ' ') {
            input = '';
        }
        if (e.target.name === "WidthCm" || e.target.name === "Height" || e.target.name === "Length" || e.target.name === "Bin_Length" || e.target.name === "Bin_Width" || e.target.name === "Bin_Height") {
            if (input === "" || input === "0") {
                this.setState({ ...this.state, [e.target.name]: "", sticky_show: false });
            }
            else {
                const re = /^([1-9][0-9]*)$/;
                if (re.test(input)) {
                    this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
                }
            }
        }
        else if (e.target.name === "MaxWt" || e.target.name === "Bin_MaxWt") {
            if (input === "" || input === "0") {
                this.setState({ ...this.state, [e.target.name]: "", sticky_show: false });
            }
            else {
                const re = /^([1-9.][0-9.]*)$/;
                if (re.test(input)) {
                    this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
                }
            }
        }
        else {
            this.setState({ ...this.state, [e.target.name]: input, sticky_show: false })
        }
    }
    async FilterByCategory() {

        this.LocationsReport();
    }
    async componentDidMount() {
        document.title = "FalconWMS - Location Manager";
        setTimeout(function () {
            LoadPrintScript()
        }, 3000);
        if (this.props.match.params.Wid !== undefined) {
            let WarehousesEntityObject = {
                warehouseIDs: this.UserInfo.Warehouses,
                inOutID: 0,
                accountID_New: this.UserInfo.AccountID,
                userTypeID_New: this.UserInfo.UserTypeID,
                tenantID_New: this.UserInfo.TenantID,
                userID_New: this.UserInfo.UserID,
                ZoneID: this.props.match.params.Zid
            }
            const res: any = await this.LocationManagerobj.GetWarehouseService(WarehousesEntityObject);
            var getData = JSON.parse(res.data.result);
            if (res.status === 200) {
                this.setState({
                    WareHouseID: getData.Table[0].WarehouseID,
                    WHCode: getData.Table[0].WHCode,
                    LocationZoneID: getData.Table1[0].LocationZoneID,
                    LocationZoneCode: getData.Table1[0].LocationZoneCode,
                    visible: false,
                    visibleBulkModify: false
                })
            }
            // setTimeout(() => {
            this.GetLocationsEntityObject = {
                "ZoneID": this.props.match.params.Zid,
                "TenantID": 0,
                "LoginAccountId": this.UserInfo.AccountID,
                "LoginUserId": this.UserInfo.UserID,
                "LoginTanentId": this.UserInfo.TenantID
            }
            const res1: any = await LocationsList.GetLocationsStore(this.GetLocationsEntityObject);
            //console.log(res1)
            if (res1.length === 0) {
                this.stickyText(true, 'error', 'error', `${this.props.t('Location_StickyMsg.No_data_found')}`);
                this.ItemsList = []
            }
            else {
                this.ItemsList = res1
            }
            this.setState({ BulkShowError: true })

            this.forceUpdate();
            // }, 500);
        }
    }
    // ReloadMehod() {

    //     this.props.history.push(`${'/MasterData/LocationManager'}/${this.state.WareHouseID}/${this.state.LocationZoneID}`)
    // }
    ActiveLocation() {
        this.setState({ ActiveLocationMaterial: !this.state.ActiveLocationMaterial });
    }
    QuarantineLocation() {
        this.setState({ ActiveQuarantineMaterial: !this.state.ActiveQuarantineMaterial });
    }
    AllowMixedMaterial() {
        this.setState({ ActiveMixedMaterial: !this.state.ActiveMixedMaterial });
    }
    FastMovingLocation() {
        this.setState({ ActiveFastMove: !this.state.ActiveFastMove });
    }
    public render() {
        const { t } = this.props;
        let ActiveLocation = this.state.ActiveLocationMaterial ? <img src={Activelocation} alt="" /> : <img src={Inactivelocation} alt="" />;
        let QLocation = this.state.ActiveQuarantineMaterial ? <img src={openBoxFilledActive} alt="" /> : <img src={openBoxFilledInActive} alt="" />;
        let AllowMMaterial = this.state.ActiveMixedMaterial ? <img src={doNotDropActive} alt="" /> : <img src={doNotDropInActive} alt="" />;
        let FastMLocation = this.state.ActiveFastMove ? <img src={ExerciseActive} alt="" /> : <img src={ExerciseInActive} alt="" />;
        return (
            <div>
                <Content>
                    <div className="site-layout-background layout_height" >
                        <>
                            {
                                this.state.DeleteConfirmationShow ?
                                    <DeleteConfirmationComponent
                                        display={this.state.DeleteConfirmationShow}
                                        DeleteMessageTitle={this.state.DeleteMessageTitle}
                                        DeleteMessage={this.state.DeleteMessage}
                                        sendData={this.DeleteData}
                                    />
                                    :
                                    <></>
                            }
                            {
                                this.state.sticky_show ?
                                    <StickyText
                                        display={this.state.sticky_show}
                                        sticky_type={this.state.sticky_type}
                                        sticky_title={this.state.sticky_title}
                                        sticky_message={this.state.sticky_message}
                                        sendData={this.getDatafromChild}
                                        key={this.state.sticky_title}
                                    />
                                    :
                                    <></>
                            }
                        </>
                        <Card className='LocationManager'>
                            <Row gutter={16}>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.WarehouseDropdownData}
                                            onValueSelect={this.onSelectWarehouse}
                                            AutocompleteOnChange={this.WarehouseAutoComplete}
                                            defaultValue={this.state.WHCode}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.WHCode}
                                            label={t('LocationManger.Warehouse')}
                                        />
                                        <span className="required-label"></span>
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.ZoneDropdownData}
                                            onValueSelect={this.onSelectZone}
                                            AutocompleteOnChange={this.ZoneAutoComplete}
                                            defaultValue={this.state.LocationZoneCode}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.LocationZoneCode}
                                            label={t('LocationManger.Zone')}
                                        />
                                        <span className="required-label"></span>
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={12}>
                                    <Tooltip placement="top" title={t('LocationManger.Load_Location_Map')}><Button className="circleButton" shape="circle" icon={<AimOutlined />} onClick={() => this.LocationsReport()} ></Button> </Tooltip>
                                    <Tooltip placement="top" title={t('LocationManger.Bulk_Create')}><Button className="circleButton" shape="circle" icon={<DiffOutlined />} onClick={() => this.BulkCreateOpenModal(0)} /></Tooltip>
                                    <Tooltip placement="top" title={t('LocationManger.Delete')}><Button className="circleButton" shape="circle" icon={<DeleteOutlined />} onClick={() => this.DeleteDataShow()} /></Tooltip>
                                    <Tooltip placement="top" title={t('LocationManger.Modify')}><Button className="circleButton" shape="circle" icon={<FormOutlined />} onClick={() => this.Modify()} /></Tooltip>
                                    <Tooltip placement="top" title={t('LocationManger.Bulk_Modify')}><Button className="circleButton" shape="circle" icon={<EditOutlined />} onClick={() => this.ModifyBulk(0)} /></Tooltip>
                                    <Tooltip placement="top" title={t('LocationManger.Advanced_Options')}><Button className="circleButton" shape="circle" icon={<MoreOutlined />} onClick={() => this.showHide_Advanced_Options()} /></Tooltip>
                                </Col>
                            </Row>
                            {
                                this.state.show ?
                                    <>
                                        <Row gutter={16}>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <Select defaultValue={t('LocationManger.Select_Search_Category')} style={{ width: 120 }} onChange={(event) => this.SelectCategoryType(event)} getPopupContainer={(trigger: any) => trigger.parentElement}>
                                                        <Option value="1">{t('LocationManger.Tenant')}</Option>
                                                        <Option value="2">{t('LocationManger.SKU')}</Option>
                                                    </Select>
                                                    <label className="required-label-dropdown-label">{t('LocationManger.Category')}</label>
                                                </div>
                                            </Col>
                                            {/* {
                                            this.state.CTypeID === 0 ?
                                                <Col className="gutter-row" span={6}>
                                                    <div className="divFlex">
                                                        <input type="text" required />
                                                        <label>Search Material/Tanent</label>
                                                    </div>
                                                </Col>
                                                : null

                                        } */}
                                            {
                                                this.state.CTypeID === 1 ?
                                                    <Col className="gutter-row" span={6}>
                                                        <div className="divFlex">
                                                            <Autocomplete
                                                                options={this.state.TenantDropdownData}
                                                                onValueSelect={this.onSelectTenant}
                                                                AutocompleteOnChange={this.TenantAutoComplete}
                                                                defaultValue={this.state.CompanyName}
                                                                aPICallRequired={true}
                                                                PrefixMinLenght={0}
                                                                key={this.state.CompanyName}
                                                                label={t('LocationManger.Search_Tenant')}
                                                            />
                                                            <SearchOutlined className="Icon_Align" />
                                                        </div>
                                                    </Col>
                                                    :
                                                    null
                                            }
                                            {
                                                this.state.CTypeID === 2 ?
                                                    <Col className="gutter-row" span={6}>
                                                        <div className="divFlex">
                                                            <Autocomplete
                                                                options={this.state.PartNumberDropdownData}
                                                                onValueSelect={this.onSelectPartNumber}
                                                                AutocompleteOnChange={this.PartNumberAutoComplete}
                                                                defaultValue={this.state.MCode}
                                                                aPICallRequired={true}
                                                                PrefixMinLenght={0}
                                                                key={this.state.MCode}
                                                                label={t('LocationManger.Search_SKU')}
                                                            />
                                                            <SearchOutlined className="Icon_Align" />
                                                        </div>
                                                    </Col>
                                                    :
                                                    null
                                            }
                                            {/* <Col className="gutter-row" span={6}>
                                            <Tooltip placement="bottom" title="Details"><Button className="circleButton" onClick ={() => this.FilterByCategory()} shape="circle" icon={<FileDoneOutlined />} /></Tooltip>
                                        </Col> */}
                                        </Row>
                                        <Row gutter={16}>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <Select value={this.state.SelectPrintType}
                                                        defaultValue={this.state.PTypeID_Value}
                                                        key={this.state.PTypeID_Value}
                                                        style={{ width: 120 }}
                                                        onChange={(event) => this.SelectPrinterType(event)}
                                                        getPopupContainer={(trigger: any) => trigger.parentElement}
                                                    >
                                                        <Option value="1">Use Default Printer</Option>
                                                        <Option value="2">Use an installed Printer</Option>
                                                        <Option value="3">Use an IP/Ethernet Printer</Option>
                                                        <Option value="4">Use JS Printer</Option>
                                                    </Select>
                                                    <label className="required-label-dropdown-label">Printer</label>
                                                </div>
                                            </Col>
                                            {
                                                this.state.PTypeID === 2 ?
                                                    <Col className="gutter-row" span={6}>
                                                        <div className="divFlex">
                                                            <Autocomplete
                                                                options={this.state.PrintersDropdownData}
                                                                onValueSelect={this.onSelectPrinter}
                                                                defaultValue={this.state.PrinterName === null ? "" : this.state.PrinterName}
                                                                AutocompleteOnChange={this.PrinterAutoComplete}
                                                                aPICallRequired={true}
                                                                PrefixMinLenght={0}
                                                                key={this.state.PrinterName}
                                                                label={t('RTReport.List_of_Printers')}
                                                            />
                                                            <SearchOutlined className="Icon_Align" />
                                                            <span className="required-label"></span>
                                                        </div>
                                                    </Col>
                                                    :
                                                    null
                                            }
                                            {
                                                this.state.PTypeID === 3 ?
                                                    <Col className="gutter-row" span={6}>
                                                        <div className="divFlex">
                                                            <input type="text" required
                                                                name="PrinterIP"
                                                                autoComplete="off"
                                                                onChange={this.handleChange}
                                                                value={this.state.PrinterIP === "0" ? '' : this.state.PrinterIP}
                                                            />
                                                            <label>Printer's IP Address:</label>
                                                            <span className="required-label"></span>
                                                        </div>
                                                    </Col>
                                                    :
                                                    null
                                            }
                                            {
                                                this.state.PTypeID === 3 ?
                                                    <Col className="gutter-row" span={6}>
                                                        <div className="divFlex">
                                                            <input type="text" required
                                                                name="PrintersPort"
                                                                autoComplete="off"
                                                                onChange={this.handleChange}
                                                                value={this.state.PrintersPort === 0 ? '' : this.state.PrintersPort}
                                                            />
                                                            <label>Printer's Port:</label>
                                                            <span className="required-label"></span>
                                                        </div>
                                                    </Col>
                                                    :
                                                    null
                                            }
                                            {
                                                this.state.PTypeID === 4 ?
                                                    <Col className="gutter-row" span={6}>
                                                        <div className="divFlex">
                                                            <select id="lstPrinters">
                                                                <option >{t('MaterialMasterList.List_of_Printers')}</option>
                                                            </select>
                                                            <label className="required-label-dropdown-label">Printer</label>
                                                            <span className="required-label"></span>
                                                        </div>
                                                    </Col>
                                                    :
                                                    null
                                            }
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <Autocomplete
                                                        options={this.state.LabelDropdownData}
                                                        onValueSelect={this.onSelectLabel}
                                                        defaultValue={this.state.printdesc}
                                                        AutocompleteOnChange={this.LBAutoComplete}
                                                        aPICallRequired={true}
                                                        PrefixMinLenght={0}
                                                        key="printdesc"
                                                        label={this.props.t('MaterialMasterList.Label_Type')}
                                                    />
                                                    <SearchOutlined className="Icon_Align" />
                                                    <span className="required-label"></span>
                                                </div>
                                            </Col>
                                            <Col className={this.state.PTypeID === 3 ? "gutter-row button-alignment" : "gutter-row"} span={this.state.PTypeID ===3 ? 24 : 6}>
                                                <Tooltip placement="top" title={t('LocationManger.Print')}> <Button className="circleButton" shape="circle" icon={<PrinterFilled />} onClick={() => this.Print(0)} /></Tooltip>
                                                <Tooltip placement="top" title={t('LocationManger.Bulk_Print')}> <Button className="circleButton" shape="circle" icon={<PrinterFilled />} onClick={() => this.BulkPrintOpenModal()} /></Tooltip>
                                            </Col>
                                        </Row></> : null
                            }
                            <Row gutter={16} className="ColumnListRow">
                                {this.ItemsList.length ? this.ItemsList.map((l1: IItemData) => {
                                    return (
                                        <Row gutter={16} className="ColumnListRow1">
                                            <Col className="pr-0">
                                                <Button className="Llllll">{l1.RackName}</Button>
                                            </Col>
                                            <Row className="pl-0">
                                                {l1?.ColumnList ? l1.ColumnList.map((l2: IColumnList, rack_id: number) => {
                                                    return (
                                                        <Row className="LevelListRow">
                                                            <Col className="aa">
                                                                {l2?.LevelList ? l2.LevelList.map((l3: ILevelList, level_id: number) => {

                                                                    return (
                                                                        <>
                                                                            <Row className='BinRow'>
                                                                                {l3?.binList ? l3.binList.map((l4: IbinList) => {
                                                                                    return (
                                                                                        <Bincomponent
                                                                                            data={l4}
                                                                                            FilterDataType={this.state.CTypeID}
                                                                                            TenantID={this.state.TenantID}
                                                                                            MCode={this.state.MCode}
                                                                                            sendData={this.selectButton}
                                                                                        />
                                                                                    )
                                                                                })
                                                                                :<></>
                                                                            }
                                                                            </Row>
                                                                            <Row className='ColumnLevelRow'>
                                                                                <Col span={24} className='ColumnLevelCol'>
                                                                                    <button className='ColumnLevelButton'>{l2.ColumnName} - {l3.LevelName}</button>
                                                                                </Col>
                                                                            </Row>
                                                                        </>
                                                                    )
                                                                })
                                                                :<></>
                                                            }
                                                            </Col>
                                                        </Row>
                                                    )
                                                })
                                                :<></>
                                                }
                                            </Row>
                                        </Row>
                                    )
                                }) : null
                                }
                            </Row>
                        </Card>


                    </div>
                </Content>
                <Modal
                 className="LocationManagerModelBulkCreation"
                    //..................................................Create New loctions modal..................................
                    title={t('LocationManger.Create_New_Location')}
                    visible={this.state.visible}
                    onOk={this.handleok}
                    onCancel={this.handleCancel_CNL}
                    footer={[
                        <Button key="close" onClick={this.handleCancel_CNL}>
                            {t('LocationManger.Close')}<CloseOutlined />
                        </Button>,
                        <Button key="clear" onClick={this.handleClearBulkCreate}>
                            {t('LocationManger.Clear')}<ClearOutlined />
                        </Button>,
                        <Button key="ok" onClick={this.SaveBulkCreate}>
                            {t('LocationManger.Create')}<SaveOutlined />
                        </Button>
                    ]}
                >
                      <div className='mainModel'>
                        <div className='ImageInModel'>
                            <img src={Image} alt={"warehouse1"} style={{ width: '50%', padding: '50px 0px 0px 10px' }} />
                        </div>
                        <div style={{ marginRight: '30px',marginTop:'5px' }}>
                            <Row gutter={24}><div className='BinHeadingInRow'><b > Rack :</b></div></Row>
                            <Row gutter={24}><div className='BinRowClass' ></div>
                                <Col className="gutter-row" span={12}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.FromRackDropdownData}
                                            onValueSelect={this.onSelectFromRack}
                                            AutocompleteOnChange={this.FromRackAutoComplete}
                                            defaultValue={this.state.FromRackValue}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.FromRackValue}
                                            label={t('LocationManger.From_Rack')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={12}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.ToRackDropdownData}
                                            onValueSelect={this.onSelectToRack}
                                            AutocompleteOnChange={this.ToRackAutoComplete}
                                            defaultValue={this.state.ToRackValue}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.ToRackValue}
                                            // disabled = {this.state.FromRackID === 0 ? true : false}
                                            label={t('LocationManger.To_Rack')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                            </Row>
                            <Row gutter={24}><div className='BinHeadingInRow'><b>Column :</b></div></Row>
                            <Row gutter={24}> <div className='RowClass'></div>
                                <Col className="gutter-row" span={12}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.FromColumnDropdownData}
                                            onValueSelect={this.onSelectFromColumn}
                                            AutocompleteOnChange={this.FromColumnAutoComplete}
                                            defaultValue={this.state.FromColumnValue}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.FromColumnValue}
                                            label={t('LocationManger.From_Column')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={12}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.ToColumnDropdownData}
                                            onValueSelect={this.onSelectToColumn}
                                            AutocompleteOnChange={this.ToColumnAutoComplete}
                                            defaultValue={this.state.ToColumnValue}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.ToColumnValue}
                                            label={t('LocationManger.To_Column')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                            </Row>
                            <Row gutter={24}><div className='BinHeadingInRow'><b>Level :</b></div></Row>
                            <Row gutter={24}><div className='RowClass'></div>
                                <Col className="gutter-row" span={12}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.FromLevelDropdownData}
                                            onValueSelect={this.onSelectFromLevel}
                                            AutocompleteOnChange={this.FromLevelAutoComplete}
                                            defaultValue={this.state.FromLevelValue}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.FromLevelValue}
                                            label={t('LocationManger.From_Level')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={12}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.ToLevelDropdownData}
                                            onValueSelect={this.onSelectToLevel}
                                            AutocompleteOnChange={this.ToLevelAutoComplete}
                                            defaultValue={this.state.ToLevelValue}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.ToLevelValue}
                                            label={t('LocationManger.To_Level')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                            </Row>
                            <Row gutter={24}><div className='BinHeadingInRow'><b>Bin :</b></div></Row>
                            <Row gutter={24}><div className='RowClass'> </div>
                                <Col className="gutter-row" span={12}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.FromBinDropdownData}
                                            onValueSelect={this.onSelectFromBin}
                                            AutocompleteOnChange={this.FromBinAutoComplete}
                                            defaultValue={this.state.FromBinValue}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.FromBinValue}
                                            label={t('LocationManger.From_Bin')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={12}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.ToBinDropdownData}
                                            onValueSelect={this.onSelectToBin}
                                            AutocompleteOnChange={this.ToBinAutoComplete}
                                            defaultValue={this.state.ToBinValue}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.ToBinValue}
                                            label={t('LocationManger.To_Bin')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                            </Row>
                            <Row gutter={24} ><div className='BinHeadingInRow'><b >Bin Dimensions :</b></div></Row >
                            <Row gutter={24}> <div className='BinRowClass' ></div>
                                <Col className="gutter-row" span={12}>
                                    <div className="divFlex">
                                        <input type="text" required autoComplete="off"
                                            name="WidthCm"
                                            maxLength={4}
                                            value={this.state.WidthCm === 0 ? "" : this.state.WidthCm}
                                            onChange={this.handleChange}
                                        />
                                        <label>{t('LocationManger.Width')}</label>
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={12}>
                                    <div className="divFlex">
                                        <input type="text" required autoComplete="off"
                                            name="Height"
                                            maxLength={4}
                                            value={this.state.Height === 0 ? "" : this.state.Height}
                                            onChange={this.handleChange}
                                        />
                                        <label>{t('LocationManger.Height')}</label>
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                            </Row>
                            <Row gutter={24}><div className='BinRowClass' ></div>
                                <Col className="gutter-row" span={12}>
                                    <div className="divFlex">
                                        <input type="text" required autoComplete="off"
                                            name="Length"
                                            maxLength={4}
                                            value={this.state.Length === 0 ? "" : this.state.Length}
                                            onChange={this.handleChange}
                                        />
                                        <label>{t('LocationManger.Length')}</label>
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={12}>
                                    <div className="divFlex">
                                        <input type="text" required autoComplete="off"
                                            name="MaxWt"
                                            maxLength={4}
                                            value={this.state.MaxWt === 0 ? "" : this.state.MaxWt}
                                            onChange={this.handleChange}
                                        />
                                        <label>{t('LocationManger.Max_Wt')}</label>
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                            </Row>
                            <Row gutter={24} ><div className='BinHeadingInRow'><b >Reserved To :</b></div></Row >
                            <Row gutter={24}><div className='BinRowClass' ></div>
                                <Col className="gutter-row" span={12}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.CNL_TenantDropdownData}
                                            onValueSelect={this.onSelectTenant_CNL}
                                            AutocompleteOnChange={this.CNL_TenantAutoComplete}
                                            defaultValue={this.state.Tenant}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.Tenant}
                                            label={t('LocationManger.Tenant')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={12}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.CNL_SupplierDropdownData}
                                            onValueSelect={this.onSelectSupplier_CNL}
                                            AutocompleteOnChange={this.CNL_SupplierAutoComplete}
                                            defaultValue={this.state.Supplier}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.Supplier}
                                            label={t('LocationManger.Supplier')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                            </Row>
                            <Row gutter={24}><div className='BinRowClass' ></div>
                                <Col className="gutter-row" span={12}>
                                    <Checkbox checked={this.state.IsFastMoving} onChange={(event) => this.IsFastMoving(event)}>Fast Moving</Checkbox>
                                </Col>
                                <Col className="gutter-row" span={12}>
                                    <div className="divFlex">
                                        <Select value={this.state.SelectLocationType} style={{ width: 120 }} onChange={(event) => this.LocationTypeID(event)} getPopupContainer={(trigger: any) => trigger.parentElement}>
                                            <Option value="11">{t('LocationManger.Rack_Location')}</Option>
                                            <Option value="12">{t('LocationManger.Kitting_Location')}</Option>
                                        </Select>
                                        <label className="required-label-dropdown-label">{t('LocationManger.Location_Type')}</label>
                                    </div>
                                </Col>
                            </Row>
                        </div>
                    </div>
                    {/* <Row gutter={24}>
                        <Col className="gutter-row" span={6}>
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.FromRackDropdownData}
                                    onValueSelect={this.onSelectFromRack}
                                    AutocompleteOnChange={this.FromRackAutoComplete}
                                    defaultValue={this.state.FromRackValue}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.FromRackValue}
                                    label={t('LocationManger.From_Rack')}
                                />
                                <SearchOutlined className="Icon_Align" />
                                <span className="required-label"></span>
                            </div>
                        </Col>
                        <Col className="gutter_row " span={6}>
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.FromLevelDropdownData}
                                    onValueSelect={this.onSelectFromLevel}
                                    AutocompleteOnChange={this.FromLevelAutoComplete}
                                    defaultValue={this.state.FromLevelValue}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.FromLevelValue}
                                    label={t('LocationManger.From_Level')}
                                />
                                <SearchOutlined className="Icon_Align" />
                                <span className="required-label"></span>
                            </div>
                        </Col>
                        <Col className="gutter-row" span={6}>
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.FromColumnDropdownData}
                                    onValueSelect={this.onSelectFromColumn}
                                    AutocompleteOnChange={this.FromColumnAutoComplete}
                                    defaultValue={this.state.FromColumnValue}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.FromColumnValue}
                                    label={t('LocationManger.From_Column')}
                                />
                                <SearchOutlined className="Icon_Align" />
                                <span className="required-label"></span>
                            </div>
                        </Col>
                        <Col className="gutter-row" span={6}>
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.FromBinDropdownData}
                                    onValueSelect={this.onSelectFromBin}
                                    AutocompleteOnChange={this.FromBinAutoComplete}
                                    defaultValue={this.state.FromBinValue}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.FromBinValue}
                                    label={t('LocationManger.From_Bin')}
                                />
                                <SearchOutlined className="Icon_Align" />
                                <span className="required-label"></span>
                            </div>
                        </Col>
                    </Row>
                    <Row gutter={24}>
                        <Col className="gutter-row" span={6}>
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.ToRackDropdownData}
                                    onValueSelect={this.onSelectToRack}
                                    AutocompleteOnChange={this.ToRackAutoComplete}
                                    defaultValue={this.state.ToRackValue}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.ToRackValue}
                                    // disabled = {this.state.FromRackID === 0 ? true : false}
                                    label={t('LocationManger.To_Rack')}
                                />
                                <SearchOutlined className="Icon_Align" />
                                <span className="required-label"></span>
                            </div>
                        </Col>
                        <Col className="gutter_row " span={6}>
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.ToLevelDropdownData}
                                    onValueSelect={this.onSelectToLevel}
                                    AutocompleteOnChange={this.ToLevelAutoComplete}
                                    defaultValue={this.state.ToLevelValue}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.ToLevelValue}
                                    label={t('LocationManger.To_Level')}
                                />
                                <SearchOutlined className="Icon_Align" />
                                <span className="required-label"></span>
                            </div>
                        </Col>
                        <Col className="gutter-row" span={6}>
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.ToColumnDropdownData}
                                    onValueSelect={this.onSelectToColumn}
                                    AutocompleteOnChange={this.ToColumnAutoComplete}
                                    defaultValue={this.state.ToColumnValue}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.ToColumnValue}
                                    label={t('LocationManger.To_Column')}
                                />
                                <SearchOutlined className="Icon_Align" />
                                <span className="required-label"></span>
                            </div>
                        </Col>
                        <Col className="gutter-row" span={6}>
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.ToBinDropdownData}
                                    onValueSelect={this.onSelectToBin}
                                    AutocompleteOnChange={this.ToBinAutoComplete}
                                    defaultValue={this.state.ToBinValue}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.ToBinValue}
                                    label={t('LocationManger.To_Bin')}
                                />
                                <SearchOutlined className="Icon_Align" />
                                <span className="required-label"></span>
                            </div>
                        </Col>
                    </Row>
                    <Row gutter={24}>
                        <Col className="gutter-row" span={6}>
                            <div className="divFlex">
                                <input type="text" required autoComplete="off"
                                    name="WidthCm"
                                    maxLength={4}
                                    value={this.state.WidthCm === 0 ? "" : this.state.WidthCm}
                                    onChange={this.handleChange}
                                />
                                <label>{t('LocationManger.Width')}</label>
                                <span className="required-label"></span>
                            </div>
                        </Col>
                        <Col className="gutter_row " span={6}>
                            <div className="divFlex">
                                <input type="text" required autoComplete="off"
                                    name="Height"
                                    maxLength={4}
                                    value={this.state.Height === 0 ? "" : this.state.Height}
                                    onChange={this.handleChange}
                                />
                                <label>{t('LocationManger.Height')}</label>
                                <span className="required-label"></span>
                            </div>
                        </Col>
                        <Col className="gutter-row" span={6}>
                            <div className="divFlex">
                                <input type="text" required autoComplete="off"
                                    name="Length"
                                    maxLength={4}
                                    value={this.state.Length === 0 ? "" : this.state.Length}
                                    onChange={this.handleChange}
                                />
                                <label>{t('LocationManger.Length')}</label>
                                <span className="required-label"></span>
                            </div>
                        </Col>
                        <Col className="gutter-row" span={6}>
                            <div className="divFlex">
                                <input type="text" required autoComplete="off"
                                    name="MaxWt"
                                    maxLength={4}
                                    value={this.state.MaxWt === 0 ? "" : this.state.MaxWt}
                                    onChange={this.handleChange}
                                />
                                <label>{t('LocationManger.Max_Wt')}</label>
                                <span className="required-label"></span>
                            </div>
                        </Col>
                    </Row>
                    <Row gutter={24}>
                        <Col className="gutter-row" span={12}>
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.CNL_TenantDropdownData}
                                    onValueSelect={this.onSelectTenant_CNL}
                                    AutocompleteOnChange={this.CNL_TenantAutoComplete}
                                    defaultValue={this.state.Tenant}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.Tenant}
                                    label={t('LocationManger.Tenant')}
                                />
                                <SearchOutlined className="Icon_Align" />
                            </div>
                        </Col>
                        <Col className="gutter-row" span={12}>
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.CNL_SupplierDropdownData}
                                    onValueSelect={this.onSelectSupplier_CNL}
                                    AutocompleteOnChange={this.CNL_SupplierAutoComplete}
                                    defaultValue={this.state.Supplier}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.Supplier}
                                    label={t('LocationManger.Supplier')}
                                />
                                <SearchOutlined className="Icon_Align" />
                            </div>
                        </Col>
                    </Row>
                    <Row gutter={16}>
                        <Col className="gutter-row" span={8}>
                            <Checkbox checked={this.state.IsFastMoving} onChange={(event) => this.IsFastMoving(event)}>{t('LocationManger.Fast_Moving')}</Checkbox>
                        </Col>
                        <Col className="gutter-row" span={8}>
                            <div className="divFlex">
                                <Select value={this.state.SelectLocationType} style={{ width: 120 }} onChange={(event) => this.LocationTypeID(event)} >
                                    <Option value="11">{t('LocationManger.Rack_Location')}</Option>
                                    <Option value="12">{t('LocationManger.Kitting_Location')}</Option>
                                </Select>
                                <label className="required-label-dropdown-label">{t('LocationManger.Location_Type')}</label>
                            </div>
                        </Col>
                    </Row> */}
                </Modal>
                <Modal
                    //...................................................Bin Update Modal..............................
                    title={this.state.Bin_Location}
                    visible={this.state.visibleModify}
                    onOk={this.handleok}
                    onCancel={this.handleCancel}
                    footer={[
                        <Button key="close" onClick={this.handleCancel}>
                            {t('LocationManger.Close')}<CloseOutlined />
                        </Button>,
                        <Button key="ok" onClick={() => this.binAndBulkUpdate(1)} >
                            {t('LocationManger.Create')} <SaveOutlined />
                        </Button>
                    ]}
                >
                    <Row gutter={24}>
                        <Col className="gutter-row" span={8}>
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.M_TenantDropdownData}
                                    onValueSelect={this.onSelectTenant_M}
                                    AutocompleteOnChange={this.M_TenantAutoComplete}
                                    defaultValue={this.state.Bin_TenantName}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.Bin_TenantName}
                                    label={t('LocationManger.Tenant')}
                                /><SearchOutlined className="Icon_Align" />
                            </div>
                        </Col>
                        <Col className="gutter_row " span={8}>
                            <div className="divFlex">
                                <input type="text" required autoComplete="off"
                                    name="Bin_Width"
                                    maxLength={4}
                                    value={this.state.Bin_Width}
                                    onChange={this.handleChange}
                                />
                                <label>{t('LocationManger.Width')}</label>
                            </div>
                        </Col>
                        <Col className="gutter-row" span={8}>
                            <div className="divFlex">
                                <input type="text" required autoComplete="off"
                                    name="Bin_Length"
                                    maxLength={4}
                                    value={this.state.Bin_Length}
                                    onChange={this.handleChange}
                                />
                                <label>{t('LocationManger.Length')}</label>
                            </div>
                        </Col>
                    </Row>
                    <Row gutter={24}>
                        <Col className="gutter-row" span={8}>
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.M_SupplierDropdownData}
                                    onValueSelect={this.onSelectSupplier_M}
                                    AutocompleteOnChange={this.M_SupplierAutoComplete}
                                    defaultValue={this.state.Bin_SupplierName}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.Bin_SupplierName}
                                    label={t('LocationManger.Supplier')}
                                /><SearchOutlined className="Icon_Align" />
                            </div>
                        </Col>
                        <Col className="gutter_row " span={8}>
                            <div className="divFlex">
                                <input type="text" required autoComplete="off"
                                    name="Bin_Height"
                                    maxLength={4}
                                    value={this.state.Bin_Height}
                                    onChange={this.handleChange}
                                />
                                <label>{t('LocationManger.Height')}</label>
                            </div>
                        </Col>
                        <Col className="gutter-row" span={8}>
                            <div className="divFlex">
                                <input type="text" required autoComplete="off"
                                    name="Bin_MaxWt"
                                    value={this.state.Bin_MaxWt}
                                    onChange={this.handleChange}
                                />
                                <label>{t('LocationManger.Max_Wt')}</label>
                            </div>
                        </Col>
                    </Row>
                    <Row gutter={16}>
                        <Col className="gutter-row" span={8}>
                            <div className="divFlex">
                                <Select defaultValue={t('LocationManger.Rack_Location')} style={{ width: 120 }} onChange={(event) => this.LocationTypeID(event)} getPopupContainer={(trigger: any) => trigger.parentElement}>
                                    <Option value="11">{t('LocationManger.Rack_Location')}</Option>
                                    <Option value="12">{t('LocationManger.Kitting_Location')}</Option>
                                </Select>
                                <label className="required-label-dropdown-label">{t('LocationManger.Location_Type')}</label>
                            </div>
                        </Col>
                    </Row>
                    <Row gutter={25}>
                        <Col className="gutter-row" span={4}>
                            <div className="LocationImage">
                            </div>
                        </Col>
                        <Col className="gutter-row" span={5}>
                            <div className="LocationImage_edit">
                                <Tooltip placement="top" title={t('LocationManger.ActiveLocation')}>
                                    <span onClick={this.ActiveLocation}>{ActiveLocation}</span>
                                </Tooltip>
                            </div>
                        </Col>
                        <Col className="gutter-row" span={5}>
                            <div className="LocationImage_edit">
                                <Tooltip placement="top" title={t('LocationManger.Allow_Mixed_SKU')}>
                                    <span onClick={this.QuarantineLocation}>{QLocation}</span>
                                </Tooltip>
                            </div>
                        </Col>
                        <Col className="gutter-row" span={5}>
                            <div className="LocationImage_edit">
                                <Tooltip placement="top" title={t('LocationManger.Quarantine_Location')}>
                                    <span onClick={this.AllowMixedMaterial}>{AllowMMaterial}</span>
                                </Tooltip>
                            </div>
                        </Col>
                        <Col className="gutter-row" span={5}>
                            <div className="LocationImage_edit">
                                <Tooltip placement="top" title={t('LocationManger.Fast_Moving_Location')}>
                                    <span onClick={this.FastMovingLocation}>{FastMLocation}</span>
                                </Tooltip>
                            </div>
                        </Col>
                    </Row>
                </Modal>
                {/*............................... Bulk modal............................................  */}
                <Modal
                    title={t('LocationManger.Bulk_Modify')}
                    visible={this.state.visibleBulkModify}
                    onOk={this.handleok}
                    onCancel={this.handleCancel_BM}
                    footer={[
                        <Button key="close" onClick={this.handleCancel_BM}>
                            {t('LocationManger.Close')}<CloseOutlined />
                        </Button>,
                        <Button key="ok" onClick={() => this.binAndBulkUpdate(2)} >
                            {t('LocationManger.Create')} <SaveOutlined />
                        </Button>
                    ]}
                >
                    <Row gutter={24}>
                        <Col className="gutter-row" span={8}>
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.BM_RackDropdownData}
                                    onValueSelect={this.onSelectRackBulk}
                                    AutocompleteOnChange={this.RackBulkAutoComplete}
                                    defaultValue={this.state.Rack}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.Rack}
                                    label={t('LocationManger.Rack')}
                                />
                                <SearchOutlined className="Icon_Align" />
                            </div>
                        </Col>
                        <Col className="gutter-row" span={8}>
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.BM_ColumnDropdownData}
                                    onValueSelect={this.onSelectColumnbulk}
                                    AutocompleteOnChange={this.ColumnBulkAutoComplete}
                                    defaultValue={this.state.Column1}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.Column1}
                                    label={t('LocationManger.Column')}
                                />
                                <SearchOutlined className="Icon_Align" />
                            </div>
                        </Col>
                        <Col className="gutter_row " span={8}>
                            <div className="divFlex"><Autocomplete
                                options={this.state.BM_LevelDropdownData}
                                onValueSelect={this.onSelectLevelbulk}
                                AutocompleteOnChange={this.LevelbulkAutoComplete}
                                defaultValue={this.state.Level1}
                                aPICallRequired={true}
                                PrefixMinLenght={0}
                                key={this.state.Level1}
                                label={t('LocationManger.Level')}
                            />
                                <SearchOutlined className="Icon_Align" />
                            </div>
                        </Col>
                    </Row>
                    <Row gutter={24}>
                        <Col className="gutter-row" span={8}>
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.BM_TenantDropdownData}
                                    onValueSelect={this.onSelectTenant_BM}
                                    AutocompleteOnChange={this.BM_TenantAutoComplete}
                                    defaultValue={this.state.Tenant}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.Tenant}
                                    label={t('LocationManger.Tenant')}
                                />
                                <SearchOutlined className="Icon_Align" />
                            </div>
                        </Col>
                        <Col className="gutter-row" span={8}>
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.BM_SupplierDropdownData}
                                    onValueSelect={this.onSelectSupplier_BM}
                                    AutocompleteOnChange={this.BM_SupplierAutoComplete}
                                    defaultValue={this.state.Bin_SupplierName}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.Bin_SupplierName}
                                    label={t('LocationManger.Supplier')}
                                />
                                <SearchOutlined className="Icon_Align" />
                            </div>
                        </Col>
                        <Col className="gutter_row " span={8}>
                            <div className="divFlex">
                                <input type="text" required autoComplete="off"
                                    name="Bin_Width"
                                    maxLength={4}
                                    value={this.state.Bin_Width === 0 ? "" : this.state.Bin_Width}
                                    onChange={this.handleChange}
                                />
                                <label>{t('LocationManger.Width')}</label>
                                <span className="required-label"></span>
                            </div>
                        </Col>
                    </Row>
                    <Row gutter={18}>
                        <Col className="gutter-row" span={8}>
                            <div className="divFlex">
                                <input type="text" required autoComplete="off"
                                    name="Bin_Length"
                                    maxLength={4}
                                    value={this.state.Bin_Length === 0 ? "" : this.state.Bin_Length}
                                    onChange={this.handleChange}
                                />
                                <label>{t('LocationManger.Length')}</label>
                                <span className="required-label"></span>
                            </div>
                        </Col>
                        <Col className="gutter_row " span={8}>
                            <div className="divFlex">
                                <input type="text" required autoComplete="off"
                                    name="Bin_Height"
                                    maxLength={4}
                                    value={this.state.Bin_Height === 0 ? "" : this.state.Bin_Height}
                                    onChange={this.handleChange}
                                />
                                <label>{t('LocationManger.Height')}</label>
                                <span className="required-label"></span>
                            </div>
                        </Col>
                        <Col className="gutter-row" span={8}>
                            <div className="divFlex">
                                <input type="text" required autoComplete="off"
                                    name="Bin_MaxWt"
                                    value={this.state.Bin_MaxWt === 0 ? "" : this.state.Bin_MaxWt}
                                    onChange={this.handleChange}
                                />
                                <label>{t('LocationManger.Max_Wt')}</label>
                                <span className="required-label"></span>
                            </div>
                        </Col>
                    </Row>
                    <Row gutter={16}>
                        <Col className="gutter-row" span={8}>
                            <div className="divFlex">
                                <Select defaultValue={t('LocationManger.Rack_Location')} style={{ width: 120 }} onChange={(event) => this.LocationTypeID(event)} getPopupContainer={(trigger: any) => trigger.parentElement}>
                                    <Option value="11">{t('LocationManger.Rack_Location')}</Option>
                                    <Option value="12">{t('LocationManger.Kitting_Location')}</Option>
                                </Select>
                                <label className="required-label-dropdown-label">{t('LocationManger.Location_Type')}</label>
                            </div>
                        </Col>
                    </Row>
                    <Row gutter={25}>
                        <Col className="gutter-row" span={4}>
                            <div className="LocationImage">
                            </div>
                        </Col>
                        <Col className="gutter-row" span={5}>
                            <div className="LocationImage_edit">
                                <Tooltip placement="top" title={t('LocationManger.ActiveLocation')}>
                                    <span onClick={this.ActiveLocation}>{ActiveLocation}</span>
                                </Tooltip>
                            </div>
                        </Col>
                        <Col className="gutter-row" span={5}>
                            <div className="LocationImage_edit">
                                <Tooltip placement="top" title={t('LocationManger.Allow_Mixed_SKU')}>
                                    <span onClick={this.QuarantineLocation}>{QLocation}</span>
                                </Tooltip>
                            </div>
                        </Col>
                        <Col className="gutter-row" span={5}>
                            <div className="LocationImage_edit">
                                <Tooltip placement="top" title={t('LocationManger.Quarantine_Location')}>
                                    <span onClick={this.AllowMixedMaterial}>{AllowMMaterial}</span>
                                </Tooltip>
                            </div>
                        </Col>
                        <Col className="gutter-row" span={5}>
                            <div className="LocationImage_edit">
                                <Tooltip placement="top" title={t('LocationManger.Fast_Moving_Location')}>
                                    <span onClick={this.FastMovingLocation}>{FastMLocation}</span>
                                </Tooltip>
                            </div>
                        </Col>
                    </Row>
                </Modal>
                <Modal
                    title={t('LocationManger.Print_New_Labels')}
                    visible={this.state.visibleBulkPrint}
                    onOk={this.handleok}
                    onCancel={this.handleCancel}
                    footer={[
                        <Button key="close" onClick={this.handleCancel}>
                            {t('LocationManger.Close')} <CloseOutlined />
                        </Button>,
                        <Button key="Print" onClick={() => this.BulkPrint()}>
                            {t('LocationManger.Print')}<PrinterFilled />
                        </Button>,
                    ]}
                >
                    <Row gutter={24}>
                        <Col className="gutter-row" span={12}>
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.BM_RackDropdownData}
                                    onValueSelect={this.onSelectRackBulk}
                                    AutocompleteOnChange={this.RackBulkAutoComplete}
                                    defaultValue={this.state.Rack}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.Rack}
                                    label={t('LocationManger.Rack')}
                                />
                                <SearchOutlined className="Icon_Align" />
                                <span className="required-label"></span>
                            </div>
                        </Col>
                        <Col className="gutter_row " span={12}>
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.BM_ColumnDropdownData}
                                    onValueSelect={this.onSelectColumnbulk}
                                    AutocompleteOnChange={this.ColumnBulkAutoComplete}
                                    defaultValue={this.state.Column1}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.Column1}
                                    label={t('LocationManger.Columns_Bay')}
                                />
                                <SearchOutlined className="Icon_Align" />
                            </div>
                        </Col>
                    </Row>
                    <Row gutter={24}>
                        <Col className="gutter-row" span={12}>
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.BM_LevelDropdownData}
                                    onValueSelect={this.onSelectLevelbulk}
                                    AutocompleteOnChange={this.LevelbulkAutoComplete}
                                    defaultValue={this.state.Level1}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.Level1}
                                    label={t('LocationManger.Level_Beam')}
                                />
                                <SearchOutlined className="Icon_Align" />
                            </div>
                        </Col>
                        <Col className="gutter-row" span={12}>
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.dropdownData}
                                    onValueSelect={this.onSelectBinPrint}
                                    AutocompleteOnChange={this.BinPrintAutoComplete}
                                    defaultValue={this.state.BinPrint}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.BinPrint}
                                    label={t('LocationManger.Bin')}
                                />
                                <SearchOutlined className="Icon_Align" />
                            </div>
                        </Col>
                        {/* <Col className="gutter-row" span={6}>
                            <div className="divFlex">
                                <input type="text" required autoComplete="off"
                                // name="Bin_Length"
                                // defaultValue={this.state.Bin_Length}
                                // onChange={this.handleChange}
                                />
                                <label>Bin</label>
                            </div>
                        </Col> */}
                    </Row>
                </Modal>
            </div>
        )
    }
}
export default withTranslation()(LocationManager)

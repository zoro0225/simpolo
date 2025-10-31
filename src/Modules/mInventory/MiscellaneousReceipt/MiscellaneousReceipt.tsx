import { Layout, Row, Col, Button, Table, Card, Select } from 'antd';
import React from 'react';
import { SearchOutlined, VerticalAlignBottomOutlined, CalendarOutlined } from '@ant-design/icons';
import { IDetailsProps, IKeyValueData } from './MiscellaneousReceiptUtils';
import { Service } from '../../../common/axiosSetup';
import StickyText from '../../../common/StickyText/StickyText';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { MiscellaneousReceiptStoreCreation } from './MiscellaneousReceiptStore.store';
import { MiscellaneousReceiptService } from './MiscellaneousReceiptService.service';
import { observer } from 'mobx-react';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';

const { Content } = Layout;
const { Option } = Select;
@observer
class MiscellaneousReceipt extends React.Component<any, IDetailsProps> {
    columns: any = [];
    CommonAutocompleteServiceobj: CommonAutoCompleteServices;
    Service: Service;
    WarehouseDropdownEntityObject: any = [];
    TenantDropdownEntityObject: any = [];
    MaterialDropdownEntityObject: any = [];
    LoadMaterialDetailsEntityObject: any = [];
    PalletCodeDropdownEntityObject: any = [];
    StorageLocationDropdownEntityObject: any = [];
    ReceiveServiceObj: MiscellaneousReceiptService;
    ReceiveEntityObject: any = [];
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        this.ReceiveServiceObj = new MiscellaneousReceiptService();
        this.CommonAutocompleteServiceobj = new CommonAutoCompleteServices();
        this.handleChange = this.handleChange.bind(this);
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            WHDropdownData: [],
            TenantDropdownData: [],
            MaterialDropdownData: [],
            LocationDropdownData: [],
            PalletDropdownData: [],
            SLocDropdownData: [],
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            WarehouseID: 0,
            WHCode: '',
            TenantID: 0,
            TenantCode: '',
            MaterialMasterID: 0,
            MCode: '',
            UoM: '',
            MDescription: '',
            LocationID: 0,
            Location: '',
            CartonCode: '',
            CartonID: 0,
            Id: 0,
            Code: "",
            POQuantity: 0,
            IsDamaged: 0,
            HasDiscipency: 0,
            Remarks: '',
            StorageLocationID: 0,
            UpdatedBy: 0,
            BatchNo: '',
            SerialNo: '',
            ProjectRefNo: '',
            MfgDate: '',
            ExpDate: '',
            MRP: 0,
            MMID: 0,
            MfgDateIsTrue: false,
            ExpDateIsTrue: false,
            SerialNoIsTrue: false,
            BatchNoIsTrue: false,
            MRPIsTrue: false,
            ProjectRefNoIsTrue: false,
            GradeDropdownData: [],
            Grade: ""
        }
        this.columns = [
            { title: `${this.props.t('MiscellaneousReceipt.Location')}`, dataIndex: 'Location' },
            { title: `${this.props.t('MiscellaneousReceipt.Pallet_Code')}`, dataIndex: 'CartonCode' },
            { title: `${this.props.t('MiscellaneousReceipt.Quantity')}`, dataIndex: 'AVAILABLE', align: 'right' },
            { title: `${this.props.t('MiscellaneousReceipt.Storage_Location')}`, dataIndex: 'Code' },
            { title: `${this.props.t('MiscellaneousReceipt.Batch_No')}`, dataIndex: 'BatchNo' },
            { title: `${this.props.t('StockAdjustment.Grade')}`, dataIndex: 'Grade' },
            { title: `${this.props.t('MiscellaneousReceipt.Mfg_Date')}`, dataIndex: 'MfgDate' },
            { title: `${this.props.t('MiscellaneousReceipt.Exp_Date')}`, dataIndex: 'ExpDate' },
            { title: `${this.props.t('MiscellaneousReceipt.Serial_No')}`, dataIndex: 'SerialNo' },
            { title: `${this.props.t('MiscellaneousReceipt.Proj_Ref_No')}`, dataIndex: 'ProjectRefNo' },
            { title: `${this.props.t('MiscellaneousReceipt.MRP')}`, dataIndex: 'MRP', align: 'right' }
        ];
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            WHDropdownData: [],
            TenantDropdownData: [],
            MaterialDropdownData: [],
            LocationDropdownData: [],
            PalletDropdownData: [],
            SLocDropdownData: [],
            GradeDropdownData: []
        })
    }
    WarehouseAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ WarehouseID: 0, WHCode: "", TenantID: 0, TenantCode: "", MaterialMasterID: 0, MCode: "" });
        }
        this.ClearDropdownData();
        this.WarehouseDropdownEntityObject = {
            "prefix": prefix,
            "UserId": this.UserInfo.UserID
        }
        const res: any = await this.CommonAutocompleteServiceobj.GetWHDropdown_UserDropdownService(this.WarehouseDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].WarehouseID, value: getData[i].WHCode })
            }
        }
        this.setState({ WHDropdownData: tempData, sticky_show: false });
    }
    onSelectWarehouse = (data: IKeyValueData[]) => {
        this.setState({ WarehouseID: data[0].key, WHCode: data[0].value })
        this.ClearDropdownData();
    }
    TenantAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ TenantID: 0, TenantCode: "", MaterialMasterID: 0, MCode: "" });
        }
        this.ClearDropdownData();
        if (this.state.WarehouseID === null || this.state.WarehouseID === undefined || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousReceipt_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        this.TenantDropdownEntityObject = {
            "prefix": prefix,
            "whid": this.state.WarehouseID
        }
        const res: any = await this.CommonAutocompleteServiceobj.GetTenantsDropdown_WarehouseService(this.TenantDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].TenantID, value: getData[i].TenantCode })
            }
        }
        this.setState({ TenantDropdownData: tempData, sticky_show: false });
    }
    onSelectTenant = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantCode: data[0].value })
        this.ClearDropdownData();
    }
    MaterialAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ MaterialMasterID: 0, MCode: "" });
        }
        this.ClearDropdownData();
        if (this.state.TenantID === null || this.state.TenantID === undefined || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousReceipt_StickyMsg.Please_Select_Tenant')}`);
            return false;
        }
        this.MaterialDropdownEntityObject = {
            "prefix": prefix,
            "TenantID": this.state.TenantID,
            "accountID": this.UserInfo.AccountID
        }
        const res: any = await this.CommonAutocompleteServiceobj.getMaterialForMiscReceiptDropdownService(this.MaterialDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].MaterialMasterID, value: getData[i].MCode })
            }
        }
        this.setState({ MaterialDropdownData: tempData, sticky_show: false });
    }
    onSelectMaterial = (data: IKeyValueData[]) => {
        this.setState({ MaterialMasterID: data[0].key, MCode: data[0].value })
        this.ClearDropdownData();
    }
    LocationAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ LocationID: 0, Location: "", CartonID: 0, CartonCode: "" });
        }
        this.ClearDropdownData();
        let LocationDropdownEntityObject: any = {
            prefix: prefix,
            materialMasterID: this.state.MMID,
            WarehouseID: this.state.WarehouseID
        }
        const res: any = await this.CommonAutocompleteServiceobj.getLocationDropdownService(LocationDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].LocationID, value: getData[i].Location === null ? "" : getData[i].Location })
            }
        }
        this.setState({ LocationDropdownData: tempData, sticky_show: false });
    }
    onSelectLocation = (data: IKeyValueData[]) => {
        this.setState({ LocationID: data[0].key, Location: data[0].value })
        this.ClearDropdownData();
    }
    PalletCodeAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ CartonID: 0, CartonCode: "" });
        }
        this.ClearDropdownData();
        this.PalletCodeDropdownEntityObject = {
            "Location": this.state.LocationID,
            "TenantID": this.state.TenantID,
            "WarehouseId": this.state.WarehouseID,
            "Prefix": prefix,
            "UserId": this.UserInfo.UserID
        }
        const res: any = await this.CommonAutocompleteServiceobj.getPalletCodeDropdownService(this.PalletCodeDropdownEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].CartonID, value: getData[i].CartonCode })
            }
        }
        this.setState({ PalletDropdownData: tempData, sticky_show: false });
    }
    onSelectPalletCode = (data: IKeyValueData[]) => {
        this.setState({ CartonID: data[0].key, CartonCode: data[0].value })
        this.ClearDropdownData();
    }
    StorageLocationAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ Id: 0, Code: "" });
        }
        this.ClearDropdownData();
        const res: any = await this.CommonAutocompleteServiceobj.GetStorageLoactionsForGoodsInService("");
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].Id, value: getData[i].Code })
            }
        }
        this.setState({ SLocDropdownData: tempData, sticky_show: false });
    }
    onSelectStorageLocation = (data: IKeyValueData[]) => {
        this.setState({ Id: data[0].key, Code: data[0].value })
        this.ClearDropdownData();
    }
    ToGradeAutoComplete = async (prefix: string) => {
            if (prefix === '') {
                this.setState({ Grade: '', sticky_show: false });
            }
            let GetGradeListByBatchEntityObject = {
                prefix: prefix,
            }
            const GradeResult: any = await this.CommonAutocompleteServiceobj.getMGrades(GetGradeListByBatchEntityObject);
            if (GradeResult.status === 200) {
                var GradeData = JSON.parse(GradeResult.data.result);
                var tempData = [];
                if (GradeData.length) {
                    for (var i = 0; i < GradeData.length; i++) {
                        tempData.push({ key: GradeData[i].GradeId, value: GradeData[i].Grade })
                    }
                    this.setState({ GradeDropdownData: tempData, sticky_show: false });
                }
                else {
                    this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.No_Data_Found'));
                }
            }
            else {
                this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
            }
        }
        onSelectToGrade = async (data: IKeyValueData[]) => {
            this.setState({ Grade: data[0].value, sticky_show: false })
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
    async ReceiveData() {
        var POQuantity = Number(this.state.POQuantity);
        if (POQuantity === null || POQuantity === undefined || POQuantity === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousReceipt_StickyMsg.Please_enter_Quantity')}`);
            return false;
        }
        if (this.state.LocationID === null || this.state.LocationID === undefined || this.state.LocationID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousReceipt_StickyMsg.Please_Select_Location')}`);
            return false;
        }
        if (this.state.CartonCode === null || this.state.CartonCode === undefined || this.state.CartonCode === '') {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousReceipt_StickyMsg.Please_Select_Pallet')}`);
            return false;
        }
        if (this.state.Id === null || this.state.Id === undefined || this.state.Id === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousReceipt_StickyMsg.Please_Select_Storage_Location')}`);
            return false;
        }
        // if (this.state.BatchNoIsTrue === true) {
        //     if (this.state.BatchNo === null || this.state.BatchNo === undefined || this.state.BatchNo === "") {
        //         this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousReceipt_StickyMsg.Please_enter_Batch_No')}`);
        //         return false;
        //     }
        // }
        if (this.state.BatchNo === null || this.state.BatchNo === undefined || this.state.BatchNo === "") {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousReceipt_StickyMsg.Please_enter_Batch_No')}`);
            return false;
        }
        if (this.state.Grade === null || this.state.Grade === undefined || this.state.Grade === "") {
            this.stickyText(true, 'warning', 'Warning', 'Please select Grade');
            return false;
        }
        if (this.state.MfgDate === null || this.state.MfgDate === undefined || this.state.MfgDate === "") {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousReceipt_StickyMsg.Please_select_Mfg_Dt')}`);
            return false;
        }
        if (this.state.ExpDateIsTrue === true) {
            if (this.state.ExpDate === null || this.state.ExpDate === undefined || this.state.ExpDate === "") {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousReceipt_StickyMsg.Please_select_Exp_Dt')}`);
                return false;
            }
        }
        if (this.state.MfgDate !== "" && this.state.ExpDate !== "") {
            const MfgDate = new Date(this.state.MfgDate);
            const ExpDate = new Date(this.state.ExpDate);
            if (MfgDate > ExpDate) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousReceipt_StickyMsg.Please_enter_valid_Mfg_date_and_Exp_date')}`);
                return false;
            }
        }
        if (this.state.SerialNoIsTrue === true) {
            if (this.state.SerialNo === null || this.state.SerialNo === undefined || this.state.SerialNo === "") {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousReceipt_StickyMsg.Please_enter_Serial_No')}`);
                return false;
            }
        }
        if (this.state.SerialNo !== "") {
            if (this.state.POQuantity > 1) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousReceipt_StickyMsg.Quantity_should_not_be_more_than_1_when_serial_exists')}`);
                return false;
            }
        }
        if (this.state.ProjectRefNoIsTrue === true) {
            if (this.state.ProjectRefNo === null || this.state.ProjectRefNo === undefined || this.state.ProjectRefNo === "") {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousReceipt_StickyMsg.Please_enter_Proj_Ref_No')}`);
                return false;
            }
        }
        if (this.state.MRPIsTrue === true) {
            if (this.state.MRP === null || this.state.MRP === undefined || this.state.MRP === 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousReceipt_StickyMsg.Please_enter_MRP')}`);
                return false;
            }
            var MRP = Number(this.state.MRP);
            if (MRP <= 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousReceipt_StickyMsg.MRP_should_be_greater_than_0')}`);
                return false;
            }
        }
        else {
            if (this.state.MRP < 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousReceipt_StickyMsg.MRP_should_be_greater_than_0')}`);
                return false;
            }
        }
        if (this.state.Remarks === null || this.state.Remarks === undefined || this.state.Remarks === '') {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousReceipt_StickyMsg.Please_Enter_Remarks')}`);
            return false;
        }
        this.ReceiveEntityObject = {
            "TenantID":this.state.TenantID,
            "MaterialMasterID": this.state.MaterialMasterID,
            "MCode": this.state.MCode,
            "POQunatity": POQuantity.toString(),
            "LOCATION": this.state.Location,
            "IsDamaged": this.state.IsDamaged,
            "HasDiscipency": this.state.HasDiscipency,
            "Remarks": this.state.Remarks.trim(),
            "StorageLocationID": this.state.Id,
            "BatchNo": this.state.BatchNo.trim(),
            "SerialNo": this.state.SerialNo.trim(),
            "ProjectRefNo": this.state.ProjectRefNo.trim(),
            "MfgDate": this.state.MfgDate,
            "ExpDate": this.state.ExpDate,
            "MRP": this.state.MRP.toString(),
            "UpdatedBy": this.UserInfo.UserID,
            "CartonID": this.state.CartonID,
            "WareHouseId": this.state.WarehouseID,
            "UniqueID": this.UserInfo.UserID,
            "ltBaseUOM":this.state.UoM,
            "Grade":this.state.Grade
        }
        const res: any = await this.ReceiveServiceObj.ReceiveService(this.ReceiveEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data?.result)
            if (getData === 1) {
                this.stickyText(true, 'success', 'Success', `${this.props.t('MiscellaneousReceipt_StickyMsg.Received_Successfully')}`);
                setTimeout(() => {
                    this.setState({
                        POQuantity: 0,
                        Location: "",
                        LocationID: 0,
                        CartonCode: '',
                        CartonID: 0,
                        Id: 0,
                        Code: '',
                        BatchNo: "",
                        MfgDate: "",
                        ExpDate: '',
                        SerialNo: '',
                        ProjectRefNo: '',
                        MRP: 0,
                        Remarks: '',
                        sticky_show: false
                    })
                    this.GetSearchList();
                }, 3000)
            }
            else if (getData === -1) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousReceipt_StickyMsg.Serial_No_should_be_unique')}`);
                return false;
            }
            else if (getData === -2) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousReceipt_StickyMsg.Supplier_Not_created')}`);
                return false;
            }
            else if (getData === -3) {
                this.stickyText(true, 'warning', 'Warning', "QAD Error");
                return false;
            }
            else if (getData === -4) {
                this.stickyText(true, 'warning', 'Warning', "Connection Error");
                return false;
            }
            else {
                this.stickyText(true, 'warning', 'Warning', "Error while processing");
                return false;
            }
        }
    }
    async GetSearchList() {
        if (this.state.WarehouseID === null || this.state.WarehouseID === undefined || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousReceipt_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        if (this.state.TenantID === null || this.state.TenantID === undefined || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousReceipt_StickyMsg.Please_Select_Tenant')}`);
            return false;
        }
        if (this.state.MaterialMasterID === null || this.state.MaterialMasterID === undefined || this.state.MaterialMasterID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousReceipt_StickyMsg.Please_Select_SKU')}`);
            return false;
        }
        this.LoadMaterialDetailsEntityObject = {
            "WarehouseID": this.state.WarehouseID,
            "TenantID": this.state.TenantID,
            "MaterialMasterID": this.state.MaterialMasterID
        }
        var getData: any = await MiscellaneousReceiptStoreCreation.getLoadMaterialDetails(this.LoadMaterialDetailsEntityObject);
        this.setState({ ...this.state, ...getData[0] })
        if (getData.length === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousReceipt_StickyMsg.No_data_found')}`);
        }
        MiscellaneousReceiptStoreCreation.getMiscellaneousReceiptStore(this.LoadMaterialDetailsEntityObject)
    }
    async componentDidMount() {
        document.title = "FalconWMS - Miscellaneous Receipt";
        MiscellaneousReceiptStoreCreation.ClearStore();
    }
    public handleChange = (e: any) => {
        var input = e.target.value.replace(/  +/g, ' ');
        if (input === ' ') {
            input = '';
        }
        if (e.target.name === 'MRP' || e.target.name === 'POQuantity') {
            const re = /^\d{0,4}(\d\.\d?|\.\d)?\d?$/;
            if (input === "" || re.test(input)) {
                this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
            }
        }
        else {
            this.setState({ ...this.state, [e.target.name]: input, sticky_show: false })
        }
    }
    public render() {
        const { t } = this.props;
        const { MiscellaneousReceipt, MiscellaneousReceiptData } = MiscellaneousReceiptStoreCreation;
        return (
            <div>
                <Content>
                    <div className="site-layout-background layout_height" >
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
                        <Card>
                            <Row gutter={16}>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.WHDropdownData}
                                            onValueSelect={this.onSelectWarehouse}
                                            defaultValue={this.state.WHCode}
                                            AutocompleteOnChange={this.WarehouseAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.WHCode}
                                            label={t('MiscellaneousReceipt.Warehouse')}
                                        />
                                        <span className="required-label"></span>
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.TenantDropdownData}
                                            onValueSelect={this.onSelectTenant}
                                            defaultValue={this.state.TenantCode}
                                            AutocompleteOnChange={this.TenantAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.TenantCode}
                                            label={t('MiscellaneousReceipt.Tenant')}
                                        />
                                        <span className="required-label"></span>
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.MaterialDropdownData}
                                            onValueSelect={this.onSelectMaterial}
                                            defaultValue={this.state.MCode}
                                            AutocompleteOnChange={this.MaterialAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.MCode}
                                            label={t('MiscellaneousReceipt.SKU')}
                                        />
                                        <span className="required-label"></span>
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row button-alignment" span={6}>
                                    <Button onClick={() => this.GetSearchList()}>{t('MiscellaneousReceipt.Search')}<SearchOutlined /></Button>
                                </Col>
                            </Row><br />
                            {
                                MiscellaneousReceiptData.length !== 0 ?
                                    <>
                                        <Row gutter={16}>
                                            <Col className="gutter-row" span={12}>
                                                <p><span className="Misc_Text">{t('MiscellaneousReceipt.Description')}</span> {this.state.MDescription}</p>
                                            </Col>
                                            <Col className="gutter-row" span={12}>
                                                <p><span className="Misc_Text">{t('MiscellaneousReceipt.BUoM_Qty')}</span> {this.state.UoM}</p>
                                            </Col>
                                        </Row>
                                        <Row gutter={16}>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <input type="text" required autoComplete='off'
                                                        name="POQuantity"
                                                        value={this.state.POQuantity !== 0 ? this.state.POQuantity : ''}
                                                        onChange={this.handleChange}
                                                    />
                                                    <label>{t('MiscellaneousReceipt.Quantity_Received')}</label>
                                                    <span className="required-label"></span>
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <Autocomplete
                                                        options={this.state.LocationDropdownData}
                                                        onValueSelect={this.onSelectLocation}
                                                        defaultValue={this.state.Location}
                                                        AutocompleteOnChange={this.LocationAutoComplete}
                                                        aPICallRequired={true}
                                                        PrefixMinLenght={0}
                                                        key={this.state.Location}
                                                        label={t('MiscellaneousReceipt.Location')}
                                                    />
                                                    <span className="required-label"></span>
                                                    <SearchOutlined className="Icon_Align" />
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <Autocomplete
                                                        options={this.state.PalletDropdownData}
                                                        onValueSelect={this.onSelectPalletCode}
                                                        defaultValue={this.state.CartonCode}
                                                        AutocompleteOnChange={this.PalletCodeAutoComplete}
                                                        aPICallRequired={true}
                                                        PrefixMinLenght={0}
                                                        key={this.state.CartonCode}
                                                        label={t('MiscellaneousReceipt.Pallet_Code')}
                                                    />
                                                    <span className="required-label"></span>
                                                    <SearchOutlined className="Icon_Align" />
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <Autocomplete
                                                        options={this.state.SLocDropdownData}
                                                        onValueSelect={this.onSelectStorageLocation}
                                                        defaultValue={this.state.Code}
                                                        AutocompleteOnChange={this.StorageLocationAutoComplete}
                                                        aPICallRequired={true}
                                                        PrefixMinLenght={0}
                                                        key={this.state.Code}
                                                        label={t('MiscellaneousReceipt.Storage_Location')}
                                                    />
                                                    <span className="required-label"></span>
                                                    <SearchOutlined className="Icon_Align" />
                                                </div>
                                            </Col>
                                        </Row>
                                        <Row gutter={16}>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <input type="text" required autoComplete='off'
                                                        name="BatchNo"
                                                        maxLength={20}
                                                        value={this.state.BatchNo}
                                                        onChange={this.handleChange}
                                                    />
                                                    <label>{t('MiscellaneousReceipt.Batch_No')}</label>
                                                    {/* {
                                                        this.state.BatchNoIsTrue ?
                                                            <span className="required-label"></span>
                                                            : ""
                                                    } */}
                                                    <span className="required-label"></span>
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex ">
                                                    <Autocomplete
                                                        options={this.state.GradeDropdownData}
                                                        onValueSelect={this.onSelectToGrade}
                                                        defaultValue={this.state.Grade}
                                                        AutocompleteOnChange={this.ToGradeAutoComplete}
                                                        aPICallRequired={true}
                                                        PrefixMinLenght={0}
                                                        key={this.state.Grade}
                                                        label={this.props.t('StockAdjustment.Grade')}
                                                    />
                                                    <SearchOutlined className="Icon_Align" />
                                                    <span className="required-label"></span>
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <input type="Date" autoComplete='off'
                                                        name="MfgDate"
                                                        max={this.state.ExpDate === "" ? new Date().toISOString().split('T')[0] : this.state.ExpDate}
                                                        value={this.state.MfgDate}
                                                        onChange={this.handleChange}
                                                    />
                                                    <label>{t('MiscellaneousReceipt.Mfg_Date')}</label>
                                                    <CalendarOutlined className="Icon_Align" />
                                                    <span className="required-label"></span>
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <input type="Date" autoComplete='off'
                                                        name="ExpDate"
                                                        value={this.state.ExpDate}
                                                        onChange={this.handleChange}
                                                        min={this.state.MfgDate}
                                                    />
                                                    <label>{t('MiscellaneousReceipt.Exp_Date')}</label>
                                                    <CalendarOutlined className="Icon_Align" />
                                                    {
                                                        this.state.ExpDateIsTrue ?
                                                            <span className="required-label"></span>
                                                            : ""
                                                    }
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <input type="text" required autoComplete='off'
                                                        name="SerialNo"
                                                        value={this.state.SerialNo}
                                                        maxLength={40}
                                                        onChange={this.handleChange}
                                                    />
                                                    <label>{t('MiscellaneousReceipt.Serial_No')}</label>
                                                    {
                                                        this.state.SerialNoIsTrue ?
                                                            <span className="required-label"></span>
                                                            : ""
                                                    }
                                                </div>
                                            </Col>
                                        {/* </Row>
                                        <Row gutter={16}> */}
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <input type="text" required autoComplete='off'
                                                        name="ProjectRefNo"
                                                        value={this.state.ProjectRefNo}
                                                        maxLength={20}
                                                        onChange={this.handleChange}
                                                    />
                                                    <label>{t('MiscellaneousReceipt.Proj_Ref_No')}</label>
                                                    {
                                                        this.state.ProjectRefNoIsTrue ?
                                                            <span className="required-label"></span>
                                                            : ""
                                                    }
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <input type="text" required autoComplete='off'
                                                        name="MRP"
                                                        maxLength={6}
                                                        value={this.state.MRP === 0 ? "" : this.state.MRP}
                                                        onChange={this.handleChange}
                                                    />
                                                    <label>{t('MiscellaneousReceipt.MRP')}</label>
                                                    {
                                                        this.state.MRPIsTrue ?
                                                            <span className="required-label"></span>
                                                            : ""
                                                    }
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <input type="text" required autoComplete='off'
                                                        name="Remarks"
                                                        value={this.state.Remarks}
                                                        maxLength={200}
                                                        onChange={this.handleChange}
                                                    />
                                                    <label>{t('MiscellaneousReceipt.Remarks')}</label>
                                                    <span className="required-label"></span>
                                                </div>
                                            </Col>
                                        </Row>
                                        <Row>
                                            <Col span={18}></Col>
                                            <Col className="gutter-row button-alignment" span={6}>
                                                <Button onClick={() => this.ReceiveData()}>{t('MiscellaneousReceipt.Received')}<VerticalAlignBottomOutlined /></Button>
                                            </Col>
                                        </Row>
                                        <Row gutter={16}>
                                            <Col className="gutter-row" span={21}></Col>
                                        </Row>
                                        <Row gutter={16}>
                                            <Col span={24} className='Table_Scroll'>
                                                <Table
                                                    rowKey="UniqueID"
                                                    className="table-striped-rows MisReceipt"
                                                    columns={this.columns}
                                                    dataSource={MiscellaneousReceipt}
                                                    pagination={{
                                                        pageSizeOptions: pageSizeOptions,
                                                        showSizeChanger: true,
                                                        defaultPageSize: 25,
                                                        hideOnSinglePage: MiscellaneousReceipt !== undefined ? MiscellaneousReceipt.length <= 25 ? true : false : true
                                                    }}
                                                />
                                            </Col>
                                        </Row>
                                    </>
                                    : <></>
                            }
                        </Card>
                    </div>
                </Content>
            </div>
        )
    }
}
export default withTranslation()(MiscellaneousReceipt)
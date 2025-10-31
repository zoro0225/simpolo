import { observer } from 'mobx-react';
import 'antd/dist/antd.css';
import * as XLSX from "xlsx-color";
import { Row, Col, Button, message } from 'antd';
import { SearchOutlined, ClearOutlined, SaveOutlined, CalendarOutlined } from '@ant-design/icons';
import { Service } from '../../../common/axiosSetup';
import React from 'react';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import StickyText from '../../../common/StickyText/StickyText';
import { InboundDetailsStoreCreation } from './InboundDetailsStore.store';
import moment from 'moment';
import { InboundDetailsService } from './InboundDetailsService.service';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { InboundBasicDataEntityObject } from './InboundDetailsUtils';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
interface IKeyValueData {
    key: number,
    value: string
}

interface IInboundDetails {
    excelData: any;
    AccountDropdownData: IKeyValueData[],
    WHDropdownData: IKeyValueData[],
    TenantDropdownData: IKeyValueData[],
    ShipmentTypeDropdownData: IKeyValueData[],
    SupplierDropdownData: IKeyValueData[],
    AccountID: number,
    InboundID: number,
    Account: string,
    WarehouseID: number,
    WHCode: string,
    TenantID: number,
    TenantName: string,
    DocReceivedDate: string,
    ShipmentTypeID: number,
    ShipmentType: string,
    SupplierID: number,
    Path: string,
    SupplierName: string,
    ConsignmentNoteType: string,
    ConsignmentNoteTypeValue: string,
    ConsignmentNoteTypeValue_No: string,
    ConsignmentNoteTypeDate: string,
    NoofPackagesInDocument: number,
    sticky_show: boolean,
    sticky_message: string,
    sticky_type: string,
    sticky_title: string,
    StoreRefNo: number
    GrossWeight: number,
    CBM: number
    FreightInvoiceNo: string
    FreightInvoiceDate: string
    FreightAmount: number
    ClearanceInvoiceNo: string
    ClearanceInvoiceDate: string
    ClearanceAmount: number
    PriorityDateTime: string
    InboundStatusID: number
    InboundStatus: string
    IsChargesRequired: boolean
    PriorityLevel: string
    Remarks: string
    PriorityDate: string,
    PriorityTime: string,
    PriorityLevelValue: string,
    bitecode: string,
    file: any,
    baseURL: string
    StatebaseURL: string
    FileName: string,
    filepath: string,
    ResourcePath: string
}

@observer
class BasicDataComponent extends React.Component<any, IInboundDetails>{
    columns: any = [];
    Service: Service;
    InboundDetailsServiceObj: InboundDetailsService;
    CommonAutocompleteServiceobj: CommonAutoCompleteServices;
    AccountDropdownEntityObject: any = [];
    WarehouseEntityObject: any = [];
    TenantEntityObject: any = [];
    ShipmentTypeEntityObject: any = [];
    SupplierEntityObject: any = [];
    ConsignmentNoteTypesEntityObject: any = [];
    ClearanceCompanyEntityObject: any = [];
    FreightCompanyEntityObject: any = [];
    SaveUpdateIBBasicDataEntityObject: any = [];
    data1: any = [];
    UserInfo: UserInfoEntity;
    InboundBasicData: any;
    //TotalCount:any = 1;
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        this.InboundDetailsServiceObj = new InboundDetailsService();
        this.CommonAutocompleteServiceobj = new CommonAutoCompleteServices();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            excelData: [],
            AccountDropdownData: [],
            WHDropdownData: [],
            TenantDropdownData: [],
            ShipmentTypeDropdownData: [],
            SupplierDropdownData: [],
            sticky_show: false,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',
            InboundID: 0,
            AccountID: 0,
            Account: '',
            WarehouseID: 0,
            WHCode: '',
            TenantID: 0,
            Path: '',
            TenantName: '',
            DocReceivedDate: '',
            ShipmentTypeID: 0,
            ShipmentType: '',
            SupplierID: 0,
            SupplierName: '',
            ConsignmentNoteType: '',
            ConsignmentNoteTypeValue: '',
            ConsignmentNoteTypeValue_No: '',
            ConsignmentNoteTypeDate: '',
            NoofPackagesInDocument: 0,
            StoreRefNo: 0,
            GrossWeight: 0,
            CBM: 0,
            FreightInvoiceNo: '',
            FreightInvoiceDate: '',
            FreightAmount: 0,
            ClearanceInvoiceNo: '',
            ClearanceInvoiceDate: '',
            ClearanceAmount: 0,
            PriorityDateTime: '',
            InboundStatusID: 0,
            InboundStatus: '',
            IsChargesRequired: false,
            PriorityLevel: '',
            Remarks: '',
            PriorityDate: "",
            PriorityTime: "",
            PriorityLevelValue: "",
            bitecode: '',
            file: [],
            baseURL: "",
            StatebaseURL: "",
            FileName: '',
            filepath: "",
            ResourcePath: ""
        }
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            AccountDropdownData: [],
            WHDropdownData: [],
            TenantDropdownData: [],
            ShipmentTypeDropdownData: [],
            SupplierDropdownData: []
        })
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
    AccountAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ AccountID: 0, Account: '' });
        }
        this.ClearDropdownData();
        this.AccountDropdownEntityObject = {
            "prefix": prefix
        }
        const res: any = await this.CommonAutocompleteServiceobj.getAccountDropdownService(this.AccountDropdownEntityObject);
        var getData = JSON.parse(res.data.entityObject.result);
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

    WarehouseAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ WarehouseID: 0, WHCode: '', TenantID: 0, TenantName: '', SupplierID: 0, SupplierName: "" });
        }
        this.ClearDropdownData();
        this.WarehouseEntityObject = {
            "prefix": prefix,
            "userid": this.UserInfo.UserID
        }
        const res: any = await this.CommonAutocompleteServiceobj.GetWHDropdown_UserDropdownService(this.WarehouseEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].WarehouseID, value: getData[i].WHCode })
            }
        }
        this.setState({ WHDropdownData: tempData });
    }
    onSelectWarehouse = (data: IKeyValueData[]) => {
        this.setState({ WarehouseID: data[0].key, WHCode: data[0].value })
        this.ClearDropdownData();
    }

    TenantAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ TenantID: 0, TenantName: '', SupplierID: 0, SupplierName: "" });
        }
        this.ClearDropdownData();
        if (this.state.WarehouseID === null || this.state.WarehouseID === undefined || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('BasicDataComponent_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        this.TenantEntityObject = {
            "prefix": prefix,
            "whid": this.state.WarehouseID
        }
        const res: any = await this.CommonAutocompleteServiceobj.GetTenantDropdown_WarehouseService(this.TenantEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].TenantID, value: getData[i].TenantName })
            }
        }
        this.setState({ TenantDropdownData: tempData });
    }
    onSelectTenant = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantName: data[0].value })
        this.ClearDropdownData();
    }

    ShipmentTypeAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ ShipmentTypeID: 0, ShipmentType: '' });
        }
        this.ClearDropdownData();
        this.ShipmentTypeEntityObject = {
            "prefix": prefix
        }
        const res: any = await this.CommonAutocompleteServiceobj.GetShipmentTypeService(this.ShipmentTypeEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].ShipmentTypeID, value: getData[i].ShipmentType })
            }
        }
        this.setState({ ShipmentTypeDropdownData: tempData });
    }
    onSelectShipmentType = (data: IKeyValueData[]) => {
        this.setState({ ShipmentTypeID: data[0].key, ShipmentType: data[0].value })
        this.ClearDropdownData();
    }

    SupplierAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ SupplierID: 0, SupplierName: '' });
        }
        this.ClearDropdownData();
        this.SupplierEntityObject = {
            "prefix": prefix,
            "tenantID": this.state.TenantID,
            "shipmentTypeID": this.state.ShipmentTypeID
        }
        const res: any = await this.CommonAutocompleteServiceobj.GetSupplierService(this.SupplierEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].SupplierID, value: getData[i].supplier })
            }
        }
        this.setState({ SupplierDropdownData: tempData });
    }
    onSelectSupplier = (data: IKeyValueData[]) => {
        this.setState({ SupplierID: data[0].key, SupplierName: data[0].value })
        this.ClearDropdownData();
    }

    onImportExcel = (file: { target: { files: any; }; }) => {

        const { files } = file.target;
        const fileReader = new FileReader();

        fileReader.onload = event => {
            try {

                const { result }: any = event.target;
                const workbook = XLSX.read(result, { type: 'binary' });
                for (const sheet in workbook.Sheets) {
                    if (workbook.Sheets.hasOwnProperty(sheet)) {
                        this.data1 = this.data1.concat(XLSX.utils.sheet_to_json(workbook.Sheets[sheet]));
                        this.setState({ ...this.state, excelData: this.data1 });
                    }
                }
                message.success(`${this.props.t('BasicDataComponent_StickyMsg.Uploaded_Successfully')}`)
            }
            catch (e) {
                message.error(`${this.props.t('BasicDataComponent_StickyMsg.Incorrect_File_Type')}`);
            }
        };
        fileReader.readAsBinaryString(files[0]);
    }
    PriorityLevel = (e: any) => {

        var PriorityLevelValue = ""
        var val = e.target.value;
        if (val === '0') {
            PriorityLevelValue = 'Normal'
        }
        else if (val === '1') {
            PriorityLevelValue = 'Medium'
        }
        else if (val === '2') {
            PriorityLevelValue = 'High'
        }
        else if (val === '3') {
            PriorityLevelValue = 'Highest'
        }
        this.setState({ PriorityLevelValue: PriorityLevelValue, PriorityLevel: val })
    }

    InitiateShipment = async () => {
        const { GetInboundBasicData } = InboundDetailsStoreCreation
        this.InboundBasicData = GetInboundBasicData;
        if (this.InboundBasicData.InboundStatusID === 3) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('BasicDataComponent_StickyMsg.Cannot_change_the_shipment_details_as_shipment_is_Received')}`);
            return false;
        }
        if (this.InboundBasicData.InboundStatusID === 4) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('BasicDataComponent_StickyMsg.Cannot_change_the_shipment_details_as_shipment_is_Verified')}`);
            return false;
        }
        if (this.InboundBasicData.InboundStatusID === 6) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('BasicDataComponent_StickyMsg.Cannot_change_the_shipment_details_as_GRN_Updated')}`);
            return false;
        }
        if (this.state.WarehouseID === null || this.state.WarehouseID === undefined || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('BasicDataComponent_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        if (this.state.TenantID === null || this.state.TenantID === undefined || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('BasicDataComponent_StickyMsg.Please_Select_Tenant')}`);
            return false;
        }
        if (this.state.DocReceivedDate === null || this.state.DocReceivedDate === undefined || this.state.DocReceivedDate === '') {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('BasicDataComponent_StickyMsg.Please_Select_Document_Received_Date')}`);
            return false;
        }
        if (this.state.ShipmentTypeID === null || this.state.ShipmentTypeID === undefined || this.state.ShipmentTypeID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('BasicDataComponent_StickyMsg.Please_Select_Shipment_Type')}`);
            return false;
        }
        if (this.state.SupplierID === null || this.state.SupplierID === undefined || this.state.SupplierID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('BasicDataComponent_StickyMsg.Please_Select_Supplier')}`);
            return false;
        }
        this.SaveUpdateIBBasicDataEntityObject = {
            "storeRefNo": this.state.StoreRefNo === 0 ? 'New' : this.state.StoreRefNo,
            "docReceivedDate": this.state.DocReceivedDate === null ? "" : this.state.DocReceivedDate,
            "shipmentTypeID": this.state.ShipmentTypeID,
            "isChargesRequired": this.state.IsChargesRequired === false ? '0' : '1',
            "supplierID": this.state.SupplierID,
            "consignmentNoteTypeID": "",// Suggested by Anil Kumar.V
            "consignmentNoteTypeValue": this.state.ConsignmentNoteTypeValue_No?.trim(),
            "consignmentNoteTypeDate": this.state.ConsignmentNoteTypeDate === null ? "" : this.state.ConsignmentNoteTypeDate,
            "noofPackagesInDocument": this.state.NoofPackagesInDocument.toString(),
            "grossWeight": this.state.GrossWeight === null ? '' : this.state.GrossWeight.toString(),
            "cbm": this.state.CBM === null ? '' : this.state.CBM.toString(),
            "clearanceCompanyID": "",// Suggested by Anil Kumar.V
            "clearanceInvoiceNo": this.state.ClearanceInvoiceNo === null ? '' : this.state.ClearanceInvoiceNo?.trim(),
            "clearanceInvoiceDate": this.state.ClearanceInvoiceDate === null ? "" : this.state.ClearanceInvoiceDate,
            "clearanceAmount": this.state.ClearanceAmount === null ? '' : this.state.ClearanceAmount.toString(),
            "freightCompanyID": "",// Suggested by Anil Kumar.V
            "freightInvoiceNo": this.state.FreightInvoiceNo === null ?'': this.state.FreightInvoiceNo.trim(),
            "freightInvoiceDate": this.state.FreightInvoiceDate === null ? "" : this.state.FreightInvoiceDate,
            "freightAmount": this.state.FreightAmount === null ? '' : this.state.FreightAmount.toString(),
            "priorityLevel": this.state.PriorityLevel,
            "priorityDateTime": this.state.PriorityDate === null || this.state.PriorityTime === null ? "" : (this.state.PriorityDate.slice(0, 10) + " " + this.state.PriorityTime),
            "remarksBy_Ini": this.state.Remarks,////
            "createdBy": this.UserInfo.UserID,
            "updatedOn": "",
            "updatedBy": this.UserInfo.UserID,
            "accountID": this.UserInfo.AccountID,
            "tenantID": this.state.TenantID,
            "warehouseIDs": this.state.WarehouseID.toString(),
            "inboundID": this.state.InboundID,
            "inboundStatusID": 1,
            "bitecode": this.state.bitecode,
            "fileName": this.state.bitecode === "" ? this.state.ResourcePath : this.state.FileName,
            "loginAccountId": this.UserInfo.AccountID,
            "loginUserId": this.UserInfo.UserID,
            "loginTanentId": this.UserInfo.TenantID,
            "appSSOAccountID": this.UserInfo.SSOUserID
        }

        const res: any = await this.InboundDetailsServiceObj.SaveUpdateIBBasicDataService(this.SaveUpdateIBBasicDataEntityObject)
            if (res.status === 200) {
            var data = res?.data?.result.split(",")
            var boundID = data !== null || data !== undefined ? data[0] : 0
            if (boundID > 0) {
                this.stickyText(true, 'success', 'Success', `${this.props.t('BasicDataComponent_StickyMsg.Successfully_Inbound_Updated')}`);
                setTimeout(() => {
                    this.props.Location.history.push(`${`/Inbound/InboundDetails`}/${boundID}`)
                    this.componentDidMount();
                }, 3000)
                return false;
            }
            else if (boundID === "-2") {
                this.stickyText(true, 'warning', 'Warning', 'You cannot modify the shipment details, once shipment is processed');
                }
            else {
                this.stickyText(true, 'warning', 'Warning', 'Error while creation');
            }
        }
    }
    getBase64 = (file: any) => {
        return new Promise(resolve => {
            let reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => {
                var imgCode: any = "";
                imgCode = reader.result;
                var img_bin = imgCode.split(",")
                this.setState({ bitecode: img_bin[1], sticky_show: false })
                resolve(this.state.StatebaseURL);
                var time = new Date();
                var date = time.getDate();
                var time1 = time.getHours();
                var datetime = date + '_' + time1
                var docName = file.name.split(".")
                var name = this.state.InboundID + "_" + datetime + "." + docName[docName.length - 1]
                this.setState({ FileName: name, sticky_show: false })
                return this.state.FileName
            };
            return this.state.bitecode;
        });
    };
    handleFileInputChange = (e: any) => {
        const myArray = e.target.files[0].name.split(".");
        var ErrorMessage = myArray[myArray.length - 1];
        if (ErrorMessage !== "pdf" && ErrorMessage !== "docx" && ErrorMessage !== "doc") {
            this.setState({ bitecode: "", FileName: "", })
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('BasicDataComponent_StickyMsg.Please_Upload_Valid_Format_File')}`);
            return false;
        }
        this.setState({ filepath: e.target.files[0].name })
        this.setState({ ...this.state, [e.target.files[0]]: e.target.value, sticky_show: false })
        let { file } = this.state;
        file = e.target.files[0];
        this.getBase64(file)
            .then(result => {
                file["base64"] = result;
            })
        this.setState({
            file: e.target.files[0]
        });
    };
    async componentDidMount() {
        this.setState({ sticky_show: false });
        let InboundBasicDataEntityObject: InboundBasicDataEntityObject = {
            InboundId: this.props.inbID,
            LoginAccountId: this.UserInfo.AccountID,
            LoginUserId: this.UserInfo.UserID,
            LoginTanentId: this.UserInfo.TenantID
        }
        if (!isNaN(this.props.inbID)) {
            var GetData = await InboundDetailsStoreCreation.getIbBasicDataStore(InboundBasicDataEntityObject);
            if (GetData.length) {
                var PriorityLevel = '';
                if (GetData[0].PriorityLevel === 0) {
                    PriorityLevel = 'Normal'
                }
                else if (GetData[0].PriorityLevel === 1) {
                    PriorityLevel = 'Medium'
                }
                else if (GetData[0].PriorityLevel === 2) {
                    PriorityLevel = 'High'
                }
                else if (GetData[0].PriorityLevel === 3) {
                    PriorityLevel = 'Highest'
                }
                this.setState({ ...GetData[0], PriorityLevelValue: PriorityLevel, PriorityDate: GetData[0].PriorityDateTime, sticky_show: false });
            }
            else {
                LoginStoreCreation.ErrorURL(true)
            }
        }
    }
    public handleChange = (e: any) => {
        var input = e.target.value.replace(/  +/g, ' ');
        if (input === ' ') {
            input = '';
        }
        if (e.target.name === "NoofPackagesInDocument") {
            if (e.target.value === "") {
                this.setState({ ...this.state, [e.target.name]: "", sticky_show: false });
            }
            else if (e.target.value === "0") {
                this.setState({ ...this.state, [e.target.name]: "", sticky_show: false });
            }
            else {
                const re = /^([1-9][0-9]*)$/;
                if (re.test(e.target.value)) {
                    this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
                }
                else {
                    this.setState({ ...this.state, [e.target.name]: input.slice(0, -1), sticky_show: false });
                }
            }
        }
        else if (e.target.name === "GrossWeight" || e.target.name === "CBM" || e.target.name === "ClearanceAmount" || e.target.name === "FreightAmount") {
            if (input === "") {
                this.setState({ ...this.state, [e.target.name]: 0, sticky_show: false });
            }
            else if (input === "0") {
                this.setState({ ...this.state, [e.target.name]: "", sticky_show: false });
            }
            else {
                const re = /^([.0-9]*)$/;
                if (re.test(input)) {
                    this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
                }
                else {
                    this.setState({ ...this.state, [e.target.name]: input.slice(0, -1), sticky_show: false });
                }
            }
        }
        else {
            this.setState({ ...this.state, [e.target.name]: input, sticky_show: false })
        }
    }
    Clearpopup = () => {
        this.setState({
            WarehouseID: 0, WHCode: '', TenantID: 0, TenantName: '', DocReceivedDate: '', ShipmentTypeID: 0, ShipmentType: '', SupplierID: 0, SupplierName: ''
        })
    }
    public render() {
        let Account = this.state.Account;
        const { t } = this.props;
        if (isNaN(this.props.inbID)) {
            Account = this.UserInfo.Account;
        }
        return (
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
                            <input type="text" required
                                autoComplete='off'
                                value={this.state.StoreRefNo === 0 ? 'New' : this.state.StoreRefNo}
                                disabled={true}
                                onChange={this.handleChange}
                            />
                            <label>{t('InboundDetails.Store_Ref_No')}</label>
                        </div>
                    </Col>
                    <Col className="gutter-row" span={6}>
                        <div className="divFlex">
                            <Autocomplete
                                options={this.state.AccountDropdownData}
                                onValueSelect={this.onSelectAccount}
                                AutocompleteOnChange={this.AccountAutoComplete}
                                aPICallRequired={true}
                                defaultValue={Account}
                                PrefixMinLenght={0}
                                disabled={true}
                                key={Account}
                                label={t('InboundDetails.Account')}
                            />
                            <SearchOutlined className="Icon_Align" />
                            <span className="required-label"></span>
                        </div>
                    </Col>
                    <Col className="gutter-row" span={6}>
                        <div className="divFlex">
                            <Autocomplete
                                options={this.state.WHDropdownData}
                                onValueSelect={this.onSelectWarehouse}
                                AutocompleteOnChange={this.WarehouseAutoComplete}
                                defaultValue={this.state.WHCode}
                                aPICallRequired={true}
                                PrefixMinLenght={0}
                                key={this.state.WHCode}
                                label={t('InboundDetails.Warehouse')}
                            /><SearchOutlined className="Icon_Align" />
                            <span className="required-label">dlz</span>
                        </div>
                    </Col>
                    <Col className="gutter-row" span={6}>
                        <div className="divFlex">
                            <Autocomplete
                                options={this.state.TenantDropdownData}
                                onValueSelect={this.onSelectTenant}
                                AutocompleteOnChange={this.TenantAutoComplete}
                                defaultValue={this.state.TenantName}
                                aPICallRequired={true}
                                PrefixMinLenght={0}
                                key={this.state.TenantName}
                                label={t('InboundDetails.Tetant')}
                            /><SearchOutlined className="Icon_Align" />
                            <span className="required-label"></span>
                        </div>
                    </Col>
                </Row>
                <Row gutter={16}>
                    <Col className="gutter-row" span={6}>
                        <div className="divFlex">
                            <input type="date"
                                name="DocReceivedDate"
                                autoComplete="off"
                                onChange={this.handleChange}
                                max={new Date().toISOString().split('T')[0]}
                                value={this.state.DocReceivedDate !== '' || this.state.DocReceivedDate !== null ? moment(this.state.DocReceivedDate).format("YYYY-MM-DD") : ''}
                            />
                            <label>{t('InboundDetails.Document_Received_Date')}</label>
                            <CalendarOutlined className="Icon_Align" />
                            <span className="required-label"></span>
                        </div>
                    </Col>
                    <Col className="gutter-row" span={6}>
                        <div className="divFlex">
                            <Autocomplete
                                options={this.state.ShipmentTypeDropdownData}
                                onValueSelect={this.onSelectShipmentType}
                                AutocompleteOnChange={this.ShipmentTypeAutoComplete}
                                defaultValue={this.state.ShipmentType}
                                aPICallRequired={true}
                                PrefixMinLenght={0}
                                key={this.state.ShipmentType}
                                label={t('InboundDetails.Shipment_Type')}
                            /><SearchOutlined className="Icon_Align" />
                            <span className="required-label"></span>
                        </div>
                    </Col>
                    <Col className="gutter-row" span={6}>
                        <div className="divFlex">
                            <Autocomplete
                                options={this.state.SupplierDropdownData}
                                onValueSelect={this.onSelectSupplier}
                                AutocompleteOnChange={this.SupplierAutoComplete}
                                defaultValue={this.state.SupplierName}
                                aPICallRequired={true}
                                PrefixMinLenght={0}
                                key={this.state.SupplierName}
                                label={t('InboundDetails.Supplier')}
                            /><SearchOutlined className="Icon_Align" />
                            <span className="required-label"></span>
                        </div>
                    </Col>
                </Row>
                {/* <Row gutter={16}>
                    {
                        this.state.InboundStatusID <= 2 ?
                            <Col className="gutter-row  button-alignment" span={24}>
                                {this.props.inbID === undefined || isNaN(this.props.inbID) ?
                                    <Button onClick={() => this.Clearpopup()}>{t('InboundDetails.Clear')} <ClearOutlined /></Button>
                                    :
                                    <></>
                                }
                                {
                                    this.state.InboundStatusID === 0 ?
                                        <Button onClick={() => this.InitiateShipment()}>
                                            {t('InboundDetails.Initiate_Shipment')} <SaveOutlined /></Button>
                                        :
                                        <Button onClick={() => this.InitiateShipment()}>
                                            {t('InboundDetails.Update_Shipment')} <SaveOutlined /></Button>
                                }
                            </Col>
                            : ""
                    }
                </Row> */}
            </div>
        );
    }
}
export default withTranslation()(BasicDataComponent)
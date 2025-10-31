import React from 'react';
import { Row, Col, Button, Layout, Table, Tooltip, Pagination, Card } from 'antd';
import { FileSearchOutlined, SearchOutlined, FileExcelOutlined, EditOutlined, CalendarOutlined } from '@ant-design/icons';
import { IInboundSearch, IKeyValueData } from '../../mInbound/InboundSearch/InboundSearchUtils';
import { Service } from '../../../common/axiosSetup';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { InboundSearchStoreCreation } from './InboundSearchStore.store';
import { observer } from 'mobx-react';
import { Link } from 'react-router-dom';
import XLSX from 'xlsx-color';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { DateFormatStoreCreation } from '../../../common/Stores/DateFormatStore.store';
import { Excel } from './../../../Auth/Api/Env'
import StickyText from '../../../common/StickyText/StickyText';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
const { Content } = Layout;

@observer
class InboundSearch extends React.Component<any, IInboundSearch> {
    columns: any = [];
    data: any = [];
    Service: Service;
    CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
    WarehouseEntityObject: any = [];
    TenantEntityObject: any = [];
    InboundStatusEntityObject: any = [];
    ShipmentTypeEntityObject: any = [];
    SearchInboundEntityObject: any = [];
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            show: false,
            WHDropdownData: [],
            TenantDropdownData: [],
            IBStatusDropdownData: [],
            STypeDropdownData: [],
            InboundStatusID: 0,
            InboundStatus: '',
            WarehouseID: 0,
            WHCode: '',
            TenantID: 0,
            TenantName: '',
            ShipmentTypeID: 0,
            ShipmentType: '',
            searchText: '',
            sticky_show: false,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',
            CTypeID: 0,
            StartDate: "",
            EndDate: "",
            PageSize: 25,
            PageIndex: 1,
            CTypeIDLevel: '',
            OrderTypeID: 0,
            OrderType: "",
            OrderTypeDropDown:[]
        }
        this.columns = [
            { title: `${this.props.t('NewInboundSearch.Tenant_Code')}`, dataIndex: 'CompanyName', width: 90 },
            {
                title: `${this.props.t('NewInboundSearch.Store_Ref')}`, dataIndex: 'StoreRefNo', //width: 120,
                render: (text: any, record: any) => {
                    return (
                        <div style={{ display: 'flex' }}>
                            <span>{text}</span>
                            {record.PriorityLevel === "High" || record.PriorityLevel === "Highest" ? <span className={record.PriorityLevel === "High" ? "Notify1" : record.PriorityLevel === "Highest" ? "Notify" : ''}></span> : ''}
                        </div>
                    )
                }
            },
            {
                title: `${this.props.t('NewInboundSearch.PO_Number')}`, dataIndex: 'PONumber',
                render: (text: any, record: any, index: any) =>
                    <>
                        <span style={{ overflowWrap: 'initial' }}> {text === null ? '' : (text)}</span>
                    </>
            },
            { title: `${this.props.t('NewInboundSearch.Invoice')}`, dataIndex: 'InvoiceNumber' },//width: 160, },
            { title: `${this.props.t('PODetailsInfo.Order_Type')}`, dataIndex: 'OrderType' },
            { title: "SAP Ref. No.", dataIndex: 'GRNNumber' },//width: 160 },
            {
                title: `${this.props.t('NewInboundSearch.Ship_Rcvd_Dt_Offload_Time')}`,
                dataIndex: 'ShipmentReceivedOn',
                render: (text: any, record: any, index: any) =>
                    <>
                        <span> {text === null ? '' : (text)}</span>
                    </>
            },
            { title: `${this.props.t('NewInboundSearch.Shipment_Type')}`, dataIndex: 'ShipmentType' },
            {
                title: `${this.props.t('NewInboundSearch.Doc_Rcvd_Date')}`, dataIndex: 'DocReceivedDate',
                render: (text: any, record: any, index: any) => {
                    return (
                        <span>  {DateFormatStoreCreation.DateFormat(text)}</span>
                    )
                }
            },
            { title: `${this.props.t('NewInboundSearch.Supplier_Code')}`, dataIndex: 'SupplierName' },
            { title: `${this.props.t('NewInboundSearch.WH_Code')}`, dataIndex: 'Warehouse' },
            { title: `${this.props.t('NewInboundSearch.GRN_Done_By')}`, dataIndex: 'GRNDoneBy' }, //width: 235 },
            { title: `${this.props.t('NewInboundSearch.Verified_Date')}`, dataIndex: 'ShipmentVerifiedOn' },
            { title: `${this.props.t('NewInboundSearch.Status')}`, dataIndex: 'InboundStatus' },
            {
                title: `${this.props.t('NewInboundSearch.RTR')}`,
                dataIndex: 'InboundStatusID',
                align: 'center',
                fixed: 'right',
                width: 100,
                render: (text: any, record: any, index: any) => (<>{ text < 3 ? "" :
                    <Link target='_blank' to={`${`/Inbound/RTReport`}/${record.InboundID}`} >
                        <span >{`${this.props.t('NewInboundSearch.RTR')} [ ${record.LineCount} ]`} </span>
                    </Link>
                }
                </>
                )
            },
            {
                title: `${this.props.t('NewInboundSearch.Modify')}`,
                dataIndex: '',
                align: 'center',
                fixed: 'right',
                width: 80,
                render: (text: any, record: any, index: any) => record.InboundStatusID === 7 ? <></> :
                    <Link target='_blank' to={`${`/Inbound/InboundDetails`}/${record.InboundID}`}>
                        <span><Tooltip placement="left" title={this.props.t('NewInboundSearch.Edit')}>
                            <EditOutlined />
                        </Tooltip>
                        </span>
                    </Link>,
            }
        ];
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            WHDropdownData: [],
            TenantDropdownData: [],
            IBStatusDropdownData: [],
            STypeDropdownData: []
        })
    }
    export = async () => {
         
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('NewInboundSearch_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        this.SearchInboundEntityObject =
        {
            "StartDate": this.state.StartDate,
            "EndDate": this.state.EndDate,
            "TenantID": this.state.TenantID,
            "UserID": this.UserInfo.UserID,
            "AccountID": this.UserInfo.AccountID,
            "StoreID": this.state.WarehouseID,
            "ShipmentTypeID": this.state.ShipmentTypeID,
            "OrderTypeID": this.state.OrderTypeID,
            "ClearenceCompanyID": 0,
            "ShipmentStatusID": this.state.InboundStatusID,
            "PageIndex": 1,
            "PageSize": 1000000,
            "WarehouseID": this.state.WarehouseID,
            "SearchText": this.state.searchText.trim(),
            "SearchField": this.state.CTypeID,
            "Qty": 0,
            "GrossWeight": 0.0,
            "searchText": this.state.searchText,
            "IsExport":1
        };
        const res: any = await InboundSearchStoreCreation.InboundSearchExportStore(this.SearchInboundEntityObject);
        if (res.length) {
            const workSheet = XLSX.utils.json_to_sheet(res);
            const workBook = XLSX.utils.book_new()
            var len = Object.keys(res[0]).length + 65;
            for (let i = 65; i < len; i++) {
                workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            }
            workSheet['!cols'] = [{ width: 15 }, { width: 18 }, { width: 22 }, { width: 25 }, { width: 15 }, { width: 20 }, { width: 15 },//7
            { width: 17 }, { width: 15 }, { width: 20 }, { width: 20 }, { width: 15 }, { width: 30 }, { width: 15 }, { width: 15 },//15
            // { width: 30 }, { width: 15 }, { width: 20 }, { width: 20 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 15 }
            ];

            XLSX.utils.book_append_sheet(workBook, workSheet, "InboundList")
            XLSX.write(workBook, { bookType: "xlsx", type: "binary" })
            XLSX.writeFile(workBook, "InboundSearchExcel.xlsx")
        }
    }
    WarehouseAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ WarehouseID: 0, WHCode: '' });
        }
        this.ClearDropdownData()
        var WarehouseDropdownEntityObject = {
            "UserID": this.UserInfo.UserID,
            "prefix": prefix
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetWHDropdown_UserDropdownService(WarehouseDropdownEntityObject);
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
        this.ClearDropdownData()
    }
    CTypeID = (e: any) => {
         
        var CTypeIDLevel = ""
        var val = e.target.value;
        if (val === '0') {
            CTypeIDLevel = 'Select Category'
        }
        else if (val === '1') {
            CTypeIDLevel = 'Store Ref. Number'
        }
        else if (val === '3') {
            CTypeIDLevel = 'Invoice Number'
        }
        else if (val === '8') {
            CTypeIDLevel = 'GRN No.'
        }
        else if (val === '11') {
            CTypeIDLevel = 'Supplier'
        }
        else if (val === '13') {
            CTypeIDLevel = 'PO Number'
        }
        this.setState({ CTypeIDLevel: CTypeIDLevel, CTypeID: val })
    }
    TenantAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ TenantID: 0, TenantName: '',sticky_show:false });
        }
        this.ClearDropdownData();
        if (this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SupplierReturns_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        let TenantDataEntityObject = {
            "prefix": prefix,
            "whid": this.state.WarehouseID
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetTenantsDropdown_WarehouseService(TenantDataEntityObject);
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
        this.setState({ TenantID: data[0].key, TenantName: data[0].value })
        this.ClearDropdownData();
    }
    InboundStatusAutoComplete = async (prefix: string) => {
        this.ClearDropdownData();
        if (prefix === "") {
            this.setState({ InboundStatusID: 0, InboundStatus: "" });
        }
        this.InboundStatusEntityObject = {
            "prefix": prefix
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetInboundStatusService(this.InboundStatusEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].InboundStatusID, value: getData[i].InboundStatus })
            }
        }
        this.setState({ IBStatusDropdownData: tempData, sticky_show: false });
    }
    onSelectInboundStatus = (data: IKeyValueData[]) => {
        this.setState({ InboundStatusID: data[0].key, InboundStatus: data[0].value })
        this.ClearDropdownData();
    }
    OrderTypeAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ OrderTypeID: 0, OrderType: "" });
        }
        this.ClearDropdownData();
        let SOOrderTypeEntityObject: any = {
            prefix: prefix,
        };
        const res: any =
            await this.CommonAutoCompleteServicesObj.getPO_OrderTypeDropdownService(SOOrderTypeEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({
                    key: getData[i].POTypeID,
                    value: getData[i].POType,
                });
            }
        }
        this.setState({ OrderTypeDropDown: tempData });
    };
    onSelectOrderType = (data: IKeyValueData[]) => {
        this.setState({ OrderTypeID: data[0].key, OrderType: data[0].value });
        this.ClearDropdownData();
    };
    ShipmentTypeAutoComplete = async (prefix: string) => {
        this.ClearDropdownData();
        if (prefix === "") {
            this.setState({ ShipmentTypeID: 0, ShipmentType: "" });
        }
        this.ShipmentTypeEntityObject = {
            "prefix": prefix
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetShipmentTypeService(this.ShipmentTypeEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].ShipmentTypeID, value: getData[i].ShipmentType })
            }
        }
        this.setState({ STypeDropdownData: tempData });
    }
    onSelectShipmentType = (data: IKeyValueData[]) => {
        this.setState({ ShipmentTypeID: data[0].key, ShipmentType: data[0].value })
        this.ClearDropdownData();
    }
    showHide_Advanced_Options() {
        this.setState({
            show: !this.state.show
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
    public handleChange = (e: any) => {
        var input = e.target.value.replace(/  +/g, ' ');
        if (input === ' ') {
            input = '';
        }
        this.setState({ ...this.state, [e.target.name]: input, sticky_show: false })
    }
    onChangePagination = (page: any, PageSize: any) => {
        if (page === 0) {
            page = 1
        }
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('NewInboundSearch_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        this.SearchInboundEntityObject =
        {
            "StartDate": this.state.StartDate,
            "EndDate": this.state.EndDate,
            "TenantID": this.state.TenantID,
            "UserID": this.UserInfo.UserID,
            "AccountID": this.UserInfo.AccountID,
            "StoreID": this.state.WarehouseID,
            "ShipmentTypeID": this.state.ShipmentTypeID,
            "ClearenceCompanyID": 0,
            "ShipmentStatusID": this.state.InboundStatusID,
            "PageIndex": page,
            "PageSize": PageSize,
            "WarehouseID": this.state.WarehouseID,
            "SearchText": this.state.searchText,
            "SearchField": Number(this.state.CTypeID),
            "Qty": 0,
            "GrossWeight": 0.0,
            "searchText": this.state.searchText,
            "LoginAccountId": this.UserInfo.AccountID,
            "LoginUserId": this.UserInfo.UserID,
            "LoginTanentId": this.UserInfo.TenantID,
            "IsExport":0
        };
        InboundSearchStoreCreation.getInboundSearchStore(this.SearchInboundEntityObject);
    };
    async GetListBySearch() {
        InboundSearchStoreCreation.ClearStore();
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('NewInboundSearch_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        if (this.state.StartDate === undefined || this.state.StartDate === null || this.state.StartDate === "") {
            this.stickyText(true, 'warning', 'Warning', "Please select from date");
            return false;
        }
        this.SearchInboundEntityObject =
        {
            "startDate": this.state.StartDate,
            "endDate": this.state.EndDate,
            "tenantID": this.state.TenantID,
            "accountID": this.UserInfo.AccountID,
            "userID": this.UserInfo.UserID,
            "shipmentTypeID": this.state.ShipmentTypeID,
            "clearenceCompanyID": 0,
            "shipmentStatusID": this.state.InboundStatusID,
            "OrderTypeID": this.state.OrderTypeID,
            "pageIndex": 1,
            "pageSize": 25,
            "warehouseId": this.state.WarehouseID,
            "searchText": this.state.searchText,
            "searchField": Number(this.state.CTypeID),
            "quantity": 0,
            "grossWeight": 0
        };
        const res: any = await InboundSearchStoreCreation.getInboundSearchStore(this.SearchInboundEntityObject);
        if (res.length === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('NewInboundSearch_StickyMsg.No_Data_Found')}`);
            return false;
        }
    }
    componentDidMount() {
        document.title = "FalconWMS - Inbound search"
        InboundSearchStoreCreation.ClearStore();
    }
    public render() {
        const { t } = this.props;
        const { InboundSearchData, NoofColumns } = InboundSearchStoreCreation;
        const pageSizeOptions = ['25', '50', '75', '100'];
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
                                            AutocompleteOnChange={this.WarehouseAutoComplete}
                                            defaultValue={this.state.WHCode}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.WHCode}
                                            label={t('NewInboundSearch.Warehouse')}
                                        /><SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.TenantDropdownData}
                                            onValueSelect={this.onSelectTenant}
                                            AutocompleteOnChange={this.TenantAutoComplete}
                                            aPICallRequired={true}
                                            defaultValue={this.state.TenantName}
                                            PrefixMinLenght={0}
                                            key={this.state.TenantName}
                                            label={t('NewInboundSearch.Tenant')}
                                        /><SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="date"
                                            name="StartDate"
                                            max={this.state.EndDate === "" ? new Date().toISOString().split('T')[0] : this.state.EndDate}
                                            onChange={this.handleChange}
                                            autoComplete='off'
                                        />
                                        <CalendarOutlined className="Icon_Align" />
                                        <label>{t('NewInboundSearch.From_Date')}</label>
                                        <span className="required-label"></span>
                                    </div>
                                </Col>

                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="date"
                                            min={this.state.StartDate}
                                            max={new Date().toISOString().split('T')[0]}
                                            name="EndDate"
                                            onChange={this.handleChange}
                                            autoComplete='off'
                                        />
                                        <CalendarOutlined className="Icon_Align" />
                                        <label>{t('NewInboundSearch.To_Date')}</label>
                                    </div>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.IBStatusDropdownData}
                                            onValueSelect={this.onSelectInboundStatus}
                                            AutocompleteOnChange={this.InboundStatusAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key="InboundStatus"
                                            label={t('NewInboundSearch.Inbound_Status')}
                                        /><SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                {
                                    this.state.show ?
                                        <>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <select style={{ width: '100%' }}
                                                        value={this.state.CTypeIDLevel === "PO Number" ? '13' :
                                                            this.state.CTypeIDLevel === "Store Ref. Number" ? '1' :
                                                                this.state.CTypeIDLevel === "Invoice Number" ? '3' :
                                                                    this.state.CTypeIDLevel === "GRN No." ? '8' :
                                                                        this.state.CTypeIDLevel === "Supplier" ? '11' : "0"
                                                        }
                                                        onChange={(event: any) => this.CTypeID(event)}>
                                                        <option value="0" >Select Category</option>
                                                        <option value="1" >Store Ref. Number</option>
                                                        <option value="3" >Invoice Number</option>
                                                        <option value="8" >GRN No.</option>
                                                        <option value="11">Supplier</option>
                                                        <option value="13">PO Number</option>
                                                    </select>
                                                    <label className="required-label-dropdown-label">{t('OutboundSearchNew.Select_Category')}</label>
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <input type="text" required
                                                        name="searchText"
                                                        autoComplete='off'
                                                        value={this.state.searchText}
                                                        onChange={this.handleChange}
                                                    />
                                                    <label>{t('NewInboundSearch.Search')}</label>
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <Autocomplete
                                                        options={this.state.OrderTypeDropDown}
                                                        onValueSelect={this.onSelectOrderType}
                                                        defaultValue={this.state.OrderType}
                                                        AutocompleteOnChange={this.OrderTypeAutoComplete}
                                                        aPICallRequired={true}
                                                        PrefixMinLenght={0}
                                                        key={this.state.OrderType}
                                                        label="Order Type"
                                                    /><SearchOutlined className="Icon_Align" />
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <Autocomplete
                                                        options={this.state.STypeDropdownData}
                                                        onValueSelect={this.onSelectShipmentType}
                                                        AutocompleteOnChange={this.ShipmentTypeAutoComplete}
                                                        aPICallRequired={true}
                                                        PrefixMinLenght={0}
                                                        key="ShipmentType"
                                                        label={t('NewInboundSearch.Shipment_Type')}
                                                    /><SearchOutlined className="Icon_Align" />
                                                </div>
                                            </Col></> : null
                                }
                            </Row>
                            <Row gutter={16}>
                                <Col className="gutter-row" span={6}>
                                    <label><b>{t('NewInboundSearch.Total')} {NoofColumns === undefined ? null : NoofColumns}</b></label>
                                </Col>
                                <Col className="gutter-row  button-alignment" span={18}>
                                    <div className="btn__align">
                                        <Button onClick={() => this.GetListBySearch()}>{t('NewInboundSearch.Search')} <SearchOutlined /></Button>
                                        <Button onClick={() => this.showHide_Advanced_Options()}>{t('NewInboundSearch.Advanced_Search')} <FileSearchOutlined /></Button>
                                        <Button onClick={() => this.export()}>{t('NewInboundSearch.Export')} <FileExcelOutlined /></Button>
                                    </div>
                                </Col>
                            </Row>
                            {InboundSearchData.length <= 0 ? <></> :
                                <>
                                    <Row>
                                        <Col span={24} className='Table_Scroll'>
                                            <Table
                                                rowKey="StoreRefNo"
                                                className="table-striped-rows "
                                                columns={this.columns}
                                                dataSource={InboundSearchData}
                                                pagination={false}
                                                scroll={{ x: 3000 }}
                                            />
                                        </Col>
                                    </Row>
                                    {
                                        NoofColumns < 25 || NoofColumns === undefined ? "" :
                                            <Pagination
                                                total={NoofColumns}
                                                defaultPageSize={this.state.PageSize}
                                                defaultCurrent={this.state.PageIndex}
                                                onChange={this.onChangePagination}
                                                pageSizeOptions={pageSizeOptions}
                                                showSizeChanger
                                            />
                                    }
                                </>
                            }
                        </Card>
                    </div>
                </Content>
            </div>
        );
    }
}
export default withTranslation()(InboundSearch)
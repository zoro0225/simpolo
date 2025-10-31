import 'antd/dist/antd.css';
import { Layout, Row, Col, Table, Button, Card, Pagination, Select } from 'antd';
import { SearchOutlined, FileExcelOutlined, CalendarOutlined } from '@ant-design/icons';
import React from 'react';
import { observer } from 'mobx-react';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { CycleCountReportService } from './CycleCountsReportService.serice';
import { CycleCountReportStoreCreation } from './CycleCountReportStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import StickyText from '../../../common/StickyText/StickyText';
import { Excel, pageSizeOptions } from '../../../Auth/Api/Env';
import XLSX from 'xlsx-color';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { IKeyValueData } from '../CustomerReturns/CustomerReturnsUtils';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import { t } from 'i18next';
const { Content } = Layout;
const { Option } = Select;

interface ICycleCountReport {
    WarehouseDropdownData: IKeyValueData[],
    CycleCountDropdownData: IKeyValueData[],
    CycleCountSeqDropdownData: IKeyValueData[],
    LoactionDropdownData: IKeyValueData[],
    SKUDropdownData: IKeyValueData[],
    WarehouseID: number,
    WHCode: string,
    CCM_CNF_AccountCycleCount_ID: number,
    AccountCycleCountName: string,
    CycleCount_ID: number,
    CCM_TRN_CycleCount_ID: number,
    CycleCountCode: string
    LocationID: number,
    Location: string,
    MaterialMasterID: number,
    MCode: string,
    sticky_show: boolean,
    sticky_message: string,
    sticky_type: string,
    sticky_title: string,
    PageSize: number,
    PageIndex: number,
    CCReportType: string,
    FromDate: string,
    ToDate: string
}
@observer
class CycleCountReport extends React.Component<any, ICycleCountReport> {
    columns: any = [];
    CycleCountsReportEntityObject: any = [];
    WarehouseDropdownEntityObject: any = [];
    CycleCountNameEntityObject: any = [];
    CycleCountSqCodeEntityObject: any = [];
    PartNumberEntityObject: any = [];
    CycleCountReportEntityObject: any = [];
    LocationEntityObject: any = [];
    UserInfo: UserInfoEntity;
    DropdownServiceobj: CommonAutoCompleteServices;
    CycleCountReportServiceobj: CycleCountReportService;
    constructor(props: any) {
        super(props);
        this.DropdownServiceobj = new CommonAutoCompleteServices();
        this.CycleCountReportServiceobj = new CycleCountReportService();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            WarehouseDropdownData: [],
            CycleCountDropdownData: [],
            CycleCountSeqDropdownData: [],
            LoactionDropdownData: [],
            SKUDropdownData: [],
            sticky_show: false,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',
            WarehouseID: 0,
            WHCode: '',
            CCM_CNF_AccountCycleCount_ID: 0,
            CycleCount_ID: 0,
            AccountCycleCountName: '',
            CycleCountCode: '',
            CCM_TRN_CycleCount_ID: 0,
            LocationID: 0,
            Location: '',
            MaterialMasterID: 0,
            MCode: '',
            PageSize: 25,
            PageIndex: 1,
            CCReportType: "1",
            FromDate: "",
            ToDate: ""
        }
    }
    getColumns = () => {
        const { CCReportType } = this.state;
        const columns:any = [
            { title: `${this.props.t('CycleCountReport.S_No')}`, render: (text: any, record: any, index: any) => `${index + 1}` },
            { title: `${this.props.t('CycleCountReport.Location')}`, dataIndex: 'Location', render: (text: any) => <span className='Nowrap'>{text}</span> },
            { title: `${this.props.t('CycleCountReport.Pallet_Carton')}`, dataIndex: 'Pallet/Carton' },
            { title: `${this.props.t('CycleCountReport.SKU')}`, dataIndex: 'SKU', render: (text: any) => <span className='Nowrap'>{text}</span> },
            { title: `${this.props.t('CycleCountReport.SKU_Description')}`, dataIndex: 'SKU Description' },
            { title: `${this.props.t('CycleCountReport.SLOC')}`, dataIndex: 'SLoc' },//MDescription
            { title: `${this.props.t('CycleCountReport.Mfg_Date')}`, dataIndex: 'Label Date', render: (text: any) => <span className='Nowrap'>{text}</span> },//CartonCode
            { title: `${this.props.t('CycleCountReport.Exp_Date')}`, dataIndex: 'Exp. Date', render: (text: any) => <span className='Nowrap'>{text}</span> },
            { title: `${this.props.t('CycleCountReport.MRP')}`, dataIndex: 'MRP', align: 'right' },
            { title: `${this.props.t('CycleCountReport.Proj_Ref_No')}`, dataIndex: 'Proj. Ref. No.' },
            { title: `${this.props.t('CycleCountReport.Batch_No')}`, dataIndex: 'Batch No.' },
            { title: `${this.props.t('CycleCountReport.Serial_No')}`, dataIndex: 'Serial No.' },
            { title: `${this.props.t('CycleCountReport.Logical_Qty')}`, dataIndex: 'Logical Qty.' , align: 'right'},
            { title: `${this.props.t('CycleCountReport.Physical_Qty')}`, dataIndex: 'Physical Qty.', align: 'right' },
            { title: `${this.props.t('CycleCountReport.Variance_Qty')}`, dataIndex: 'Variance Qty.', align: 'right' },
            { title: `${this.props.t('CycleCountReport.Captured_Qty')}`, dataIndex: 'Captured Qty.', align: 'right' },
            { title: `${this.props.t('CycleCountReport.Activity_Timestamp')}`, dataIndex: 'Activity Timestamp' },
            { title: `${this.props.t('CycleCountReport.User_Name')}`, dataIndex: 'User Name' }
        ];
        if (CCReportType !== '1') {
            return columns.filter((col:any) => !['Logical Qty.', 'Physical Qty.', 'Variance Qty.'].includes(col.dataIndex));
        }
        return columns.filter((col: any) => col.dataIndex !== 'Captured Qty.');
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            WarehouseDropdownData: [],
            CycleCountDropdownData: [],
            CycleCountSeqDropdownData: [],
            LoactionDropdownData: [],
            SKUDropdownData: [],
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

    WarehouseAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ WarehouseID: 0, WHCode: '', CCM_CNF_AccountCycleCount_ID: 0, AccountCycleCountName: '', CCM_TRN_CycleCount_ID: 0, CycleCountCode: '' });
        }
        this.ClearDropdownData();
        this.WarehouseDropdownEntityObject = {
            "AccountID": this.UserInfo.AccountID,
            "UserID": this.UserInfo.UserID,
            "prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetWHDropdown_UserDropdownService(this.WarehouseDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].WarehouseID, value: getData[i].WHCode })
            }
        }
        this.setState({ WarehouseDropdownData: tempData, sticky_show: false });
    }
    onSelectWarehouse = (data: IKeyValueData[]) => {
        this.setState({ WarehouseID: data[0].key, WHCode: data[0].value })
        this.ClearDropdownData();
    }
    CycleCountNameAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ CCM_CNF_AccountCycleCount_ID: 0, AccountCycleCountName: '', CCM_TRN_CycleCount_ID: 0, CycleCountCode: '' });
        }
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountReport_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        this.ClearDropdownData();
        this.CycleCountNameEntityObject = {
            "AccountID": this.UserInfo.AccountID,
            "WarehouseID": this.state.WarehouseID,
            "ccM_MST_CycleCount_ID": 3, //hardcoded in old 
            "prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetCycleCountNames_RPRTService(this.CycleCountNameEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].CCM_CNF_AccountCycleCount_ID, value: getData[i].AccountCycleCountName })
            }
        }
        this.setState({ CycleCountDropdownData: tempData, sticky_show: false });
    }
    onSelectCycleCountName = (data: IKeyValueData[]) => {
        this.setState({ CCM_CNF_AccountCycleCount_ID: data[0].key, AccountCycleCountName: data[0].value })
        this.ClearDropdownData();
    }
    CycleCountSqCodeAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ CCM_TRN_CycleCount_ID: 0, CycleCountCode: '' });
        }
        if (this.state.CCM_CNF_AccountCycleCount_ID === undefined || this.state.CCM_CNF_AccountCycleCount_ID === null || this.state.CCM_CNF_AccountCycleCount_ID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountReport_StickyMsg.Please_Select_Cycle_Count_Name'));
            return false;
        }
        this.ClearDropdownData();
        this.CycleCountSqCodeEntityObject = {
            "ccM_CNF_AccountCycleCount_ID": this.state.CCM_CNF_AccountCycleCount_ID,
            "prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetCycleCountCodes_RPRTService(this.CycleCountSqCodeEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            if (getData.length) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].CCM_TRN_CycleCount_ID, value: getData[i].CycleCountCode })
                }
            }
            else {
                this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountReport_StickyMsg.No_data_found'));
                return false;
            }
        }
        this.setState({ CycleCountSeqDropdownData: tempData, sticky_show: false });
    }
    onSelectCycleCountSqCode = (data: IKeyValueData[]) => {
        this.setState({ CCM_TRN_CycleCount_ID: data[0].key, CycleCountCode: data[0].value })
        this.ClearDropdownData();
    }
    LocationAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ LocationID: 0, Location: '' });
        }
        this.ClearDropdownData();
        this.LocationEntityObject = {
            "accountID": this.UserInfo.AccountID,
            "WarehouseID": this.state.WarehouseID,
            "prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetLoadLocationsForCurrentStockService(this.LocationEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].LocationID, value: getData[i].Location })
            }
        }
        this.setState({ LoactionDropdownData: tempData, sticky_show: false });
    }
    onSelectLocation = (data: IKeyValueData[]) => {
        this.setState({ LocationID: data[0].key, Location: data[0].value })
        this.ClearDropdownData();
    }
    PartNumberAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ MaterialMasterID: 0, MCode: '' });
        }
        this.ClearDropdownData();
        this.PartNumberEntityObject = {
            "UserId": this.UserInfo.UserID,
            "WarehouseID": this.state.WarehouseID,
            "prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetMaterialsForCycleCount_RPRTService(this.PartNumberEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].MaterialMasterID, value: getData[i].MCode })
            }
        }
        this.setState({ SKUDropdownData: tempData, sticky_show: false });
    }
    onSelectPartNumber = (data: IKeyValueData[]) => {
        this.setState({ MaterialMasterID: data[0].key, MCode: data[0].value })
        this.ClearDropdownData();
    }
    async GetListBySearch() {
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountReport_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        if (this.state.CCReportType === "1") {
            if (this.state.CCM_CNF_AccountCycleCount_ID === undefined || this.state.CCM_CNF_AccountCycleCount_ID === null || this.state.CCM_CNF_AccountCycleCount_ID === 0) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountReport_StickyMsg.Please_Select_Cycle_Count_Name'));
                return false;
            }
            if (this.state.CCM_TRN_CycleCount_ID === undefined || this.state.CCM_TRN_CycleCount_ID === null || this.state.CCM_TRN_CycleCount_ID === 0) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountReport_StickyMsg.Please_Select_Cycle_Count_Seq_Code'));
                return false;
            }
        }
        if (this.state.CCReportType === "2") {
            if (this.state.FromDate === undefined || this.state.FromDate === null || this.state.FromDate === "") {
                this.stickyText(true, 'warning', 'Warning', "Please select from date");
                return false;
            }
            if (this.state.ToDate === undefined || this.state.ToDate === null || this.state.ToDate === "") {
                this.stickyText(true, 'warning', 'Warning', "Please select to date");
                return false;
            }
        }
        this.CycleCountReportEntityObject = {
            "WarehouseID": this.state.WarehouseID,
            "CCM_CNF_AccountCycleCount_ID": this.state.CCM_CNF_AccountCycleCount_ID,
            "cycleCount_ID": this.state.CCM_TRN_CycleCount_ID,
            "AccountID": this.UserInfo.AccountID,
            "Rownumber": this.state.PageIndex,
            "NofRecordsPerPage": this.state.PageSize,
            "LocationID": this.state.LocationID,
            "MaterialMasterId": this.state.MaterialMasterID,
            "FromDate": this.state.FromDate,
            "ToDate": this.state.ToDate,
            "IsBinComplete": this.state.CCReportType,
            "IsExcel": 0
        }
        const GetData: any = await CycleCountReportStoreCreation.GetCycleCountReportListStore(this.CycleCountReportEntityObject)
        if (GetData.length === 0) {
            CycleCountReportStoreCreation.ClearStore();
            this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountReport_StickyMsg.No_data_found'));
        }
    }
    export = async () => {
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountReport_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        if (this.state.CCReportType === "1") {
            if (this.state.CCM_CNF_AccountCycleCount_ID === undefined || this.state.CCM_CNF_AccountCycleCount_ID === null || this.state.CCM_CNF_AccountCycleCount_ID === 0) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountReport_StickyMsg.Please_Select_Cycle_Count_Name'));
                return false;
            }
            if (this.state.CCM_TRN_CycleCount_ID === undefined || this.state.CCM_TRN_CycleCount_ID === null || this.state.CCM_TRN_CycleCount_ID === 0) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountReport_StickyMsg.Please_Select_Cycle_Count_Seq_Code'));
                return false;
            }
        }
        if (this.state.CCReportType === "2") {
            if (this.state.FromDate === undefined || this.state.FromDate === null || this.state.FromDate === "") {
                this.stickyText(true, 'warning', 'Warning', "Please select from date");
                return false;
            }
            if (this.state.ToDate === undefined || this.state.ToDate === null || this.state.ToDate === "") {
                this.stickyText(true, 'warning', 'Warning', "Please select to date");
                return false;
            }
        }
        this.CycleCountReportEntityObject = {
            "WarehouseID": this.state.WarehouseID,
            "CCM_CNF_AccountCycleCount_ID": this.state.CCM_CNF_AccountCycleCount_ID,
            "cycleCount_ID": this.state.CCM_TRN_CycleCount_ID,
            "AccountID": this.UserInfo.AccountID,
            "Rownumber": this.state.PageIndex,
            "NofRecordsPerPage": this.state.PageSize,
            "LocationID": this.state.LocationID,
            "MaterialMasterId": this.state.MaterialMasterID,
            "FromDate": this.state.FromDate,
            "ToDate": this.state.ToDate,
            "IsBinComplete": this.state.CCReportType,
            "IsExcel": 1
        }
        const res: any = await CycleCountReportStoreCreation.GetCycleCountReportListExportStore(this.CycleCountReportEntityObject)
        if (res.length) {
            const workSheet = XLSX.utils.json_to_sheet(res);
            const workBook = XLSX.utils.book_new()
            var colLen = Object.keys(res[0]).length;
            var lastNo = 65 + colLen;
            for (let i = 65; i < lastNo; i++) {
                workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
                if (i === 90) {
                    break
                }
            }
            if (colLen > 26) {
                var lastNo1 = 65 + (colLen - 26);
                for (let i = 65; i < lastNo1; i++) {
                    workSheet[`A${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
                }
            }
            workSheet['!cols'] = [{ width: 25 }, { width: 15 }, { width: 20 }, { width: 20 }, { width: 30 }
                , { width: 25 }, { width: 20 }, { width: 25 }, { width: 25 }, { width: 25 }, { width: 25 }
                , { width: 25 }, { width: 20 }, { width: 25 }, { width: 25 }, { width: 25 }, { width: 25 }
                , { width: 25 }, { width: 20 }, { width: 25 }, { width: 20 }, { width: 25 }, { width: 25 }
                , { width: 25 }, { width: 20 }, { width: 25 }, { width: 25 }, { width: 25 }, { width: 25 }
                , { width: 25 }, { width: 20 }, { width: 25 }, { width: 25 }, { width: 25 }, { width: 25 }];
            XLSX.utils.book_append_sheet(workBook, workSheet, "CycleCountReport")
            XLSX.write(workBook, { bookType: "xlsx", type: "binary" })
            XLSX.writeFile(workBook, "CycleCountReport.xlsx")
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountReport_StickyMsg.No_data_to_export'))
            this.componentDidMount();
        }
    }
    
onChangePagination =  (page: any, PageSize: any) => {
    if (page === 0) {
        page = 1
    }
    this.CycleCountsReportEntityObject = {
        "WarehouseID": this.state.WarehouseID,
        "CCM_CNF_AccountCycleCount_ID": this.state.CCM_CNF_AccountCycleCount_ID,
        "cycleCount_ID": this.state.CCM_TRN_CycleCount_ID,
        "AccountID": this.UserInfo.AccountID,
        "Rownumber": page,
        "NofRecordsPerPage": PageSize,
        "LocationID": this.state.LocationID,
        "MaterialMasterId": this.state.MaterialMasterID,
        "FromDate": this.state.FromDate,
        "ToDate": this.state.ToDate,
        "IsBinComplete": this.state.CCReportType,
        "IsExcel": 0
    }
    CycleCountReportStoreCreation.GetCycleCountReportListStore(this.CycleCountsReportEntityObject)
    };
    public handleChange = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false })
    }
    SelectCCReportType = (event: any) => {
        this.setState({ CCReportType: event, CCM_CNF_AccountCycleCount_ID: 0, AccountCycleCountName: '', CCM_TRN_CycleCount_ID: 0, CycleCountCode: '', FromDate: "", ToDate: "", sticky_show: false });
        CycleCountReportStoreCreation.ClearStore();
    }

    async componentDidMount() {
        CycleCountReportStoreCreation.ClearStore();
        document.title = "FalconWMS - Cycle Count Report";
        if (!isNaN(this.props.match.params.ID)) {
            this.CycleCountsReportEntityObject = {
                "CCM_TRN_CycleCount_ID": Number(this.props.match.params.ID),//this.props.match.params.id, Number(this.props.match.params.id),
                "AccountID": this.UserInfo.AccountID,
                "Rownumber":this.state.PageIndex,
                "NofRecordsPerPage": this.state.PageSize,
                "LocationID": 0,
                "MaterialMasterID": 0,
                "LoginAccountId": this.UserInfo.AccountID,
                "LoginUserId": this.UserInfo.UserID,
                "LoginTanentId": this.UserInfo.TenantID,
                "IsForExcel": 0
            }
            const GetData: any = await CycleCountReportStoreCreation.GetCycleCountReportListStore(this.CycleCountsReportEntityObject)
            if (GetData.length === 0) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountReport_StickyMsg.No_data_found'));
            }
        }
    }

    public render() {
        const { CycleCountsReportList ,TotalCount} = CycleCountReportStoreCreation;
        var CycleCountName, AccountCycleCountName, CycleCountCode, SeqNo, CycleTimeInDays, StatusName = '';
        if (CycleCountsReportList.length) {
            CycleCountName = CycleCountsReportList[0].CycleCountName;
            AccountCycleCountName = CycleCountsReportList[0].AccountCycleCountName;
            CycleCountCode = CycleCountsReportList[0].CycleCountCode;
            SeqNo = CycleCountsReportList[0].SeqNo;
            CycleTimeInDays = CycleCountsReportList[0].CycleTimeInDays;
            StatusName = CycleCountsReportList[0].StatusName;
        }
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
                            <>
                                {this.props.match.params.ID === undefined ?
                                    <>
                                        <Row gutter={16}>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <Autocomplete
                                                        options={this.state.WarehouseDropdownData}
                                                        onValueSelect={this.onSelectWarehouse}
                                                        defaultValue={this.state.WHCode}
                                                        AutocompleteOnChange={this.WarehouseAutoComplete}
                                                        aPICallRequired={true}
                                                        PrefixMinLenght={0}
                                                        key={this.state.WHCode}
                                                        label={this.props.t('CycleCountReport.Warehouse')}
                                                    />
                                                    <SearchOutlined className="Icon_Align" />
                                                    <span className="required-label"></span>
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <Select
                                                        showSearch
                                                        style={{ fontSize: 11 }}
                                                        placeholder="Bin Completed Data"
                                                        optionFilterProp="children"
                                                        onSelect={(event: any) => this.SelectCCReportType(event)}
                                                    >
                                                        <Option value="1">Bin Completed Data</Option>
                                                        <Option value="2">Overall Data</Option>
                                                    </Select>
                                                    <label className="required-label-dropdown-label">CC Report Type</label>
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <Autocomplete
                                                        options={this.state.CycleCountDropdownData}
                                                        onValueSelect={this.onSelectCycleCountName}
                                                        defaultValue={this.state.AccountCycleCountName}
                                                        AutocompleteOnChange={this.CycleCountNameAutoComplete}
                                                        aPICallRequired={true}
                                                        PrefixMinLenght={0}
                                                        key={this.state.AccountCycleCountName}
                                                        label={this.props.t('CycleCountReport.Cycle_Count_Name')}
                                                    />
                                                    <SearchOutlined className="Icon_Align" />
                                                    {this.state.CCReportType === "1" ? <span className="required-label"></span> : null}
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <Autocomplete
                                                        options={this.state.CycleCountSeqDropdownData}
                                                        onValueSelect={this.onSelectCycleCountSqCode}
                                                        defaultValue={this.state.CycleCountCode}
                                                        AutocompleteOnChange={this.CycleCountSqCodeAutoComplete}
                                                        aPICallRequired={true}
                                                        PrefixMinLenght={0}
                                                        key={this.state.CycleCountCode}
                                                        label={this.props.t('CycleCountReport.Cycle_Count_Seq_Code')}
                                                    />
                                                    <SearchOutlined className="Icon_Align" />
                                                    {this.state.CCReportType === "1" ? <span className="required-label"></span> : null}
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <Autocomplete
                                                        options={this.state.LoactionDropdownData}
                                                        onValueSelect={this.onSelectLocation}
                                                        defaultValue={this.state.Location}
                                                        AutocompleteOnChange={this.LocationAutoComplete}
                                                        aPICallRequired={true}
                                                        PrefixMinLenght={0}
                                                        key={this.state.Location}
                                                        label={this.props.t('CycleCountReport.Location')}
                                                    />
                                                    <SearchOutlined className="Icon_Align" />
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <Autocomplete
                                                        options={this.state.SKUDropdownData}
                                                        onValueSelect={this.onSelectPartNumber}
                                                        defaultValue={this.state.MCode}
                                                        AutocompleteOnChange={this.PartNumberAutoComplete}
                                                        aPICallRequired={true}
                                                        PrefixMinLenght={0}
                                                        key={this.state.MCode}
                                                        label={this.props.t('CycleCountReport.SKU')}
                                                    />
                                                    <SearchOutlined className="Icon_Align" />
                                                </div>
                                            </Col>
                                            {this.state.CCReportType !== "1" ?
                                                <>
                                                    <Col className="gutter-row" span={6}>
                                                        <div className="divFlex">
                                                            <input type="date"
                                                                name="FromDate"
                                                                max={this.state.ToDate === "" ? new Date().toISOString().split('T')[0] : this.state.ToDate}
                                                                value={this.state.FromDate}
                                                                onChange={this.handleChange}
                                                            />
                                                            <label>{t('OutboundSearchNew.From_Date')}</label>
                                                            <span className="required-label"></span>
                                                            <CalendarOutlined className="Icon_Align" />
                                                        </div>
                                                    </Col>
                                                    <Col className="gutter-row" span={6}>
                                                        <div className="divFlex">
                                                            <input type="date"
                                                                name="ToDate"
                                                                min={this.state.FromDate}
                                                                max={new Date().toISOString().split('T')[0]}
                                                                value={this.state.ToDate}
                                                                onChange={this.handleChange}
                                                            />
                                                            <label>{t('OutboundSearchNew.To_Date')}</label>
                                                            <span className="required-label"></span>
                                                            <CalendarOutlined className="Icon_Align" />
                                                        </div>
                                                    </Col>
                                                </>
                                                : <></>
                                            }
                                            <Col className="gutter-row button-alignment" flex="auto">
                                                <Button style={{ textAlign: 'right' }}  onClick={() => this.GetListBySearch()} >{this.props.t('CycleCountReport.Search')}<SearchOutlined /></Button>&nbsp;&nbsp;
                                                <Button style={{ padding: '0px 7px', textAlign: 'right' }} onClick={() => this.export()}>{this.props.t('CycleCountReport.Export')}<FileExcelOutlined /></Button>
                                            </Col>
                                        </Row>
                                    </>
                                    :
                                    <Row gutter={16}>
                                        <Col className="gutter-row" span={8}>
                                            <p><b>{this.props.t('CycleCountReport.Cycle_Count_Type')} : </b>{CycleCountName}</p>
                                        </Col>
                                        <Col className="gutter-row" span={8}>
                                            <p><b>{this.props.t('CycleCountReport.Cycle_Count_Name')} : </b>{AccountCycleCountName}</p>
                                        </Col>
                                        <Col className="gutter-row" span={8}>
                                            <p><b>{this.props.t('CycleCountReport.Cycle_Count_Seq_Code')} : </b>{CycleCountCode}</p>
                                        </Col>
                                    </Row>
                                }
                            </>
                            {this.state.CCReportType === "1" ?
                                <Row gutter={16}>
                                    <Col className="gutter-row" span={8}>
                                        <p><b>{this.props.t('CycleCountReport.Seq_No')} : </b>{SeqNo}</p>
                                    </Col>
                                    <Col className="gutter-row" span={8}>
                                        <p><b>{this.props.t('CycleCountReport.Frequency')} : </b>{CycleTimeInDays}</p>
                                    </Col>
                                    <Col className="gutter-row" span={8}>
                                        <p><b>{this.props.t('CycleCountReport.Status')} : </b>{StatusName}</p>
                                    </Col>
                                </Row>
                                : null
                            }
                            {CycleCountsReportList.length <= 0 ? <></> :
                                <>
                                    <Row gutter={16}>
                                        <Col span={24} className='Table_Scroll'>
                                            <Table
                                                rowKey="UniqueID"
                                                className="table-striped-rows"
                                                columns={this.getColumns()}
                                                dataSource={CycleCountsReportList}
                                                pagination={false}
                                            />
                                        </Col>
                                    </Row>
                                    {
                                    TotalCount < 25 ? "" :
                                        <Pagination
                                            total={TotalCount}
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

export default withTranslation()(CycleCountReport);
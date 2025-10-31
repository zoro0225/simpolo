import { Row, Col, Layout, Button, Table, Card, Pagination } from 'antd'
import { SearchOutlined, FileExcelOutlined, CalendarOutlined } from '@ant-design/icons';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import React from 'react';
import { Service } from '../../../common/axiosSetup';
import { IKeyValueData } from '../../mInventory/CycleCountList/CycleCountListUtils';
import StickyText from '../../../common/StickyText/StickyText';
import { OutboundSummaryStoreCreation } from '../../mReports/OutboundSummary/OutboundSummaryStore.store'
import XLSX from 'xlsx-color';
import { observer } from 'mobx-react';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { Excel, pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
const { Content } = Layout;


interface IOutboundSummary {
    WHDropdownData: IKeyValueData[],
    TenantDropdownData: IKeyValueData[],
    CustomerDropdownData: IKeyValueData[],
    LoadSheetNoDropdownData: IKeyValueData[],
    OutboundNoDropdownData: IKeyValueData[],
    SoNoDropdownData: IKeyValueData[],
    //
    WarehouseID: number
    WHCode: string
    //
    TenantID: number
    TenantCode: string
    //
    MaterialMasterID: number
    MCode: string
    sticky_show: boolean
    sticky_type: string
    sticky_title: string
    sticky_message: string
    FromDate: string
    ToDate: string
    //
    CustomerName: string
    CustomerID: number
    //
    LoadSheetId: number
    LoadSheetNo: string
    //
    SOHeaderID: number
    SONumber: string
    //
    OutboundID: number
    OBDNumber: string
    FromTime: string
    ToTime: string
    PageSize: number,
    PageIndex: number,
    TotalCount: number
}
@observer
class OutboundSummary extends React.Component<any, IOutboundSummary> {
    columns: any = [];
    data: any = [];
    WarehouseEntityObject: any = [];
    CustomerEntityObject: any = [];
    TenantEntityObject: any = [];
    SONumbersEntityObject: any = [];
    SOutBoundEntityObject: any = [];
    SheetNumberEntityObject: any = [];
    OutboundSummaryServiceEntityObj: any = []
    DropdownServiceobj: CommonAutoCompleteServices;
    Service: Service;
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.handleChange = this.handleChange.bind(this);
        this.Service = new Service();
        this.DropdownServiceobj = new CommonAutoCompleteServices();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            WHDropdownData: [],
            TenantDropdownData: [],
            CustomerDropdownData: [],
            LoadSheetNoDropdownData: [],
            OutboundNoDropdownData: [],
            SoNoDropdownData: [],
            WarehouseID: 0,
            WHCode: '',
            TenantID: 0,
            TenantCode: '',
            MaterialMasterID: 0,
            MCode: '',
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            FromDate: '',
            ToDate: '',
            CustomerName: '',
            CustomerID: 0,
            LoadSheetId: 0,
            LoadSheetNo: '',
            SOHeaderID: 0,
            SONumber: '',
            OutboundID: 0,
            OBDNumber: '',
            FromTime: '',
            ToTime: '',
            PageSize: 25,
            PageIndex: 1,
            TotalCount: 0
        }
        this.columns = [
            { title: `${this.props.t('OutboundSummary.S_No')}`, dataIndex: 'Sno', render: (text: any, record: any, index: any) => index + 1 },
            { title: "Customer", dataIndex: 'CustomerName' },
            { title: "OBD No.", dataIndex: 'OBDNumber' },
            { title: "Outward Order", dataIndex: 'SONumber'},
            { title: `${this.props.t('ExpiryDateReport.VehicleNumber')}`, dataIndex: 'VehicleNo' },
            { title: `${this.props.t('IBSummaryReport.SAP_Ref_No')}`, dataIndex: 'SAPRefNo' },
            { title: `${this.props.t('IBSummaryReport.ShipmentType')}`, dataIndex: 'ShipmentType' },
            { title: "Inv. Value", dataIndex: 'InvoiceValue' },
            // { title: `${this.props.t('OutboundSummary.AWB_No')}`, dataIndex: 'AWB' },
            // { title: `${this.props.t('OutboundSummary.Courier')}`, dataIndex: 'Courier' },
            // { title: `${this.props.t('OutboundSummary.SKU')}`, dataIndex: 'MCode' },
            // { title: `${this.props.t('OutboundSummary.Description')}`, dataIndex: 'Description' },
            // { title: `${this.props.t('OutboundSummary.Mfg_Date')}`, dataIndex: 'MfgDate' },
            // { title: `${this.props.t('OutboundSummary.Exp_Date')}`, dataIndex: 'ExpDate' },
            // { title: `${this.props.t('OutboundSummary.Serial_No')}`, dataIndex: 'SerialNo' },
            // { title: `${this.props.t('OutboundSummary.Batch_No')}`, dataIndex: 'BatchNo' },
            // { title: `${this.props.t('OutboundSummary.Project_Ref_No')}`, dataIndex: 'ProjectRefNo' },
            // { title: `${this.props.t('OutboundSummary.MRP')}`, dataIndex: 'MRP', align: 'right' },
            { title: 'OBD Qty.', dataIndex: 'OBDQty' , align: 'right'},
            { title: 'Released Qty', dataIndex: 'AssignedQty', align: 'right' },
            { title: `${this.props.t('OutboundSummary.Picked_Qty')}`, dataIndex: 'PickedQty', align: 'right' },
            { title: `Picking Pending Qty.`, dataIndex: 'PickingPendingQty' , align: 'right'},
            { title: `Sorting Qty.`, dataIndex: 'SortingQty' , align: 'right'},
            { title: `Sorting Pending Qty.`, dataIndex: 'SortingPendingQty', align: 'right' },
            { title: `Load Qty.`, dataIndex: 'LoadQty', align: 'right' },
            { title: `Load Pending Qty.`, dataIndex: 'LoadPendingQty' , align: 'right'},
            { title: `${this.props.t('OutboundSummary.PGI_Qty')}`, dataIndex: 'PGIQty', align: 'right' },
            // { title: `${this.props.t('OutboundSummary.Volume_CBM')}`, dataIndex: 'VolumeCBM', align: 'right' },
            // { title: `${this.props.t('OutboundSummary.Delivery_Doc_Time')}`, dataIndex: 'DelivDocTimestamp'},
            // { title: `${this.props.t('OutboundSummary.PGI_Updated_Time')}`, dataIndex: 'PGIUpdatedTimestamp',
            //     render: (text: any, record: any, index: any) =>
            //         <>
            //             <span> {text === null ? '' : (text)}</span>
            //         </>
            // },
            // { title: `${this.props.t('OutboundSummary.Delivered_Time')}`, dataIndex: 'DeliveredTimestamp',
            //     render: (text: any, record: any, index: any) =>
            //         <>
            //             <span> {text === null ? '' : (text)}</span>
            //         </>
            // }
        ];
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            WHDropdownData: [],
            TenantDropdownData: [],
            CustomerDropdownData: [],
            LoadSheetNoDropdownData: [],
            OutboundNoDropdownData: [],
        })
    }
    export = async () => {
        const date = this.state.FromDate;
        const time = this.state.FromTime;
        const DateTime = (date + " " + time)
        const TDate = this.state.ToDate;
        const Ttime = this.state.ToTime;
        const TTime = (TDate + " " + Ttime);
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('OutboundSummary_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        if (this.state.FromDate === undefined || this.state.FromDate === null || this.state.FromDate === '') {
            this.stickyText(true, 'warning', 'Warning', this.props.t('OutboundSummary_StickyMsg.Please_Select_From_Date'));
            return false;
        }
        if (this.state.ToDate === undefined || this.state.ToDate === null || this.state.ToDate === '') {
            this.stickyText(true, 'warning', 'Warning', this.props.t('OutboundSummary_StickyMsg.Please_Select_To_Date'));
            return false;
        }
        this.OutboundSummaryServiceEntityObj = {
            "TenantID": this.state.TenantID,
            "WarehouseID": this.state.WarehouseID,
            "FromDate": DateTime,
            "ToDate": TTime,
            "CustomerID": this.state.CustomerID,
            "OutboundID": this.state.OutboundID,
            "PageSize": this.state.PageSize,
            "PageIndex": this.state.PageIndex,
            "isExport":1,
            "SOHeaderId": this.state.SOHeaderID,
            "LoadSheetID": 0
        }
         
        const res: any = await OutboundSummaryStoreCreation.WarehouseOperatorDataExportStore(this.OutboundSummaryServiceEntityObj);
        if (res.length) {
          
            const workSheet = XLSX.utils.json_to_sheet(res);
            const workBook = XLSX.utils.book_new()
            var len = Object.keys(res[0]).length + 65;
            for (let i = 65; i < len; i++) {
                workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            }
            workSheet['!cols'] = [{ width: 25 }, { width: 18 }, { width: 16 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 15 }
                , { width: 8 }, { width: 8 }, { width: 8 }, { width: 8 }, { width: 8 }, { width: 8 }, { width: 8 }];
            XLSX.utils.book_append_sheet(workBook, workSheet, "columns")
            //Buffer
            //    let buf=XLSX.write(workBook,{bookType:"xlsx",type:"buffer"})
            //Binary string
            XLSX.write(workBook, { bookType: "xlsx", type: "binary" })
            //Download
            XLSX.writeFile(workBook, "OutboundSummary.xlsx")
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('OutboundSummary_StickyMsg.No_data_to_export'));
            this.componentDidMount();
        }
    }
    OutBoundTrasactionAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({
                WarehouseID: 0, WHCode: '', TenantID: 0, TenantCode: '', CustomerID: 0, CustomerName: ''
            })
        }
        this.WarehouseEntityObject = {
            "UserId": this.UserInfo.UserID,
            "prefix": prefix
        }
        this.ClearDropdownData();
        const res: any = await this.DropdownServiceobj.GetWHDropdown_UserDropdownService(this.WarehouseEntityObject);
        const getData = JSON.parse(res.data.result);
        const tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].WarehouseID, value: getData[i].WHCode })
            }
        }
        this.setState({ WHDropdownData: tempData })
    }
    onSelectOutBound = (data: IKeyValueData[]) => {
        this.setState({ WarehouseID: data[0].key, WHCode: data[0].value })
        this.ClearDropdownData();
    }
    OutBoundTenantTrasactionAutoComplete = async (prefix: string) => {
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('OutboundSummary_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        if (prefix === '') {
            this.setState({
                TenantID: 0, TenantCode: '', CustomerID: 0, CustomerName: ''
            })
        }
        this.ClearDropdownData();
        this.TenantEntityObject = {
            "whid": this.state.WarehouseID,
            "prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetTenantsDropdown_WarehouseService(this.TenantEntityObject);
        const getData = JSON.parse(res.data.result);
        const tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].TenantID, value: getData[i].TenantCode })
            }
        }
        this.setState({ TenantDropdownData: tempData })
    }
    onSelectOutBoundTenant = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantCode: data[0].value })
        this.ClearDropdownData();
    }
    OutBoundCustomerAutoComplete = async (prefix: string) => {
       
        if (prefix === '') {
            this.setState({
                CustomerID: 0, CustomerName: ''
            })
        }
        this.ClearDropdownData();
        this.CustomerEntityObject = {
            "tenantId": this.UserInfo.TenantID,
            "prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetCustmerData_RPRTService(this.CustomerEntityObject);
        const getData = JSON.parse(res.data.result);
        const tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].CustomerID, value: getData[i].CustomerName })
            }
        }
        this.setState({ CustomerDropdownData: tempData })
    }
    onSelectOutBoundCustomer = (data: IKeyValueData[]) => {
        this.setState({ CustomerID: data[0].key, CustomerName: data[0].value })
        this.ClearDropdownData();
    }
    OutBoundSheetNoAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({

            })
        }
        this.ClearDropdownData();
        this.SheetNumberEntityObject = {
            "outboundID": this.state.OutboundID,
            "prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetSONumbers_RPRTService(this.SheetNumberEntityObject);
        const getData = JSON.parse(res.data.result);
        const tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].LoadSheetId, value: getData[i].LoadSheetNo })
            }
        }
        this.setState({ LoadSheetNoDropdownData: tempData })
    }
    onSelectOutBoundSheetNo = (data: IKeyValueData[]) => {
        this.setState({ LoadSheetId: data[0].key, LoadSheetNo: data[0].value })
        this.ClearDropdownData();
    }
    OutBoundNoAutoComplete = async (prefix: string) => {
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('OutboundSummary_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        if (prefix === '') {
            this.setState({
                OutboundID: 0, OBDNumber: '',SOHeaderID:0,SONumber:''
            })
        }
        this.ClearDropdownData();
        this.SOutBoundEntityObject = {
            "TenantID": this.UserInfo.TenantID,
            "WarehouseID": this.state.WarehouseID,
            "CustomerID": this.state.CustomerID,
            "prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetOutboundNumbers_RPRTService(this.SOutBoundEntityObject);
        const getData = JSON.parse(res.data.result);
         
        const tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].OutboundID, value: getData[i].OBDNumber })
            }
        }
        this.setState({ OutboundNoDropdownData: tempData })
    }
    onSelectOutBoundNo = (data: IKeyValueData[]) => {
        this.setState({ OutboundID: data[0].key, OBDNumber: data[0].value })
        this.ClearDropdownData();
    }
    OutBoundSonoAutoComplete = async (prefix: string) => {
        if (this.state.OutboundID === undefined || this.state.OutboundID === null || this.state.OutboundID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('OutboundSummary_StickyMsg.Please_Select_Outbound_No'));
            return false;
        }
        if (prefix === '') {
            this.setState({ SOHeaderID:0,SONumber:'' })
        }
        this.SONumbersEntityObject = {
            "OutboundID": this.state.OutboundID,
            "prefix": prefix,
            "LoginAccountId": this.UserInfo.AccountID,
            "LoginUserId": this.UserInfo.UserID,
            "LoginTanentId": this.UserInfo.TenantID
        }
        const res: any = await this.DropdownServiceobj.GetSONumbers_RPRTService(this.SONumbersEntityObject);
        const getData = JSON.parse(res.data.result);
         
        const tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].SOHeaderID, value: getData[i].SONumber })
            }
        }
        this.setState({ SoNoDropdownData: tempData })
    }
    onSelectOutBoundSOno = (data: IKeyValueData[]) => {
        this.setState({ SOHeaderID: data[0].key, SONumber: data[0].value })
        this.ClearDropdownData();
    }
    public handleChange = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value,sticky_show:false })
    }
    stickyText(show: boolean, type: string, title: string, message: string) {
        this.setState({
            sticky_show: show,
            sticky_type: type,
            sticky_message: message,
            sticky_title: title,
        })
        return false;
    }
    getDatafromChild(val: boolean) {
        this.setState({
            sticky_show: val
        })
    }
    onChangePagination = async (page: any, PageSize: any) => {
        const date = this.state.FromDate;
        const time = this.state.FromTime;
        const DateTime = (date + " " + time)
        //console.log(DateTime)
        // const DateTime = moment(`${date}${time}`,'YYYY-MM-DD HH:mm:').format();
        //console.log(typeof(DateTime))
        const TDate = this.state.ToDate;
        const Ttime = this.state.ToTime;
        const TTime = (TDate + " " + Ttime)
        if (page === 0) {
            page = 1
        }
        this.OutboundSummaryServiceEntityObj = {
            "TenantID": this.state.TenantID,
            "WarehouseID": this.state.WarehouseID,
            "FromDate": DateTime,
            "ToDate": TTime,
            "CustomerID": this.state.CustomerID,
            "OutboundID": this.state.OutboundID,
            "PageSize": PageSize,
            "PageIndex": page,
            "SOHeaderId": this.state.SOHeaderID,
            "LoadSheetID": 0,
            "isExport": 0,
        }
        const TotalCount: any = await OutboundSummaryStoreCreation.GetWarehouseOperatorDataStore(this.OutboundSummaryServiceEntityObj);
        if (TotalCount) {

        }
    };
    async ViewReports() {
        const date = this.state.FromDate;
        const time = this.state.FromTime;
        const DateTime = (date + " " + time)
        const TDate = this.state.ToDate;
        const Ttime = this.state.ToTime;
        const TTime = (TDate + " " + Ttime)
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('OutboundSummary_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        if (this.state.FromDate === undefined || this.state.FromDate === null || this.state.FromDate === '') {
            this.stickyText(true, 'warning', 'Warning', this.props.t('OutboundSummary_StickyMsg.Please_Select_From_Date'));
            return false;
        }
        if (this.state.ToDate === undefined || this.state.ToDate === null || this.state.ToDate === '') {
            this.stickyText(true, 'warning', 'Warning', this.props.t('OutboundSummary_StickyMsg.Please_Select_To_Date'));
            return false;
        }
        this.OutboundSummaryServiceEntityObj = {
            "TenantID": this.state.TenantID,
            "WarehouseID": this.state.WarehouseID,
            "FromDate": DateTime,
            "ToDate": TTime,
            "CustomerID": this.state.CustomerID,
            "OutboundID": this.state.OutboundID,
            "PageSize": 25,
            "PageIndex": 1,
            "SOHeaderId": this.state.SOHeaderID,
            "LoadSheetID": 0,
            "isExport": 0,
        }
         
        const TotalCount: any = await OutboundSummaryStoreCreation.GetWarehouseOperatorDataStore(this.OutboundSummaryServiceEntityObj);
        if (TotalCount === 0 || TotalCount === undefined) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('OutboundSummary_StickyMsg.No_data_found'));
            this.setState({ TotalCount: 0 })
            OutboundSummaryStoreCreation.ClearStore()
        }
        else {
            this.setState({ TotalCount: TotalCount })
        }
    }
    componentDidMount() {
        document.title = "FalconWMS - Outbound Summary";
        OutboundSummaryStoreCreation.ClearStore()
    }
    public render() {
        const { OutboundSummaryReturns, OutboundSummaryTotalData } = OutboundSummaryStoreCreation
       const { TotalCount } = this.state;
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
                                        sendData={this.getDatafromChild}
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
                                            onValueSelect={this.onSelectOutBound}
                                            AutocompleteOnChange={this.OutBoundTrasactionAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            defaultValue={this.state.WHCode}
                                            key={this.state.WHCode}
                                            label={this.props.t('OutboundSummary.Warehouse')}
                                        /><SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                               
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.OutboundNoDropdownData}
                                            onValueSelect={this.onSelectOutBoundNo}
                                            AutocompleteOnChange={this.OutBoundNoAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            defaultValue={this.state.OBDNumber}
                                            key={this.state.OBDNumber}
                                            label={this.props.t('OutboundSummary.Outbound_No')}
                                        /><SearchOutlined className="Icon_Align" />

                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.CustomerDropdownData}
                                            onValueSelect={this.onSelectOutBoundCustomer}
                                            AutocompleteOnChange={this.OutBoundCustomerAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            defaultValue={this.state.CustomerName}
                                            key={this.state.CustomerName}
                                            label={this.props.t('OutboundSummary.Customer')}
                                        /><SearchOutlined className="Icon_Align" />

                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.SoNoDropdownData}
                                            onValueSelect={this.onSelectOutBoundSOno}
                                            AutocompleteOnChange={this.OutBoundSonoAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            defaultValue={this.state.SONumber}
                                            key={this.state.SONumber}
                                            label={this.props.t('OutboundSummary.SO_NO')}
                                        /><SearchOutlined className="Icon_Align" />

                                    </div>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                
                               
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="date"
                                            name="FromDate"
                                            max={this.state.ToDate === "" ? new Date().toISOString().split('T')[0] : this.state.ToDate}
                                            defaultValue={this.state.FromDate} onChange={this.handleChange} />
                                        <label>{this.props.t('OutboundSummary.From_Date')}</label>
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
                                            defaultValue={this.state.ToDate} onChange={this.handleChange} />
                                        <label>{this.props.t('OutboundSummary.To_Date')}</label>
                                        <span className="required-label"></span>
                                        <CalendarOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    
                                    </Col>
                                <Col className="gutter-row button-alignment" span={6}>
                                    <Button onClick={() => this.ViewReports()}>{this.props.t('OutboundSummary.Search')}<SearchOutlined /></Button>
                                    <Button onClick={() => this.export()}>{this.props.t('OutboundSummary.Export')}<FileExcelOutlined /></Button>
                                </Col>
                            </Row>
                            {OutboundSummaryReturns.length <= 0 ? <></> :
                                <>
                                    <Row>
                                        <Col span={24} className="Table_Scroll">
                                            <Table
                                                rowKey="UniqueID"
                                                className="table-striped-rows"
                                                columns={this.columns}
                                                dataSource={OutboundSummaryReturns}
                                                pagination={false}
                                                summary={() => {
                                                    return (
                                                        <>
                                                            <Table.Summary.Row>
                                                                <Table.Summary.Cell index={0}><h3>Total</h3></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={1}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={2}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={3}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={4}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={5}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={6}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={7}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={8}>
                                                                    <h4 style={{ textAlign: "right" }}>{OutboundSummaryTotalData[0]?.TotalOBDQty}</h4>
                                                                </Table.Summary.Cell>
                                                                <Table.Summary.Cell index={9}>
                                                                    <h4 style={{ textAlign: "right" }}>{OutboundSummaryTotalData[0]?.TotalAssignedQty}</h4>
                                                                </Table.Summary.Cell>
                                                                <Table.Summary.Cell index={10}>
                                                                    <h4 style={{ textAlign: "right" }}>{OutboundSummaryTotalData[0]?.TotalPickedQty}</h4>
                                                                </Table.Summary.Cell>
                                                                <Table.Summary.Cell index={16}>
                                                                    <h4 style={{ textAlign: "right" }}>{OutboundSummaryTotalData[0]?.TotalPickingPendingQty}</h4>
                                                                </Table.Summary.Cell>
                                                                <Table.Summary.Cell index={11}>
                                                                    <h4 style={{ textAlign: "right" }}>{OutboundSummaryTotalData[0]?.TotalSortingQty}</h4>
                                                                </Table.Summary.Cell>
                                                                <Table.Summary.Cell index={12}>
                                                                    <h4 style={{ textAlign: "right" }}>{OutboundSummaryTotalData[0]?.TotalSortingPendingQty}</h4>
                                                                </Table.Summary.Cell>
                                                                <Table.Summary.Cell index={13}>
                                                                    <h4 style={{ textAlign: "right" }}>{OutboundSummaryTotalData[0]?.TotalLoadQty}</h4>
                                                                </Table.Summary.Cell>
                                                                <Table.Summary.Cell index={14}>
                                                                    <h4 style={{ textAlign: "right" }}>{OutboundSummaryTotalData[0]?.TotalPendingLoadQty}</h4>
                                                                </Table.Summary.Cell>
                                                                <Table.Summary.Cell index={15}>
                                                                    <h4 style={{ textAlign: "right" }}>{OutboundSummaryTotalData[0]?.TotalPGIQty}</h4>
                                                                </Table.Summary.Cell>
                                                            </Table.Summary.Row>
                                                        </>
                                                    );
                                                }}
                                            />
                                        </Col>
                                    </Row>
                                </>
                            }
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
                        </Card>
                    </div>
                </Content>
            </div>
        )
    }
}

export default withTranslation()(OutboundSummary);
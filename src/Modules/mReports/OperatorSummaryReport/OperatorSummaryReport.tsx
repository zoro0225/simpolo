import { Layout, Row, Col, Button, Table, Card } from 'antd';
import { SearchOutlined, FileExcelOutlined, CalendarOutlined, ClearOutlined } from '@ant-design/icons';
import React from 'react';
import { Service } from '../../../common/axiosSetup';
import { IKeyValueData } from '../../TPL/NewWarehouse/NewWarehouseUtils';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import StickyText from '../../../common/StickyText/StickyText';
import { observer } from 'mobx-react';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import XLSX from "xlsx-color";
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { Excel, pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import { OperatorSummaryStoreCreation } from './OperatorSummaryReportStore.store';
const { Content } = Layout;

interface IWareHouseOperatorReports {
    WHDropdownData: IKeyValueData[],
    SONumberDropdownData: any,
    OutboundNumberDropdownData: IKeyValueData[],
    OperatorDropdownData: IKeyValueData[],
    WarehouseID: number
    WHCode: string
    TenantID: number
    TenantCode: string
    MaterialMasterID: number
    MCode: string
    sticky_show: boolean
    sticky_type: string
    sticky_title: string
    sticky_message: string
    FromDate: string
    ToDate: string
    UserID: number
    UserName: string
    OBDNumber: string,
    SONumber: string,
    OutboundID: number,
    SOHeaderID:number
}
@observer
class OperatorSummaryReport extends React.Component<any, IWareHouseOperatorReports> {
    columns: any = [];
    data: any = [];
    DropdownServiceobj: CommonAutoCompleteServices;
    Service: Service;
    //
    WarehouseEntityObject: any = []
    TenantEntityObject: any = []
    OperatorListEntityObject: any = []
    WarehouseOperatorServiceEntityObj: any = []
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.handleChange = this.handleChange.bind(this);
        this.Service = new Service();
        this.DropdownServiceobj = new CommonAutoCompleteServices();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            SONumberDropdownData: [],
            WHDropdownData: [],
            OutboundNumberDropdownData: [],
            OperatorDropdownData: [],
            WarehouseID: 0,
            WHCode: '',
            TenantID: 0,
            TenantCode: '',
            MaterialMasterID: 0,
            MCode: '',
            FromDate: '',
            ToDate: '',
            //
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            OBDNumber: "",
            UserID: 0,
            UserName: '',
            SONumber: '',
            OutboundID: 0,
            SOHeaderID: 0
        }
        this.columns = [
            { title: `${this.props.t('OperatorSummaryReport.SNo')}`,  dataIndex: 'Sno', render: (text: any, record: any, index: any) => index + 1 },
            { title: `${this.props.t('OperatorSummaryReport.Operator_Name')}`, dataIndex: 'OperatorName' },
            { title: `${this.props.t('OperatorSummaryReport.OBD')}`, dataIndex: 'OBDNumber' },
            { title: `${this.props.t('OperatorSummaryReport.SO_Number')}`, dataIndex: 'SONumber' },
            { title: `${this.props.t('OperatorSummaryReport.Assigned_Qty')}`, dataIndex: 'AssignedQty', align: 'right' },
            { title: `${this.props.t('OperatorSummaryReport.Picked_Qty')}`, dataIndex: 'PickedQty', align: 'right' },
            { title: `${this.props.t('OperatorSummaryReport.Inv_Qty')}`, dataIndex: 'InvoiceQty', align: 'right' }
        ];
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            WHDropdownData: [],
            OutboundNumberDropdownData: [],
            OperatorDropdownData: []
        })
    }
    Clear = () => {
        this.setState({ WHDropdownData: [], WarehouseID: 0, WHCode: "", OperatorDropdownData: [], UserID: 0, UserName: "", OutboundNumberDropdownData: [], OBDNumber: "", OutboundID: 0, SONumberDropdownData: [], SOHeaderID: 0, SONumber: "", FromDate: "", ToDate: "" })
    }
    export = async () => {
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', "Please select warehouse");
            return false;
        }
        if (this.state.FromDate === undefined || this.state.FromDate === null || this.state.FromDate === "") {
            this.stickyText(true, 'warning', 'Warning', "Please select from date");
            return false;
        }
        if (this.state.ToDate === undefined || this.state.ToDate === null || this.state.ToDate === "") {
            this.stickyText(true, 'warning', 'Warning', "Please select to date");
            return false;
        }
        this.WarehouseOperatorServiceEntityObj = {
            "FromDate": this.state.FromDate,
            "ToDate": this.state.ToDate,
            "warehouseId": this.state.WarehouseID,
            "tenantID": this.UserInfo.TenantID,
            "userID": this.state.UserID,
            "pageIndex": 1,
            "pageSize": 25,
            "outboundID": this.state.OutboundID,
            "soHeaderID": this.state.OutboundID,
            "loadSheetID": 0
        }
        const res: any = await OperatorSummaryStoreCreation.OperatorSummaryDataExportStore(this.WarehouseOperatorServiceEntityObj);

        if (res.length) {
            const workSheet = XLSX.utils.json_to_sheet(res);
            const workBook = XLSX.utils.book_new()
            var len = Object.keys(res[0]).length + 65;
            for (let i = 65; i < len; i++) {
                workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            }
            workSheet['!cols'] = [{ width: 15 }, { width: 20 }, { width: 16 }, { width: 13 }, { width: 18 }, { width: 16 }, { width: 16 }, { width: 22 }, { width: 22}];
            XLSX.utils.book_append_sheet(workBook, workSheet, "columns")
            XLSX.write(workBook, { bookType: "xlsx", type: "binary" })
            XLSX.writeFile(workBook, "OperatorSummaryReport.xlsx")
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('OperatorSummaryReport_StickyMsg.No_data_to_export'))
            this.componentDidMount();
        }
    }
    WarehouseAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({
                WarehouseID: 0, WHCode: '', TenantID: 0, TenantCode: '', UserID: 0, UserName: ''
            })
        }
        this.ClearDropdownData();
        this.WarehouseEntityObject = {
            "prefix": prefix,
            "userid": this.UserInfo.UserID
        }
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
    onSelectWarehouse = (data: IKeyValueData[]) => {
        this.setState({ WarehouseID: data[0].key, WHCode: data[0].value })
        this.ClearDropdownData();
    }
    OutboundNumberAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({
                OutboundID: 0, OBDNumber: ''
            })
        }
        this.ClearDropdownData();
        this.TenantEntityObject = {
            "userID": this.UserInfo.UserID,
            "prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetOperatorSummaryOBDNumbers_RPRTDropdownService(this.TenantEntityObject);
        const getData = JSON.parse(res.data.result);
        if (getData.length === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('OperatorSummaryReport_StickyMsg.No_data_found'));
            return false;
        }
        const tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].OutboundID, value: getData[i].OBDNumber })
            }
        }
        this.setState({ OutboundNumberDropdownData: tempData })
    }
    onSelectOutboundNumber = (data: IKeyValueData[]) => {
        this.setState({ OutboundID: data[0].key, OBDNumber: data[0].value })
    }
    WarehouseOperatorAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({
                UserID: 0, UserName: ''
            })
        }

        this.ClearDropdownData();
        this.OperatorListEntityObject = {
            "prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetOperatorSummaryUsers_RPRTDropdownService(this.OperatorListEntityObject);
        const getData = JSON.parse(res.data.result);
        if (getData.length === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('OperatorSummaryReport_StickyMsg.Please_select_Tenant'));
            return false;
        }
        const tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].UserID, value: getData[i].UserName })
            }
        }
        this.setState({ OperatorDropdownData: tempData })
    }
    onSelectWarehouseOperator = (data: IKeyValueData[]) => {
        this.setState({ UserID: data[0].key, UserName: data[0].value })
        this.ClearDropdownData();
    }
    SONumberAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({

            })
        }
        this.ClearDropdownData();
        this.TenantEntityObject = {
            "obdid": this.state.OutboundID,
            "prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetOperatorSummarySONumbers_RPRTDropdownService(this.TenantEntityObject);
        const getData = JSON.parse(res.data.result);
        if (getData.length === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Account.No_data_found'));
            return false;
        }
        const tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].SOHeaderID, value: getData[i].SONumber })
            }
        }
        this.setState({ SONumberDropdownData: tempData })
    }
    onSelectSONumber = (data: IKeyValueData[]) => {
        this.setState({ SOHeaderID: data[0].key, SONumber: data[0].value })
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
    async ViewReports() {
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', "Please select warehouse");
            return false;
        }
        if (this.state.FromDate === undefined || this.state.FromDate === null || this.state.FromDate === "") {
            this.stickyText(true, 'warning', 'Warning', "Please select from date");
            return false;
        }
        if (this.state.ToDate === undefined || this.state.ToDate === null || this.state.ToDate === "") {
            this.stickyText(true, 'warning', 'Warning', "Please select to date");
            return false;
        }
        this.WarehouseOperatorServiceEntityObj = {
            "FromDate": this.state.FromDate,
            "ToDate": this.state.ToDate,
            "warehouseId": this.state.WarehouseID,
            "tenantID": this.UserInfo.TenantID,
            "userID": this.state.UserID,
            "pageIndex": 1,
            "pageSize": 25,
            "outboundID": this.state.OutboundID,
            "soHeaderID": this.state.SOHeaderID,
            "loadSheetID": 0
        }
        const res: any = await OperatorSummaryStoreCreation.OperatorSummaryDataStore(this.WarehouseOperatorServiceEntityObj);
        if (res === 0) {
            this.stickyText(true, 'warning', 'Warning', 'No data found');
            OperatorSummaryStoreCreation.ClearStore()
            return false;
        }
    }

    public handleChange = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value,sticky_show:false })
    }
    componentDidMount() {
        OperatorSummaryStoreCreation.ClearStore()
        document.title = "FalconWMS - WareHouse Operator Activity";
    }
    public render() {
          const { OperatorSummaryReturns } = OperatorSummaryStoreCreation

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
                                            onValueSelect={this.onSelectWarehouse}
                                            AutocompleteOnChange={this.WarehouseAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            defaultValue={this.state.WHCode}
                                            key={this.state.WHCode}
                                            label={this.props.t('OperatorSummaryReport.Warehouse')}
                                        /><SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>

                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.OperatorDropdownData}
                                            onValueSelect={this.onSelectWarehouseOperator}
                                            AutocompleteOnChange={this.WarehouseOperatorAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            defaultValue={this.state.UserName}
                                            key={this.state.UserName}
                                            label={this.props.t('OperatorSummaryReport.Operator_Name')}
                                        /><SearchOutlined className="Icon_Align" />

                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.OutboundNumberDropdownData}
                                            onValueSelect={this.onSelectOutboundNumber}
                                            AutocompleteOnChange={this.OutboundNumberAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            defaultValue={this.state.OBDNumber}
                                            key={this.state.OBDNumber}
                                            label={this.props.t('OperatorSummaryReport.OutboundNumber')}
                                        /><SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.SONumberDropdownData}
                                            onValueSelect={this.onSelectSONumber}
                                            AutocompleteOnChange={this.SONumberAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            defaultValue={this.state.SONumber}
                                            key={this.state.SONumber}
                                            label={this.props.t('OperatorSummaryReport.SONumber')}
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
                                            // defaultValue={this.state.FromDate}
                                            value={this.state.FromDate}
                                            onChange={this.handleChange} />
                                        <label>{this.props.t('OperatorSummaryReport.From_Date')}</label>
                                        <CalendarOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="date"
                                            name="ToDate"
                                            min={this.state.FromDate}
                                            max={new Date().toISOString().split('T')[0]}
                                            // defaultValue={this.state.ToDate}
                                            value={this.state.ToDate}
                                            onChange={this.handleChange} />
                                        <label>{this.props.t('OperatorSummaryReport.To_Date')}</label>
                                        <CalendarOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                {/* <Col className="gutter-row" span={6}>
                                </Col> */}
                                <Col className="gutter-row button-alignment" span={12}>
                                    <Button onClick={() => this.ViewReports()}>{this.props.t('OperatorSummaryReport.Search')}<SearchOutlined /></Button>
                                    <Button onClick={() => this.Clear()}>{this.props.t('OperatorSummaryReport.Clear')}<ClearOutlined /></Button>
                                    <Button onClick={() => this.export()}>{this.props.t('OperatorSummaryReport.Export')}<FileExcelOutlined /></Button>
                                </Col>

                            </Row>
                            <Row>
                                <Col span={24} >
                                    {OperatorSummaryReturns.length <= 0 ? <></> :
                                        <Table
                                            rowKey="UniqueID"
                                            columns={this.columns}
                                            className="table-striped-rows"
                                            dataSource={OperatorSummaryReturns}
                                            pagination={{
                                                pageSizeOptions: pageSizeOptions,
                                                showSizeChanger: true,
                                                defaultPageSize: 25,
                                                hideOnSinglePage: OperatorSummaryReturns !== undefined ? OperatorSummaryReturns.length <= 25 ? true : false : true
                                            }}
                                        />
                                    }
                                </Col>
                            </Row>

                        </Card>
                    </div>
                </Content>
            </div>
        );
    }
}

export default withTranslation()(OperatorSummaryReport);
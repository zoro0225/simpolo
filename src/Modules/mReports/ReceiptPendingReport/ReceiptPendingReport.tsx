import 'antd/dist/antd.css';
import { Layout, Row, Col, Button, Table, Pagination, Card } from 'antd';
import { SearchOutlined, FileExcelOutlined } from '@ant-design/icons';
import { observer } from 'mobx-react';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import React from 'react';
import { IPendingType, IKeyValueData } from './ReceiptPendingReportUtils';
import StickyText from '../../../common/StickyText/StickyText';
import { ReceiptPendingReportNewStore } from './ReceiptPendingReportStore.store';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import XLSX from 'xlsx-color';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { Excel, pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
const { Content } = Layout;

@observer
class ReceiptPendingReport extends React.Component<any, IPendingType> {
    columns: any = [];
    data: any = [];
    DropdownServiceobj: CommonAutoCompleteServices;
    WarehouseEntityObject: any = [];
    TanantEntityObject: any = [];
    StoreRefEntityObject: any = [];
    Get_ReceiptPendingReportEntityObject: any = [];
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.DropdownServiceobj = new CommonAutoCompleteServices();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            WHDropdownData: [],
            TenantDropdownData: [],
            StoreRefNoDropdownData: [],
            WHCode: '',
            UserId: 0,
            visible: false,
            WarehouseID: 0,
            TenantID: 0,
            TenantCode: '',
            InboundID: 0,
            StoreRefNo: '',
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            PageSize: 25,
            page: 1,
            TotalCount: 0,
            FromDate: "",
            ToDate: ""
        }
        this.columns = [
            { title: `${this.props.t('ReceiptPendingReport.Store_Ref_No')}`, dataIndex: 'StoreRefNo' },
            { title: `${this.props.t('ReceiptPendingReport.PO_Number')}`, dataIndex: 'PONumber', },
            { title: `${this.props.t('ReceiptPendingReport.Invoice_Number')}`, dataIndex: 'InvoiceNumber', },
            { title: `${this.props.t('ReceiptPendingReport.SKU')}`, dataIndex: 'MCode', },
            { title: `${this.props.t('ReceiptPendingReport.Line_No')}`, dataIndex: 'LineNumber', align:'right' },
            { title: `${this.props.t('ReceiptPendingReport.Expected_Qty')}`, dataIndex: 'InvoiceQuantity', align: 'right' },
            { title: `${this.props.t('ReceiptPendingReport.Received_Qty')}`, dataIndex: 'ReceivedQty', align: 'right' },
            { title: `${this.props.t('ReceiptPendingReport.Pending_Qty')}`, dataIndex: 'PendingQty', align: 'right' },
        ];
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            WHDropdownData: [],
            TenantDropdownData: [],
            StoreRefNoDropdownData: [],
        })
    }

    WarehouseAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({
                WarehouseID: 0, WHCode: '', TenantID: 0, TenantCode: '', InboundID: 0, StoreRefNo: ''
            })
        }
        this.ClearDropdownData();
        this.WarehouseEntityObject = {
            "UserId": this.UserInfo.UserID,
            "prefix": prefix,
        }
        const res: any = await this.DropdownServiceobj.GetWHDropdown_UserDropdownService(this.WarehouseEntityObject);
        const getData = JSON.parse(res.data.result)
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
    TenantAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({
                TenantID: 0, TenantCode: '', InboundID: 0, StoreRefNo: ''
            })
        }
        this.ClearDropdownData();
        if (this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('ReceiptPendingReport_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        this.TanantEntityObject = {
            "whid": this.state.WarehouseID,
            "prefix": prefix,
        }
        const res: any = await this.DropdownServiceobj.GetTenantsDropdown_WarehouseService(this.TanantEntityObject);
        var getData = JSON.parse(res.data.result)
        var tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].TenantID, value: getData[i].TenantCode })
            }
        }
        this.setState({ TenantDropdownData: tempData })
    }
    onSelectTenant = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantCode: data[0].value })
        this.ClearDropdownData();
    }
    LoadAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({
                InboundID: 0, StoreRefNo: ''
            })
        }
        this.ClearDropdownData();
        if (this.state.TenantID === undefined || this.state.TenantID === null || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('ReceiptPendingReport_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        this.StoreRefEntityObject = {
            "TenantID": this.state.TenantID,
            "WarehouseID": this.state.WarehouseID,
            "AccountID": this.UserInfo.AccountID,
        }
        const res: any = await this.DropdownServiceobj.GetStoreRefNumbers_RPRTService(this.StoreRefEntityObject);
        var getData = JSON.parse(res.data.result)
        var tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].InboundID, value: getData[i].StoreRefNo })
            }
        }
        this.setState({ StoreRefNoDropdownData: tempData })
    }
    onSelectLoad = (data: IKeyValueData[]) => {
        this.setState({ InboundID: data[0].key, StoreRefNo: data[0].value })
        this.ClearDropdownData();
    }

    export = async () => {
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('ReceiptPendingReport_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        if (this.state.TenantID === undefined || this.state.TenantID === null || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('ReceiptPendingReport_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        if (this.state.InboundID === undefined || this.state.InboundID === null || this.state.InboundID === 0) {
            this.stickyText(true, 'warning', 'Warning', "Please select store ref. no.");
            return false;
        }
        this.Get_ReceiptPendingReportEntityObject = {
            "TenantID": this.state.TenantID,
            "WHID": this.state.WarehouseID,
            "InboundID": this.state.InboundID,
            "IsExport":0,
            "NoofRecords": 250000000,
            "PageNo": 1,
        }
        const getData: any = await ReceiptPendingReportNewStore.ReceiptPendingReportExportStore(this.Get_ReceiptPendingReportEntityObject)
        if (getData.length) {
            const workSheet = XLSX.utils.json_to_sheet(getData);
            const workBook = XLSX.utils.book_new()
            var len = Object.keys(getData[0]).length + 65;
            for (let i = 65; i < len; i++) {
                workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            }
            workSheet['!cols'] = [{ width: 15 }, { width: 15 }, { width: 13 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 18 }];
            XLSX.utils.book_append_sheet(workBook, workSheet, "columns")
            //Buffer
            //    let buf=XLSX.write(workBook,{bookType:"xlsx",type:"buffer"})
            //Binary string
            XLSX.write(workBook, { bookType: "xlsx", type: "binary" })
            //Download
            XLSX.writeFile(workBook, "ReceiptPendingReport.xlsx")
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('ReceiptPendingReport_StickyMsg.No_data_to_export'));
            this.componentDidMount();
        }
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
    getDatafromChild(val: boolean) {
        this.setState({ sticky_show: val })
    }
    onChangePagination = async (page: any, PageSize: any) => {
        if (page === 0) {
            page = 1
        }
        this.Get_ReceiptPendingReportEntityObject = {
            "TenantID": this.state.TenantID,
            "WHID": this.state.WarehouseID,
            "InbID": this.state.InboundID,
            "FromDate": this.state.FromDate,
            "ToDate": this.state.ToDate,
            "IsExport": 0,
            "NoofRecords": PageSize,
            "PageNo": page,
        }
        const res: any = await ReceiptPendingReportNewStore.Get_ReceiptPendingReportStore(this.Get_ReceiptPendingReportEntityObject)
        if (res === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('ReceiptPendingReport_StickyMsg.No_data_found'));
        }

    };
    async ReceiptPendingReport() {
        ReceiptPendingReportNewStore.ClearStore();
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('ReceiptPendingReport_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        if (this.state.TenantID === undefined || this.state.TenantID === null || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('ReceiptPendingReport_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        if (this.state.InboundID === undefined || this.state.InboundID === null || this.state.InboundID === 0) {
            this.stickyText(true, 'warning', 'Warning', "Please select store ref. no.");
            return false;
        }
        this.Get_ReceiptPendingReportEntityObject = {
            "TenantID": this.state.TenantID,
            "WHID": this.state.WarehouseID,
            "InboundID": this.state.InboundID,
            "IsExport":0,
            "NoofRecords": 25,
            "PageNo": 1,
        }
        const TotalRecords: any = await ReceiptPendingReportNewStore.Get_ReceiptPendingReportStore(this.Get_ReceiptPendingReportEntityObject)
        if (TotalRecords === 0 || TotalRecords === undefined) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('ReceiptPendingReport_StickyMsg.No_data_found'));
            this.setState({ TotalCount: 0 })
            ReceiptPendingReportNewStore.ClearStore();
        }
        else {
            this.setState({ TotalCount: TotalRecords })
        }
    }
    componentDidMount() {
        document.title = "FalconWMS - Receipt Pending Report";
        ReceiptPendingReportNewStore.ClearStore();
    }
    public handleChange = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false })
    }
    public render() {
        const { ReceiptPending } = ReceiptPendingReportNewStore;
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
                                        key={this.state.sticky_title} />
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
                                        label={this.props.t('ReceiptPendingReport.Warehouse')} />
                                    <span className="required-label"></span>
                                    <SearchOutlined className="Icon_Align" />
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <Autocomplete
                                        options={this.state.TenantDropdownData}
                                        onValueSelect={this.onSelectTenant}
                                        AutocompleteOnChange={this.TenantAutoComplete}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        defaultValue={this.state.TenantCode}
                                        key={this.state.TenantCode}
                                        label={this.props.t('ReceiptPendingReport.Tenant')} />
                                    <span className="required-label"></span>
                                    <SearchOutlined className="Icon_Align" />
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <Autocomplete
                                        options={this.state.StoreRefNoDropdownData}
                                        onValueSelect={this.onSelectLoad}
                                        AutocompleteOnChange={this.LoadAutoComplete}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        defaultValue={this.state.StoreRefNo}
                                        key={this.state.StoreRefNo}
                                        label={this.props.t('ReceiptPendingReport.Store_Ref_No')} />
                                         <span className="required-label"></span>
                                    <SearchOutlined className="Icon_Align" />
                                </div>
                            </Col>
                            <Col className="gutter-row button-alignment" span={6}>
                                <Button onClick={() => this.ReceiptPendingReport()}>{this.props.t('ReceiptPendingReport.Search')}<SearchOutlined /></Button>
                                <Button onClick={() => this.export()} >{this.props.t('ReceiptPendingReport.Export')}<FileExcelOutlined /></Button>
                            </Col>
                           
                        </Row>
                            {ReceiptPending.length <= 0 ? <></> :
                                <>
                                    <Row>
                                        <Col span={24}>
                                            <Table
                                                rowKey="UniqueID"
                                                className="table-striped-rows"
                                                columns={this.columns}
                                                dataSource={ReceiptPending}
                                                pagination={false}
                                                summary={(pageData) => {
                                                    const totalInvoiceQty = pageData.reduce((sum, row) => sum + (row.InvoiceQuantity || 0), 0);
                                                    const totalReceivedQty = pageData.reduce((sum, row) => sum + (row.ReceivedQty || 0), 0);
                                                    const totalPendingQty = pageData.reduce((sum, row) => sum + (row.PendingQty || 0), 0);
                                                    return (
                                                        <>
                                                            <Table.Summary.Row>
                                                                <Table.Summary.Cell index={0}><h3>Total</h3></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={1}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={2}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={3}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={4}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={5} className="align_right">{totalInvoiceQty}</Table.Summary.Cell>
                                                                <Table.Summary.Cell index={6} className="align_right">{totalReceivedQty}</Table.Summary.Cell>
                                                                <Table.Summary.Cell index={7} className="align_right">{totalPendingQty}</Table.Summary.Cell>
                                                            </Table.Summary.Row>
                                                        </>
                                                    );
                                                }}
                                            />
                                        </Col>
                                    </Row>
                                    {
                                        TotalCount < 25 ? "" :
                                            <Pagination
                                                total={TotalCount}
                                                defaultPageSize={this.state.PageSize}
                                                defaultCurrent={this.state.page}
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

export default withTranslation()(ReceiptPendingReport);
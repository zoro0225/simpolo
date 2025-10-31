import 'antd/dist/antd.css';
import { Layout, Row, Col, Button, Table, Pagination, Card } from 'antd';
import { SearchOutlined, FileExcelOutlined,CalendarOutlined } from '@ant-design/icons';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { IKeyValueData, ISummaryType, GetIBSummaryReportEntityObject } from './IBSummaryReportUtils';
import { observer } from 'mobx-react';
import React from 'react';
import StickyText from '../../../common/StickyText/StickyText';
import XLSX from 'xlsx-color';
import { IBSummaryStore } from './IBSummaryReportStore.store';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { Excel, pageSizeOptions } from '../../../Auth/Api/Env';
import { WarehouseEntityObject } from './../CustomersReturnsNew/CustomersReturnsNewUtils';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
const { Content } = Layout;


@observer
class IBSummaryReport extends React.Component<any, ISummaryType> {
    columns: any = [];
    data: any = [];
    DropdownServiceobj: CommonAutoCompleteServices;
    dropdownData: any = [];
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.DropdownServiceobj = new CommonAutoCompleteServices();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            WHDropdownData:[],
            TenantDropdownData:[],
            StoreRefNoDropdownData:[],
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
            ToDate: '',
            FromDate: '',
            PageSize: 25,
            PageIndex: 1,
            TotalCount:0
        }
        this.columns = [
            { title: 'S. No.', dataIndex: 'SlNo', align: 'right', width: 10 },
            { title: `${this.props.t('IBSummaryReport.Tenant_Code')}`, dataIndex: 'TenantCode' },
            { title: `${this.props.t('IBSummaryReport.Supplier')}`, dataIndex: 'SupplierName' },
            { title: `${this.props.t('IBSummaryReport.Store_Ref_No')}`, dataIndex: 'StoreRefNo' },
            { title: `${this.props.t('IBSummaryReport.SAP_Ref_No')}`, dataIndex: 'SAPRefNo' },
            { title: `${this.props.t('IBSummaryReport.ShipmentType')}`, dataIndex: 'ShipmentType' },
            { title: `${this.props.t('IBSummaryReport.Gate_Entry_Date')}`, dataIndex: 'CreatedOn' },
            { title: `${this.props.t(`IBSummaryReport.Pending_Received_Qty`)}`, dataIndex : 'ReceivingPendingQty', align: 'right'},
            { title: `${this.props.t(`IBSummaryReport.Received_Qty`)}`, dataIndex : 'ReceivedQty', align: 'right'},
            { title: `${this.props.t('IBSummaryReport.Pending_PutAway_Qty')}`, dataIndex: 'PendingPutawayQuantity', align: 'right'  },
            { title: `${this.props.t('IBSummaryReport.Putaway_Qty')}`, dataIndex: 'PutawayQuantity', align: 'right' },
            { title: `${this.props.t('IBSummaryReport.Pending_GRN_Qty')}`, dataIndex: 'PendingGRNQuantity', align: 'right'  },
            { title: `${this.props.t('IBSummaryReport.GRN_Qty')}`, dataIndex: 'GRNQuantity', align: 'right' },
        ];
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show:false, 
            WHDropdownData:[],
            TenantDropdownData:[],
            StoreRefNoDropdownData:[],
        })
    }
    WarehouseAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ WarehouseID: 0, WHCode: '',TenantID: 0, TenantCode: '', InboundID: 0, StoreRefNo: ''})
        }
        this.ClearDropdownData();
        let WarehouseEntityObject : WarehouseEntityObject= {
            UserId: this.UserInfo.UserID,
            prefix: prefix,
        }
        const res: any = await this.DropdownServiceobj.GetWHDropdown_UserDropdownService(WarehouseEntityObject);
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
        this.setState({ WarehouseID: data[0].key, WHCode: data[0].value})
        this.ClearDropdownData();
    }
    TenantAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ TenantID: 0, TenantCode: '', InboundID: 0, StoreRefNo: '' })
        }
        this.ClearDropdownData();
        if (this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('IBSummaryReport_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        let TenantEntityObject: any = {
            whid: this.state.WarehouseID,
            prefix: prefix
        }
        const res: any = await this.DropdownServiceobj.GetTenantsDropdown_WarehouseService(TenantEntityObject);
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
        this.setState({ TenantID: data[0].key, TenantCode: data[0].value})
        this.ClearDropdownData();
    }
    LoadAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ InboundID: 0, StoreRefNo: '' })
        }
        this.ClearDropdownData();
        if (this.state.TenantID === undefined || this.state.TenantID === null || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('IBSummaryReport_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        let StoreRefEntityObject: any = {
            TenantID: this.state.TenantID,
            WarehouseID: this.state.WarehouseID,
            AccountID: this.UserInfo.AccountID
        }
        const res: any = await this.DropdownServiceobj.GetStoreRefNumbers_RPRTService(StoreRefEntityObject);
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
    export = async()=>{
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('IBSummaryReport_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        if (this.state.TenantID === undefined || this.state.TenantID === null || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('IBSummaryReport_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        let GetIBSummaryReportEntityObject: any = {
            InboundID: this.state.InboundID,
            TenantID: this.state.TenantID,
            WarehouseID: this.state.WarehouseID,
            FromDate: this.state.FromDate,
            ToDate: this.state.ToDate,
            PageSize: 0,
            PageIndex: 0,
            IsForExcel: 1
        }
         
        const res:any = await  IBSummaryStore.IBSummaryReportExcelStore(GetIBSummaryReportEntityObject);
        if(res.length){
            const workSheet=XLSX.utils.json_to_sheet(res);
            const workBook=XLSX.utils.book_new()
            var len = Object.keys(res[0]).length + 65;
            for (let i = 65; i < len; i++) {
                workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            }
            workSheet['!cols'] = [{ width: 15 }, { width: 23 }, { width: 30 } , { width: 15 },{ width: 15 }, { width: 25 }, { width: 20 } , { width: 20 }, {width: 20},{width: 20},{width:20}];
            XLSX.utils.book_append_sheet(workBook,workSheet,"columns")
            //Buffer
            //let buf=XLSX.write(workBook,{bookType:"xlsx",type:"buffer"})
            //Binary string
            XLSX.write(workBook,{bookType:"xlsx",type:"binary"})
            //Download
            XLSX.writeFile(workBook,"IBSummaryReport.xlsx")
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('IBSummaryReport_StickyMsg.No_data_to_export'));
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
    onChangePagination = (page: any, PageSize: any) => {
        if (page === 0) {
            page = 1
        }
        let GetIBSummaryReportEntityObject: GetIBSummaryReportEntityObject = {
            InboundID: this.state.InboundID,
            TenantID: this.state.TenantID,
            WarehouseID: this.state.WarehouseID,
            FromDate: this.state.FromDate,
            ToDate: this.state.ToDate,
            PageSize: PageSize,
            PageIndex: page,
            IsForExcel:0
        }
        IBSummaryStore.GetIBSummaryReportStore(GetIBSummaryReportEntityObject);
    };
    IBSummaryReport = async() => {
         
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('IBSummaryReport_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        if (this.state.TenantID === undefined || this.state.TenantID === null || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('IBSummaryReport_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        // if (this.state.InboundID === undefined || this.state.InboundID === null || this.state.InboundID === 0) {
        //     this.stickyText(true, 'warning', 'Warning', "Store Ref. No.");
        //     return false;
        // }
        let GetIBSummaryReportEntityObject: any = {
            InboundID: this.state.InboundID,
            TenantID: this.state.TenantID,
            WarehouseID: this.state.WarehouseID,
            FromDate: this.state.FromDate,
            ToDate: this.state.ToDate,
            PageSize: 25,
            PageIndex: 1
        }
        const TotalCount :any = await IBSummaryStore.GetIBSummaryReportStore(GetIBSummaryReportEntityObject);
        if (TotalCount === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('IBSummaryReport_StickyMsg.No_data_found'));
            this.setState({TotalCount:0})
        }
        else {
            this.setState({TotalCount:TotalCount})
        }
    }

    public handleChange = (e: any) => {
        //console.log(this.state)
        this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false })
    }
    componentDidMount(){
        document.title = "FalconWMS - Inbound Summary Report";
        IBSummaryStore.ClearStore();
    }
    public render() {
        const { IBSummaryReport, IBSummaryTotalData } = IBSummaryStore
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
                                        onValueSelect={this.onSelectWarehouse}
                                        AutocompleteOnChange={this.WarehouseAutoComplete}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        defaultValue={this.state.WHCode}
                                        key={this.state.WHCode}
                                        label={this.props.t('IBSummaryReport.Warehouse')} />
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
                                        label={this.props.t('IBSummaryReport.Tenant')} />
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
                                        label={this.props.t('IBSummaryReport.Store_Ref_No')} />
                                         {/* <span className="required-label"></span> */}
                                    <SearchOutlined className="Icon_Align" />
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <input type="date"
                                        name="FromDate"
                                        max={this.state.ToDate === "" ? new Date().toISOString().split('T')[0] : this.state.ToDate}
                                        defaultValue={this.state.FromDate}
                                        onChange={this.handleChange} />
                                    <label>{this.props.t('ReceiptPendingReport.From_Date')}</label>
                                    <CalendarOutlined className="Icon_Align" />
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <input type="date"
                                        name="ToDate"
                                        min={this.state.FromDate}
                                        max={new Date().toISOString().split('T')[0]}
                                        defaultValue={this.state.ToDate}
                                        onChange={this.handleChange} />
                                    <label>{this.props.t('ReceiptPendingReport.To_Date')}</label>
                                    <CalendarOutlined className="Icon_Align" />
                                </div>
                            </Col>
                            <Col className="gutter-row button-alignment" span={18}>
                                <Button onClick={() => this.IBSummaryReport()} >{this.props.t('IBSummaryReport.Search')}<SearchOutlined /></Button>
                                <Button onClick={() => this.export()} >{this.props.t('IBSummaryReport.Export')}<FileExcelOutlined /></Button>
                            </Col>
                        </Row>
                        
                        {IBSummaryReport.length <= 0 ? <></> :
                            <>
                                <Row>
                                    <Col span={24} className='Table_Scroll'>
                                        <Table
                                            rowKey="UniqueID"
                                            className="table-striped-rows"
                                            columns={this.columns}
                                            dataSource={IBSummaryReport}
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
                                                            <Table.Summary.Cell index={12}></Table.Summary.Cell>
                                                            <Table.Summary.Cell index={6}>
                                                                <h4 style={{ textAlign: "right" }}>{IBSummaryTotalData[0]?.TotalReceivingPendingQty}</h4>
                                                            </Table.Summary.Cell>
                                                            <Table.Summary.Cell index={7}>
                                                                <h4 style={{ textAlign: "right" }}>{IBSummaryTotalData[0]?.TotalReceivedQty}</h4>
                                                            </Table.Summary.Cell>
                                                            <Table.Summary.Cell index={8}>
                                                                <h4 style={{ textAlign: "right" }}>{IBSummaryTotalData[0]?.TotalPendingPutawayQuantity}</h4>
                                                            </Table.Summary.Cell>
                                                            <Table.Summary.Cell index={9}>
                                                                <h4 style={{ textAlign: "right" }}>{IBSummaryTotalData[0]?.TotalPutawayQuantity}</h4>
                                                            </Table.Summary.Cell>
                                                            <Table.Summary.Cell index={10}>
                                                                <h4 style={{ textAlign: "right" }}>{IBSummaryTotalData[0]?.TotalPendingGRNQuantity}</h4>
                                                            </Table.Summary.Cell>
                                                            <Table.Summary.Cell index={11}>
                                                                <h4 style={{ textAlign: "right" }}>{IBSummaryTotalData[0]?.TotalGRNQuantity}</h4>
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
        );
    }
}

export default withTranslation()(IBSummaryReport);
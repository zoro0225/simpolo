import 'antd/dist/antd.css';
import { Layout, Row, Col, Button, Table, Pagination, Card } from 'antd';
import { SearchOutlined, FileExcelOutlined, FilePdfOutlined } from '@ant-design/icons';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { IKeyValueData, ISummaryType, GetConsolidatedWHReportEntityObject } from './ConsolidatedWarehouseReportUtils';
import { observer } from 'mobx-react';
import React from 'react';
import StickyText from '../../../common/StickyText/StickyText';
import XLSX from 'xlsx-color';
import { ConsolidatedWHReportStore } from './ConsolidatedWarehouseReportStore.store';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { Excel, pageSizeOptions } from '../../../Auth/Api/Env';
import { WarehouseEntityObject } from '../CustomersReturnsNew/CustomersReturnsNewUtils';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import autoTable from 'jspdf-autotable';
import jsPDF from 'jspdf';
const { Content } = Layout;


@observer
class ConsolidatedWarehouseReport extends React.Component<any, ISummaryType, GetConsolidatedWHReportEntityObject> {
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
            PageIndex: 1,
            TotalCount: 0,
            WHReportData: [],
            SKUDropdownData: [],
            SKU: '',
            SKUID: 0
        }
        this.columns = [
            { title: `${this.props.t('WHStockInfoReport.S_No')}`, dataIndex: 'SNo', },
            { title: `${this.props.t('WHStockInfoReport.SKU')}`, dataIndex: 'MCode' },
            { title: `${this.props.t('WHStockInfoReport.Description')}`, dataIndex: 'MDescription' },
            { title: `${this.props.t('WHStockInfoReport.UoM_QTY')}`, dataIndex: 'UoMQty', align: 'center' },
            { title: `${this.props.t('WHStockInfoReport.Mfg_Date')}`, dataIndex: 'MfgDate' },
            { title: `${this.props.t('WHStockInfoReport.Exp_Date')}`, dataIndex: 'ExpDate' },
            { title: "Project Ref. No.", dataIndex: 'ProjectRefNo' },
            { title: `${this.props.t('WHStockInfoReport.Batch_No')}`, dataIndex: 'BatchNo' },
            { title: `${this.props.t('WHStockInfoReport.Qty')}`, dataIndex: 'OnhandQty', align: 'right' },
            { title: `${this.props.t('WHStockInfoReport.Out_Qty')}`, dataIndex: 'AllocatedQty', align: 'right' },
            { title: `${this.props.t('WHStockInfoReport.Good_Qty')}`, dataIndex: 'GoodQty', align: 'right' },
            { title: `${this.props.t('WHStockInfoReport.Damaged_Qty')}`, dataIndex: 'DamagedQty', align: 'right' },
            { title: `${this.props.t('WHStockInfoReport.Volume_CBM')}`, dataIndex: 'ItemVolume', align: 'right' },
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
            this.setState({ WarehouseID: 0, WHCode: '', TenantID: 0, TenantCode: '', InboundID: 0, StoreRefNo: '' })
        }
        this.ClearDropdownData();
        let WarehouseEntityObject: WarehouseEntityObject = {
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
        this.setState({ WarehouseID: data[0].key, WHCode: data[0].value })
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
        this.setState({ TenantID: data[0].key, TenantCode: data[0].value })
        this.ClearDropdownData();
    }
    SKUAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ SKUID: 0, SKU: '' })
        }
        this.ClearDropdownData();
        if (this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', "Please select tenant");
            return false;
        }
        let SKUEntityObject: any = {
            TenantID: this.state.TenantID,
            prefix: prefix
        }
        const res: any = await this.DropdownServiceobj.getSKU_IBReportsDropdownService(SKUEntityObject);
        var getData = JSON.parse(res.data.result)
        var tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].MaterialMasterID, value: getData[i].MCode })
            }
        }
        this.setState({ SKUDropdownData: tempData })
    }
    onSelectSKU = (data: IKeyValueData[]) => {
        this.setState({ SKUID: data[0].key, SKU: data[0].value })
        this.ClearDropdownData();
    }
    exportpdf = async () => {
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('IBSummaryReport_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        if (this.state.TenantID === undefined || this.state.TenantID === null || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('IBSummaryReport_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        var Entity: any = {
            "tenantID": this.state.TenantID,
            "warehouseID": this.state.WarehouseID,
            "materialMasterID": this.state.SKUID,
            "isExcel": 1,
            "pageSize": 100000,
            "pageIndex": this.state.PageIndex
        }
        const res: any = await ConsolidatedWHReportStore.GetConsolidatedWHPDFStore(Entity);
        const doc = new jsPDF("landscape", "pt", "A4");
        doc.setFontSize(11);
        doc.setFont('Roboto', 'bold');
        const headers = [["S. No", "SKU", "Description", "Label Date", /*"Exp.Date.",*/"Project Ref. No.", "Qty.", "Out Qty.", "Good Qty.", "Damaged Qty.", "Volume(CBM)"]];
        const data = res.map((elt: any,index:any) => [index+1, elt.MCode, elt.MDescription, elt.MfgDate?.split('T')[0],/* elt.ExpDate?.split('T')[0],*/ elt.ProjectRefNo, elt.OnhandQty, elt.AllocatedQty, elt.GoodQty, elt.DamagedQty, elt.ItemVolume]);
        autoTable(doc, {
            head: headers,
            body: data,
            margin: 15,
        });
        doc.save("WarehouseStockInfoReport.pdf");
    }
    export = async () => {
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('IBSummaryReport_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        if (this.state.TenantID === undefined || this.state.TenantID === null || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('IBSummaryReport_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        let GetConsolidatedWHReportEntityObject: any = {
            "tenantID": this.state.TenantID,
            "warehouseID": this.state.WarehouseID,
            "materialMasterID": this.state.SKUID,
            "isExcel": 1,
            "pageSize": 100000,
            "pageIndex": this.state.PageIndex
        }

        const res: any = await ConsolidatedWHReportStore.ConsolidatedWHReportExcelStore(GetConsolidatedWHReportEntityObject);
        if (res.length) {
            const workSheet = XLSX.utils.json_to_sheet(res);
            const workBook = XLSX.utils.book_new()
            var len = Object.keys(res[0]).length + 65;
            for (let i = 65; i < len; i++) {
                workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            }
            workSheet['!cols'] = [{ width: 15 }, { width: 30 }, { width: 10 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 18 }, { width: 18 }];
            XLSX.utils.book_append_sheet(workBook, workSheet, "columns")
            //Buffer
            //let buf=XLSX.write(workBook,{bookType:"xlsx",type:"buffer"})
            //Binary string
            XLSX.write(workBook, { bookType: "xlsx", type: "binary" })
            //Download
            XLSX.writeFile(workBook, "WarehouseStockInfoReport.xlsx")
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
        let GetConsolidatedWHReportEntityObject: any = {
            "tenantID": this.state.TenantID,
            "warehouseID": this.state.WarehouseID,
            "materialMasterID": this.state.SKUID,
            "isExcel": 0,
            "pageSize": PageSize,
            "pageIndex": page
        }
        this.setState({ PageSize: PageSize, PageIndex: page })
        ConsolidatedWHReportStore.GetConsolidatedWHReportStore(GetConsolidatedWHReportEntityObject);
    };
    ConsolidatedWHReport = async () => {
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('IBSummaryReport_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        if (this.state.TenantID === undefined || this.state.TenantID === null || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('IBSummaryReport_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        let GetConsolidatedWHReportEntityObject: any = {
            "tenantID": this.state.TenantID,
            "warehouseID": this.state.WarehouseID,
            "materialMasterID": this.state.SKUID,
            "isExcel": 0,
            "pageSize": this.state.PageSize,
            "pageIndex": 1
        }
        const res: any = await ConsolidatedWHReportStore.GetConsolidatedWHReportStore(GetConsolidatedWHReportEntityObject);
        if (res.Table.length === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('IBSummaryReport_StickyMsg.No_data_found'));
            this.setState({ TotalCount: 0 })
        }
        else {
            this.setState({ TotalCount: res.Table[0]?.TotalRecords, WHReportData: res.Table1 })
        }
    }

    public handleChange = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false })
    }
    componentDidMount() {
        document.title = "FalconWMS - Consolidated Warehouse Report";
        ConsolidatedWHReportStore.ClearStore();
    }
    public render() {
        const { ConsolidatedWHReport } = ConsolidatedWHReportStore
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
                                <Col className="gutter-row" span={5}>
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
                                <Col className="gutter-row" span={5}>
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
                                <Col className="gutter-row" span={5}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.SKUDropdownData}
                                            onValueSelect={this.onSelectSKU}
                                            AutocompleteOnChange={this.SKUAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            defaultValue={this.state.SKU}
                                            key={this.state.SKU}
                                            label="SKU" />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row button-alignment" span={9}>
                                    <Button onClick={() => this.ConsolidatedWHReport()} >{this.props.t('IBSummaryReport.Search')}<SearchOutlined /></Button>
                                    <Button onClick={() => this.exportpdf()} >Export PDF<FilePdfOutlined /></Button>
                                    <Button onClick={() => this.export()} >{this.props.t('IBSummaryReport.Export')}<FileExcelOutlined /></Button>
                                </Col>
                            </Row>

                            {ConsolidatedWHReport.length <= 0 ? <></> :
                                <>
                                    {/* <Row gutter={16}>
                                        <Col span={24}>
                                            <p> {this.props.t('WHStockInfoReport.Company')} : <b>{this.state.WHReportData[0]?.TenantName} </b></p>
                                            <p> {this.props.t('WHStockInfoReport.Address')} : <b> {this.state.WHReportData[0]?.Address1}{this.state.WHReportData[0]?.Address2}</b></p>
                                            <p> {this.props.t('WHStockInfoReport.Contact_Person')} : <b> {this.state.WHReportData[0]?.PCPName}</b></p>
                                            <p> {this.props.t('WHStockInfoReport.Emai_ID')} : <b> {this.state.WHReportData[0]?.PCPEmail}</b></p>
                                            <p> {this.props.t('WHStockInfoReport.Doc_Date')} :  <b>{this.state.WHReportData[0]?.CurrentDate} </b></p>
                                        </Col>
                                    </Row> */}
                                    <Row gutter={16}>
                                        <Col span={24}>
                                            <Table
                                                rowKey="UniqueID"
                                                className="table-striped-rows Table_Scroll"
                                                columns={this.columns}
                                                dataSource={ConsolidatedWHReport}
                                                pagination={false}
                                            // summary={() => {
                                            //     return (
                                            //         <>
                                            //             <Table.Summary.Row>
                                            //                 <Table.Summary.Cell index={0}><h3>Total</h3></Table.Summary.Cell>
                                            //                 <Table.Summary.Cell index={1}></Table.Summary.Cell>
                                            //                 <Table.Summary.Cell index={2}></Table.Summary.Cell>
                                            //                 <Table.Summary.Cell index={3}></Table.Summary.Cell>
                                            //                 <Table.Summary.Cell index={4}></Table.Summary.Cell>
                                            //                 <Table.Summary.Cell index={5}></Table.Summary.Cell>
                                            //                 <Table.Summary.Cell index={6}></Table.Summary.Cell>
                                            //                 <Table.Summary.Cell index={7}>
                                            //                     <h4 style={{ textAlign: "right" }}>{ConsolidatedWHReport[0].TotalOnhandQty}</h4>
                                            //                 </Table.Summary.Cell>
                                            //                 <Table.Summary.Cell index={8}>
                                            //                     <h4 style={{ textAlign: "right" }}>{ConsolidatedWHReport[0].TotalAllocatedQty}</h4>
                                            //                 </Table.Summary.Cell>
                                            //                 <Table.Summary.Cell index={9}>
                                            //                     <h4 style={{ textAlign: "right" }}>{ConsolidatedWHReport[0].TotalGoodQty}</h4>
                                            //                 </Table.Summary.Cell>
                                            //                 <Table.Summary.Cell index={10}>
                                            //                     <h4 style={{ textAlign: "right" }}>{ConsolidatedWHReport[0].TotalRejectedQty}</h4>
                                            //                 </Table.Summary.Cell>
                                            //             </Table.Summary.Row>

                                            //         </>
                                            //     );
                                            // }}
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

export default withTranslation()(ConsolidatedWarehouseReport);
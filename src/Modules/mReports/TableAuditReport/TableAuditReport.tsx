import { Row, Col, Layout, Button, Select, Card } from 'antd'
import { SearchOutlined, FileExcelOutlined } from '@ant-design/icons';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import React from 'react';
import { IKeyValueData } from '../../TPL/AccountList/AccountListUtils';
import { Service } from '../../../common/axiosSetup';
import StickyText from '../../../common/StickyText/StickyText';
import { SkipLogReturnsStoreCreation } from '../SkipLog/SkipLogStore.store'
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import XLSX from "xlsx-color";
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { Excel } from '../../../Auth/Api/Env';
import { observer } from 'mobx-react';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import { TableAuditReportStoreCreation } from './TableAuditReportStore.store';
const { Content } = Layout;
const { Option } = Select

interface ISkipLogs {
    TenantName: string;
    TenantID: number;
    AccountDropdownData: IKeyValueData[],
    SKUDropdownData: IKeyValueData[],
    sticky_show: boolean
    sticky_type: string
    sticky_title: string
    sticky_message: string
    CategoryID: number
    FromDate: string
    ToDate: string
    MCode: string
    MaterialMasterID: number,
    Number: string,
    ID: number,
    SkipLogReturns: any
    SkipLogReturns1: any
}
@observer
class TableAuditReport extends React.Component<any, ISkipLogs> {
    columns: any = [];
    data: any = [];
    TenantListEntityObject: any = [];
    LoadMaterialsEntityObject: any = [];
    SkipLogServiceEntityObj: any = [];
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
            AccountDropdownData: [],
            SKUDropdownData: [],
            TenantName: '',
            TenantID: 0,
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            CategoryID: 0,
            FromDate: '',
            ToDate: '',
            MCode: '',
            MaterialMasterID: 0,
            Number: "",
            ID: 0,
            SkipLogReturns: [],
            SkipLogReturns1: []
        }
        this.columns = [
            { title: `${this.props.t('TableAuditReport.S_No')}`, dataIndex: 'ProjectedVehicleDetails' },
            { title: `${this.props.t('TableAuditReport.Description')}`, dataIndex: 'ProjectedVehicleDetails' },
            { title: `${this.props.t('TableAuditReport.Operation')}`, dataIndex: 'ProjectedVehicleDetails' },
            { title: `${this.props.t('TableAuditReport.Activity_By')}`, dataIndex: 'ProjectedVehicleDetails' },
            { title: `${this.props.t('TableAuditReport.Activity_Timestamp')}`, dataIndex: 'ProjectedVehicleDetails' }
        ];
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            AccountDropdownData: [],
            SKUDropdownData: [],
        })
    }
    export = async () => {
        if (this.state.MaterialMasterID === undefined || this.state.MaterialMasterID === null || this.state.MaterialMasterID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SkipLog_StickyMsg.Please_Select_SKU'));
            return false;
        }
        if (this.state.TenantID === undefined || this.state.TenantID === null || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SkipLog_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        this.SkipLogServiceEntityObj = {
            "TenantID": this.state.TenantID,
            "MaterialID": this.state.MaterialMasterID,
            "FromDate": this.state.FromDate,
            "ToDate": this.state.ToDate,
            "IsForExcel": 1,
            "Type": this.state.CategoryID === 0 || this.state.CategoryID === 2 ? "obd" : this.state.CategoryID
        }
        const res: any = await SkipLogReturnsStoreCreation.SkipLogDataExport(this.SkipLogServiceEntityObj);


        if (res.length) {
            const workSheet = XLSX.utils.json_to_sheet(res);
            const workBook = XLSX.utils.book_new()
            var len = Object.keys(res[0]).length + 65;
            for (let i = 65; i < len; i++) {
                workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            }
            workSheet['!cols'] = [{ width: 15 }, { width: 15 }, { width: 13 }, { width: 8 }, { width: 8 }, { width: 8 }, { width: 8 }];
            XLSX.utils.book_append_sheet(workBook, workSheet, "columns")
            //Buffer
            //    let buf=XLSX.write(workBook,{bookType:"xlsx",type:"buffer"})
            //Binary string
            XLSX.write(workBook, { bookType: "xlsx", type: "binary" })
            //Download
            XLSX.writeFile(workBook, "SkipLog.xlsx")
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SkipLog_StickyMsg.No_data_to_export'));
            this.componentDidMount();
        }
    }
    ReferenceNoAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ ID: 0, Number: '' })
        }
        if (this.state.CategoryID === undefined || this.state.CategoryID === null || this.state.CategoryID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SkipLog_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        this.ClearDropdownData();
        this.LoadMaterialsEntityObject = {
            "categoryID": this.state.CategoryID,
            "prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetAuditLogReferenceNo_RPRTService(this.LoadMaterialsEntityObject);
        const getData = JSON.parse(res.data.result).Table;
        if (getData.length === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SkipLog_StickyMsg.No_data_found'));
            return false;
        }
        const tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].ID, value: getData[i].Number })
            }
        }
        this.setState({ SKUDropdownData: tempData })
    }
    onSelectReferenceNo = (data: IKeyValueData[]) => {
        this.setState({ ID: data[0].key, Number: data[0].value })
        this.ClearDropdownData();
    }
    Selectcategory(e: any) {
        var val = Number(e);
        this.setState({ CategoryID: val, sticky_show: false })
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
        if (this.state.CategoryID === undefined || this.state.CategoryID === null || this.state.CategoryID === 0) {
            this.stickyText(true, 'warning', 'Warning', 'Please select report type');
            return false;
        }
        if (this.state.ID === undefined || this.state.ID === null || this.state.ID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Please select reference number'));
            return false;
        }
        this.SkipLogServiceEntityObj = {
            "categoryID": this.state.CategoryID,
            "referenceId": this.state.ID
        }
        const res: any = await TableAuditReportStoreCreation.GetTableAuditReportStore(this.SkipLogServiceEntityObj);
        
        if (res.Table.length === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SkipLog_StickyMsg.No_data_found'));
        }
        else {
            this.setState({ SkipLogReturns: res.Table, SkipLogReturns1: res.Table1 })
        }
    }
    public handleChange = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value })
    }
    componentDidMount() {
        document.title = "FalconWMS - Table Audit Report";
        SkipLogReturnsStoreCreation.ClearStore()
    }
    render() {
        const { SkipLogReturns, SkipLogReturns1 } = this.state;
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
                                        <Select
                                            showSearch
                                            style={{ fontSize: 11 }}
                                            // defaultValue="Select Category"
                                            optionFilterProp="children"
                                            onChange={(event) => this.Selectcategory(event)}
                                        >
                                            <Option value="1">{this.props.t('TableAuditReport.Inbound')}</Option>
                                            <Option value="2">{this.props.t('TableAuditReport.Outbound')}</Option>
                                            <Option value="3">{this.props.t('TableAuditReport.Internal_Transfers')}</Option>
                                            <Option value="4">{this.props.t('TableAuditReport.Cycle_Counts')}</Option>
                                        </Select>
                                        <label className="required-label-dropdown-label">{this.props.t('TableAuditReport.Report_Type')}</label>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.SKUDropdownData}
                                            onValueSelect={this.onSelectReferenceNo}
                                            AutocompleteOnChange={this.ReferenceNoAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            defaultValue={this.state.Number}
                                            key={this.state.Number}
                                            label={this.props.t('TableAuditReport.Reference_Number')}
                                        /><SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row button-alignment" span={12}>
                                    <Button onClick={() => this.ViewReports()}>{this.props.t('TableAuditReport.Search')}<SearchOutlined /></Button>
                                    <Button onClick={() => this.export()}>{this.props.t('TableAuditReport.Export')}<FileExcelOutlined /></Button>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col span={24}>
                                    {/* <Table
                                        rowKey="UniqueID"
                                        columns={this.columns}
                                        className="Table_Scroll table-striped-rows"
                                        dataSource={SkipLogReturns}
                                        pagination={{
                                            pageSizeOptions: pageSizeOptions,
                                            showSizeChanger: true,
                                            defaultPageSize: 25,
                                            hideOnSinglePage: SkipLogReturns !== undefined ? SkipLogReturns.length <= 25 ? true : false : true
                                        }}
                                    /> */}
                                    {
                                        SkipLogReturns.length ?
                                            <table className="table" style={{ tableLayout: "auto" }}>
                                                <thead className="currentstock-table-thead">
                                                    <th>S. No.</th>
                                                    <th>Description</th>
                                                    <th>Operation</th>
                                                    <th>Activity By</th>
                                                    <th>Activity Timestamp</th>
                                                </thead>
                                                <tbody>
                                                    {SkipLogReturns.map((item: any, index: any) =>
                                                        <>
                                                            <tr>
                                                                <td>{index + 1}</td>
                                                                <td>{item.TableName}</td>
                                                                <td>
                                                                    {
                                                                        item.IsDataInserted === true ? 'Insert'
                                                                            : item.IsDataUpdated === true ? 'Update'
                                                                                : item.IsDataDeleted === true ? 'Delete' : ''
                                                                    }
                                                                </td>
                                                                <td>{item.ActivityUserName}</td>
                                                                <td>{item.ActivityTimestamp}</td>
                                                            </tr>
                                                            {
                                                                SkipLogReturns1.filter((row: any) => row.HIST_TRN_HistoryHeader_ID === item.HIST_TRN_HistoryHeader_ID).length ?
                                                                    <tr>
                                                                        <td></td>
                                                                        <td colSpan={3}>
                                                                        <table className='ReportTable'>
                                                                            <thead className="currentstock-table-thead">
                                                                                <th>S. No.</th>
                                                                                <th>Description</th>
                                                                                <th>Old Value</th>
                                                                                <th>New Value</th>
                                                                            </thead>
                                                                            <tbody>
                                                                                {SkipLogReturns1.map((item1: any, index1: any) =>
                                                                                    <>
                                                                                        {
                                                                                            item1.HIST_TRN_HistoryHeader_ID === item.HIST_TRN_HistoryHeader_ID ?
                                                                                                <tr>
                                                                                                    <td>{index1 + 1}</td>
                                                                                                    <td>{item1.DataPoint}</td>
                                                                                                    <td>{item1.OldValue}</td>
                                                                                                    <td>{item1.NewValue}</td>
                                                                                                </tr>
                                                                                                : <></>
                                                                                        }
                                                                                    </>
                                                                                )}
                                                                            </tbody>
                                                                        </table>
                                                                        </td>
                                                                        <td></td>
                                                                    </tr>
                                                                    :
                                                                    <></>
                                                            }
                                                        </>
                                                    )}
                                                </tbody>
                                            </table> : <></>
                                    }
                                </Col>
                            </Row>
                        </Card>
                    </div>
                </Content>
            </div>
        )
    }
}

export default withTranslation()(TableAuditReport);


//HIST_TRN_HistoryHeader_ID
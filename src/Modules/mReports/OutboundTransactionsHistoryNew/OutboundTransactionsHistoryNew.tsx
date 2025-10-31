import 'antd/dist/antd.css';
import { Layout, Row, Col, Button, Table, Card } from 'antd';
import { SearchOutlined, FileExcelOutlined, CalendarOutlined } from '@ant-design/icons';
import { Service } from '../../../common/axiosSetup';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import React from 'react';
import { IKeyValueData } from '../../TPL/AccountList/AccountListUtils';
import StickyText from '../../../common/StickyText/StickyText';
import { OutboundTransactioneStoreCreation } from '../../mReports/OutboundTransactionsHistoryNew/OutboundTransactionHistoryStore.store'
import { observer } from 'mobx-react';
import XLSX from 'xlsx-color';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { Excel, pageSizeOptions } from '../../../Auth/Api/Env';
import moment from 'moment';
import Column from 'antd/lib/table/Column';
import ColumnGroup from 'antd/lib/table/ColumnGroup';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
const { Content } = Layout;

interface IOutboundReports {
    WHDropdownData: IKeyValueData[],
    TenantDropdownData: IKeyValueData[],
    MaterialDropdownData: IKeyValueData[],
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
}
@observer
class OutboundTransactionsHistoryNew extends React.Component<any, IOutboundReports> {
    WarehouseEntityObject: any = []
    TenantEntityObject: any = []
    MaterialEntityObject: any = []
    GetoutBoundEntityObject: any = []
    OutboundTransactionHistoryServiceEntityObj: any = []
    data: any = [];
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
            MaterialDropdownData: [],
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
            sticky_message: ''

        }
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            WHDropdownData: [],
            TenantDropdownData: [],
            MaterialDropdownData: [],
        })
    }

    export = async () => {
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('OutboundTransactionsHistory_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
       
        this.OutboundTransactionHistoryServiceEntityObj = {
            "accountID_New": this.UserInfo.AccountID,
            "materialMasterId": this.state.MaterialMasterID,
            "warehouseid": this.state.WarehouseID,
            "TenantID": this.state.TenantID,
            "nofRecordsPerPage": 25,
            "rownumber": 1,
            "fromdate": this.state.FromDate,
            "todate": this.state.ToDate
        }
        const res: any = await OutboundTransactioneStoreCreation.OutboundTransactionDataexportStore(this.OutboundTransactionHistoryServiceEntityObj);
        if (res.length) {
            const workSheet = XLSX.utils.json_to_sheet(res);
            const workBook = XLSX.utils.book_new()
            var len = Object.keys(res[0]).length + 65;
            for (let i = 65; i < len; i++) {
                workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            }
            workSheet['!cols'] = [{ width: 15 }, { width: 15 }, { width: 13 }, { width: 8 }, { width: 8 }, { width: 8 }, { width: 8 }, { width: 8 }
                , { width: 8 }, { width: 8 }, { width: 8 }, { width: 8 }, { width: 8 }, { width: 8 }, { width: 8 }];
            XLSX.utils.book_append_sheet(workBook, workSheet, "columns")
            //Buffer
            //    let buf=XLSX.write(workBook,{bookType:"xlsx",type:"buffer"})
            //Binary string
            XLSX.write(workBook, { bookType: "xlsx", type: "binary" })
            //Download
            XLSX.writeFile(workBook, "OutboundTransactionsHistoryNew.xlsx")
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('OutboundTransactionsHistory_StickyMsg.No_data_to_export'))
            this.componentDidMount();
        }
    }
    OutBoundTrasactionAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({
                WarehouseID: 0, WHCode: '', TenantID: 0, TenantCode: '', MaterialMasterID: 0, MCode: '',sticky_show: false
            })
        }
        this.ClearDropdownData();
        this.WarehouseEntityObject = {
            "UserId": this.UserInfo.UserID,
            "prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetWHDropdown_UserDropdownService(this.WarehouseEntityObject);
        const getData = JSON.parse(res.data.result);
        const tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].WarehouseID, value: getData[i].WHCode })
            }
        }
        this.setState({ WHDropdownData: tempData,sticky_show: false })
    }
    onSelectOutBound = (data: IKeyValueData[]) => {
        this.setState({ WarehouseID: data[0].key, WHCode: data[0].value })
        this.ClearDropdownData();
    }
    OutBoundTenantTrasactionAutoComplete = async (prefix: string) => {
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('OutboundTransactionsHistory_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        if (prefix === '') {
            this.setState({
                TenantID: 0, TenantCode: '', MaterialMasterID: 0, MCode: '',sticky_show: false
            })
        }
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
        this.setState({ TenantDropdownData: tempData ,sticky_show: false})
    }
    onSelectOutBoundTenant = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantCode: data[0].value })
        this.ClearDropdownData();
    }
    OutBoundMaterialTrasactionAutoComplete = async (prefix: string) => {
        if (this.state.TenantID === undefined || this.state.TenantID === null || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('OutboundTransactionsHistory_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        if (prefix === '') {
            this.setState({
                MaterialMasterID: 0, MCode: '',sticky_show: false
            })
        }
        this.ClearDropdownData();
        this.MaterialEntityObject = {
            "TenantID": this.state.TenantID,
            "prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetCC_MaterialsDropDownService(this.MaterialEntityObject);
        const getData = JSON.parse(res.data.result);

        const tempData = []

        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].MaterialMasterID, value: getData[i].MCode })
            }


        }
        this.setState({ MaterialDropdownData: tempData ,sticky_show: false})
    }
    onSelectOutBoundMaterial = (data: IKeyValueData[]) => {
        this.setState({ MaterialMasterID: data[0].key, MCode: data[0].value })
        this.ClearDropdownData();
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
            sticky_show: val,
        })
    }
    async ViewReports() {
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('OutboundTransactionsHistory_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
       
        this.OutboundTransactionHistoryServiceEntityObj = {
            "accountID_New": this.UserInfo.AccountID,
            "materialMasterId": this.state.MaterialMasterID,
            "warehouseid": this.state.WarehouseID,
            "TenantID": this.state.TenantID,
            "nofRecordsPerPage": 25,
            "rownumber": 1,
            "fromdate": this.state.FromDate,
            "todate": this.state.ToDate
        }
        const res: any = await OutboundTransactioneStoreCreation.GetOutboundTransactionDataStore(this.OutboundTransactionHistoryServiceEntityObj);
        if (res.length === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('OutboundTransactionsHistory_StickyMsg.No_data_found'));
        }

    }
    public handleChange = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value,sticky_show: false, })
    }
    componentDidMount() {
        document.title = "FalconWMS - Outbound Transaction History";
        OutboundTransactioneStoreCreation.ClearStore()
    }
    public render() {
        const { OutboundTransactionReturns } = OutboundTransactioneStoreCreation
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
                                        label={this.props.t('OutboundTransactionsHistory.Warehouse')}
                                    /><SearchOutlined className="Icon_Align" />
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <Autocomplete
                                        options={this.state.TenantDropdownData}
                                        onValueSelect={this.onSelectOutBoundTenant}
                                        AutocompleteOnChange={this.OutBoundTenantTrasactionAutoComplete}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        defaultValue={this.state.TenantCode}
                                        key={this.state.TenantCode}
                                        label={this.props.t('OutboundTransactionsHistory.Tenant')}
                                    /><SearchOutlined className="Icon_Align" />

                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <Autocomplete
                                        options={this.state.MaterialDropdownData}
                                        onValueSelect={this.onSelectOutBoundMaterial}
                                        AutocompleteOnChange={this.OutBoundMaterialTrasactionAutoComplete}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        defaultValue={this.state.MCode}
                                        key={this.state.MCode}
                                        label={this.props.t('OutboundTransactionsHistory.SKU')}
                                    /><SearchOutlined className="Icon_Align" />

                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <input type="date"
                                        name="FromDate"
                                        max={this.state.ToDate === "" ? new Date().toISOString().split('T')[0] : this.state.ToDate}
                                        value={
                                            this.state.FromDate !== "Invalid date" ||
                                                this.state.FromDate !== null
                                                ? moment(this.state.FromDate).format(
                                                    "YYYY-MM-DD"
                                                )
                                                : ""
                                        }
                                        onChange={this.handleChange} />
                                    <label>{this.props.t('OutboundTransactionsHistory.From_Date')}</label>
                                    <CalendarOutlined className="Icon_Align" />
                                </div>
                            </Col>
                        </Row>
                        <Row gutter={16}>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <input type="date"
                                        name="ToDate"
                                        min={this.state.FromDate}
                                        max={new Date().toISOString().split('T')[0]}
                                        value={
                                            this.state.ToDate !== "Invalid date" ||
                                                this.state.ToDate !== null
                                                ? moment(this.state.ToDate).format(
                                                    "YYYY-MM-DD"
                                                )
                                                : ""
                                        }
                                        onChange={this.handleChange} />
                                    <label>{this.props.t('OutboundTransactionsHistory.To_Date')}</label>
                                    <CalendarOutlined className="Icon_Align" />
                                </div>
                            </Col>
                            <Col className="gutter-row button-alignment" span={18}>
                                <Button onClick={() => this.ViewReports()} >{this.props.t('OutboundTransactionsHistory.Search')}<SearchOutlined /></Button>
                                <Button onClick={() => this.export()} >{this.props.t('OutboundTransactionsHistory.Export')}<FileExcelOutlined /></Button>
                            </Col>
                        </Row>
                        {OutboundTransactionReturns.length <= 0 ? <></> :
                            <>
                                <Row gutter={16}>
                                    <Col span={24}>
                                        <Table
                                            rowKey="UniqueID"
                                            className="table-striped-rows"
                                            dataSource={OutboundTransactionReturns}
                                            pagination={{
                                                pageSizeOptions: pageSizeOptions,
                                                showSizeChanger: true,
                                                defaultPageSize: 25,
                                                hideOnSinglePage: OutboundTransactionReturns !== undefined ? OutboundTransactionReturns.length <= 25 ? true : false : true
                                            }}
                                        >
                                            <Column title={this.props.t('OutboundTransactionsHistory.SKU')} dataIndex="MCode" key="age" />
                                            <Column title={this.props.t('OutboundTransactionsHistory.Tenant_Code')} dataIndex="TenantCode" key="age" />
                                            <Column title={this.props.t('OutboundTransactionsHistory.Year_Of_Trans')} dataIndex="TrYear" key="age" align='right'/>
                                            <ColumnGroup title={this.props.t('OutboundTransactionsHistory.Total_issued_Quantity_No_of_Outbounds')}>
                                                <Column title={this.props.t('OutboundTransactionsHistory.Jan')} dataIndex="1" key="Jan" />
                                                <Column title={this.props.t('OutboundTransactionsHistory.Feb')} dataIndex="2" key="Feb" />
                                                <Column title={this.props.t('OutboundTransactionsHistory.March')} dataIndex="3" key="Mar" />
                                                <Column title={this.props.t('OutboundTransactionsHistory.April')} dataIndex='4' key="Apr" />
                                                <Column title={this.props.t('OutboundTransactionsHistory.May')} dataIndex="5" key="May" />
                                                <Column title={this.props.t('OutboundTransactionsHistory.June')} dataIndex="6" key="Jun" />
                                                <Column title={this.props.t('OutboundTransactionsHistory.July')} dataIndex="7" key="Jul" />
                                                <Column title={this.props.t('OutboundTransactionsHistory.Aug')} dataIndex="8" key="Aug" />
                                                <Column title={this.props.t('OutboundTransactionsHistory.Sep')} dataIndex="9" key="Sep" />
                                                <Column title={this.props.t('OutboundTransactionsHistory.Oct')} dataIndex='10' key="Oct" />
                                                <Column title={this.props.t('OutboundTransactionsHistory.Nov')} dataIndex="11" key="Nov" />
                                                <Column title={this.props.t('OutboundTransactionsHistory.Dec')} dataIndex="12" key="Dec" />
                                            </ColumnGroup>
                                        </Table>
                                    </Col>
                                </Row>
                            </>
                        }
                        </Card>
                    </div>
                </Content>
            </div>
        );
    }
}

export default withTranslation()(OutboundTransactionsHistoryNew);
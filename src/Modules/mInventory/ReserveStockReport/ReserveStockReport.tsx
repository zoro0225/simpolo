import { Card, Row, Col, Button, Table, Pagination } from 'antd'
import { Content } from 'antd/lib/layout/layout'
import { FileExcelOutlined, SearchOutlined } from '@ant-design/icons';
import { Component } from 'react'
import { Excel, pageSizeOptions } from '../../../Auth/Api/Env'
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete'
import StickyText from '../../../common/StickyText/StickyText'
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
// import { InventoryAutoCompleteService } from '../../../common/Services/InventoryAutoComplete/InventoryAutoCompleteServices.service';
import { withTranslation } from 'react-i18next';
import XLSX from 'xlsx-color';
import { ReserveStockReportService } from './ReserveStockReportService.service';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';


interface IKeyValueData {
    key: number,
    value: string
}

interface IReserve {
    WHDropdownData: IKeyValueData[]
    TenantDropdownData: IKeyValueData[]
    WarehouseID: number
    WHCode: string
    TenantID: number
    TenantName: string
    sticky_show: boolean
    sticky_type: string
    sticky_title: string
    sticky_message: string
    TableData: any
    SKUDropdownData: IKeyValueData[]
    SKUID: number
    SKU: string
    TotalCount: number
    PageSize: number
    PageIndex: number
}
class ReserveStockReport extends Component<any, IReserve> {
    DropdownServiceobj: CommonAutoCompleteServices;
    ReserveStockServiceobj: ReserveStockReportService;
    UserInfo: UserInfoEntity;
    columns: any[];
    constructor(props: any) {
        super(props);
        this.DropdownServiceobj = new CommonAutoCompleteServices();
        this.ReserveStockServiceobj = new ReserveStockReportService();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            WHDropdownData: [],
            TenantDropdownData: [],
            WarehouseID: 0,
            WHCode: '',
            TenantID: 0,
            TenantName: '',
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            TableData: [],
            SKUDropdownData: [],
            SKUID: 0,
            SKU: '',
            TotalCount: 0,
            PageSize: 25,
            PageIndex: 1
        }
        this.columns = [
            { title: `${this.props.t('ReservedStockReport.Tenant')}`, dataIndex: 'Tenant'},
            {
                title: `${this.props.t('ReservedStockReport.SKU')}`,
                dataIndex: 'SKU',
                render: (text: any) => <span className='Nowrap'>{text}</span>
            },
            {title:`${this.props.t('ReservedStockReport.Description')}`, dataIndex: 'SKUDesc'},
            {title:`${this.props.t('ReservedStockReport.OBDNumber')}`, dataIndex: 'OBDNumber'},
            { title: `${this.props.t('ReservedStockReport.Available_Qty')}`,dataIndex: 'AvailableQty',align: 'right' },
            { title: `${this.props.t('ReservedStockReport.Reserved_Qty')}`,dataIndex: 'ReservedQty',align: 'right'},
            { title: `${this.props.t('ReservedStockReport.UoM_Qty')}`,dataIndex: 'UoM'}
        ]
    }

    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            WHDropdownData: [],
            TenantDropdownData: [],
        })
    }

    WarehouseAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ WarehouseID: 0, WHCode: "", TenantID: 0, TenantName: "", SKU: '', SKUID: 0, sticky_show: false })
        }
        this.ClearDropdownData();
        let WarehouseEntityObject = {
            "USERID": this.UserInfo.UserID,
            "Prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetWHDropdown_UserDropdownService(WarehouseEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].WarehouseID, value: getData[i].WHCode })
            }
        }
        this.setState({ WHDropdownData: tempData, sticky_show: false });
    }
    onSelectwarehouse = (data: IKeyValueData[]) => {
        this.setState({ WarehouseID: data[0].key, WHCode: data[0].value, TenantID: 0, TenantName: "", sticky_show: false })
        this.ClearDropdownData();
    }
    TenantAutoComplete = async (prefix: string) => {
        this.ClearDropdownData();
        if (this.state.WarehouseID === null || this.state.WarehouseID === undefined || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('CurrentStockReport_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        if (prefix === "") {
            this.setState({ TenantID: 0, TenantName: "", TenantDropdownData: [], sticky_show: false, SKUDropdownData: [], SKU: '', SKUID: 0 });
        }

        let TenantDropdownEntityObject: any = {
            prefix: prefix,
            whid: this.state.WarehouseID
        }
        const res: any = await this.DropdownServiceobj.GetTenantsDropdown_WarehouseService(TenantDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            if (getData.length === 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('CurrentStockReport_StickyMsg.No_data_found')}`);
                this.setState({ TenantDropdownData: [] });
                return false;
            }
            else {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].TenantID, value: getData[i].TenantCode })
                }
            }
            this.setState({ TenantDropdownData: tempData, sticky_show: false });
        }
    }
    onSelectTenant = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantName: data[0].value })
        this.ClearDropdownData();
    }

    SKUAutoComplete = async (prefix: string) => {
        if (this.state.TenantID === null || this.state.TenantID === undefined || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('CurrentStockReport_StickyMsg.Please_Select_Tenant')}`);
            return false;
        }
        if (prefix === "") {
            this.setState({ SKUID: 0, SKU: "", sticky_show: false });
        }
        this.ClearDropdownData();

        let MaterialDropdownEntityObject: any = {
            prefix: prefix,
            TenantID: this.state.TenantID
        }
        const res: any = await this.DropdownServiceobj.GetCC_MaterialsDropDownService(MaterialDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].MaterialMasterID, value: getData[i].MCode })
            }
        }
        this.setState({ SKUDropdownData: tempData, sticky_show: false });
    }
    onSelectSKU = (data: IKeyValueData[]) => {
        this.setState({ SKUID: data[0].key, SKU: data[0].value, sticky_show: false, SKUDropdownData: [] })
    }

    getDataFromSticky(val: boolean) {
        this.setState({ sticky_show: val })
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

    GettData = async () => {
        this.setState({ sticky_show: false })
        if (this.state.WarehouseID === null || this.state.WarehouseID === undefined || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('CurrentStockReport_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        let ReserveStockReportEntityObject = { 
            'tenantid': this.state.TenantID,
            'materialmasterid': this.state.SKUID,
            'warehouseid': this.state.WarehouseID,
            'rownumber': 1,
            'nofrecordsperpage': this.state.PageSize,
            'isexcel': 0,
            'loginaccountid': this.UserInfo.AccountID,
            'loginuserid': this.UserInfo.UserID,
            'logintanentid': this.UserInfo.TenantID
         }
        const res: any = await this.ReserveStockServiceobj.GetReserveStockReportService(ReserveStockReportEntityObject);
        var getData = JSON.parse(res.data.result)?.Table;
        this.setState({ TableData: getData, TotalCount: getData[0]?.Totalcount })
    }

    export = async () => {
        var tempdata: any = []
        this.setState({ sticky_show: false })
        if (this.state.WarehouseID === null || this.state.WarehouseID === undefined || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('CurrentStockReport_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        let ReserveStockReportEntityObject = {
            'tenantid': this.state.TenantID,
            'materialmasterid': this.state.SKUID,
            'warehouseid': this.state.WarehouseID,
            'rownumber': 1,
            'nofrecordsperpage': this.state.PageSize,
            'isexcel': 1,
            'loginaccountid': this.UserInfo.AccountID,
            'loginuserid': this.UserInfo.UserID,
            'logintanentid': this.UserInfo.TenantID
        }
        const res: any = await this.ReserveStockServiceobj.GetReserveStockReportService(ReserveStockReportEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        for (var j = 0; j < getData.length; j++) {
            // eslint-disable-next-line no-loop-func
            tempdata.push({
                'Tenant': getData[j].Tenant,
                'SKU': getData[j].SKU,
                'Description': getData[j].SKUDesc,
                'OBDNumber': getData[j].OBDNumber,
                'Available Qty.': getData[j].AvailableQty,
                'Reserved Qty.': getData[j].ReservedQty,
                'UoM/Qty.': getData[j].UoM,
            })
        }
        if (tempdata.length) {
            const workSheet = XLSX.utils.json_to_sheet(tempdata);
            const workBook = XLSX.utils.book_new()
            var len = Object.keys(tempdata[0]).length + 65;
            for (let i = 65; i < len; i++) {
                workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            }
            workSheet['!cols'] = [{ width: 15 }, { width: 18 }, { width: 45 }, { width: 25 }, { width: 15 }, { width: 15 }, { width: 15 }];

            XLSX.utils.book_append_sheet(workBook, workSheet, "ReservedStockReport")
            //Buffer
            //let buf=XLSX.write(workBook,{bookType:"xlsx",type:"buffer"})
            //Binary string
            XLSX.write(workBook, { bookType: "xlsx", type: "binary" })
            //Download
            XLSX.writeFile(workBook, "ReservedStockReport.xlsx")
        }
    }

    onChangePagination = async (page: any, PageSize: any) => {
        if (page === 0) {
            page = 1
        }
        this.setState({ sticky_show: false })
        let ReserveStockReportEntityObject = {
            'tenantid': this.state.TenantID,
            'materialmasterid': this.state.SKUID,
            'warehouseid': this.state.WarehouseID,
            'rownumber': page,
            'nofrecordsperpage': PageSize,
            'isexcel': 0,
            'loginaccountid': this.UserInfo.AccountID,
            'loginuserid': this.UserInfo.UserID,
            'logintanentid': this.UserInfo.TenantID
        }
        const res: any = await this.ReserveStockServiceobj.GetReserveStockReportService(ReserveStockReportEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        this.setState({ TableData: getData, TotalCount: getData[0]?.Totalcount, PageIndex:page, PageSize:PageSize })
    };

    componentDidMount() {
        document.title = "FalconWMS - Reserved Stock Report";
    }

    render() {
        const { t } = this.props;
        const { TotalCount } = this.state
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
                                <Col className='gutter-row' span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.WHDropdownData}
                                            defaultValue={this.state.WHCode}
                                            onValueSelect={this.onSelectwarehouse}
                                            AutocompleteOnChange={this.WarehouseAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.WHCode}
                                            label='Warehouse'
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className='gutter-row' span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.TenantDropdownData}
                                            defaultValue={this.state.TenantName}
                                            onValueSelect={this.onSelectTenant}
                                            AutocompleteOnChange={this.TenantAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.TenantName}
                                            label='Tenant'
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className='gutter-row' span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.SKUDropdownData}
                                            defaultValue={this.state.SKU}
                                            onValueSelect={this.onSelectSKU}
                                            AutocompleteOnChange={this.SKUAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.SKU}
                                            label='SKU'
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className='gutter-row button-alignment' span={3}>
                                    <Button onClick={() => this.GettData()}>Search<SearchOutlined /></Button>
                                </Col>
                                <Col span={3}>
                                    <Button onClick={() => this.export()}>Export Excel<FileExcelOutlined /></Button>
                                </Col>
                            </Row>
                            {this.state.TableData.length <= 0 ? <></> :
                                <>
                                    <Row gutter={16}>
                                        <Col span={24}>
                                            <Table
                                                rowKey="serialno"
                                                columns={this.columns}
                                                dataSource={this.state.TableData}
                                                pagination={false}
                                            />
                                            {
                                                TotalCount < 25 ? <div style={{ height: '36px' }}></div> :
                                                    <Pagination
                                                        total={TotalCount}
                                                        pageSize={this.state.PageSize}
                                                        current={this.state.PageIndex}
                                                        onChange={this.onChangePagination}
                                                        pageSizeOptions={pageSizeOptions}
                                                        showSizeChanger
                                                    />
                                            }
                                            {/* <Table rowKey="SONumber" rowSelection={rowSelection} columns={this.columns} dataSource={SOData} onChange={onChange} pagination = {false} /> */}
                                        </Col>
                                    </Row>
                                </>
                            }
                        </Card>
                    </div>

                </Content>
            </div>
        )
    }
}
export default withTranslation()(ReserveStockReport)

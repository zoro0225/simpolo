import { Row, Col, Layout, Button, Table, Select, Pagination, Card } from 'antd'
import { SearchOutlined, FileExcelOutlined } from '@ant-design/icons';
import React from 'react';
import { IMaterialAgeingType, IKeyValueData } from './MaterialAgeingReportNewUtils';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { observer } from 'mobx-react';
import StickyText from '../../../common/StickyText/StickyText';
import { MaterialAgeingReportNewStore } from './MaterialAgeingReportNewStore.store';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import XLSX from 'xlsx-color';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { Excel, pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
const { Content } = Layout;
const { Option } = Select


@observer
class MaterialAgeingReportNew extends React.Component<any, IMaterialAgeingType> {
    columns: any = [];
    data: any = [];
    DropdownServiceobj: CommonAutoCompleteServices;
    dropdownData: any = [];
    WarehouseEntityObject: any = [];
    TanantEntityObject: any = [];
    MaterialEntityObject: any = [];
    ZoneEntityObject: any = [];
    getMaterialAgeingReportEntityObject: any = [];
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.DropdownServiceobj = new CommonAutoCompleteServices();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            WHDropdownData: [],
            TenantDropdownData: [],
            SKUDropdownData: [],
            ZoneDropdownData: [],
            WHCode: '',
            UserId: 0,
            visible: false,
            WarehouseID: 0,
            TenantID: 0,
            TenantCode: '',
            MaterialMasterID: 0,
            MCODE: '',
            LocationZoneID: 0,
            LocationZoneCode: "",
            StatusID: 0,
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            PageSize: 25,
            page: 1,
            TotalCount: 0
        }
        this.columns = [
            { title: `${this.props.t('MaterialAgeingReport.S_No')}`, align: 'right', dataIndex: 'RID',width:10 },
            { title: `${this.props.t('MaterialAgeingReport.SKU')}`, dataIndex: 'PartNo' },
            { title: `${this.props.t('MaterialAgeingReport.SKU_Description')}`, dataIndex: 'MDescription' },
            { title: `${this.props.t('MaterialAgeingReport.Tenant')}`, dataIndex: 'TenantName' },
            { title: `${this.props.t('MaterialAgeingReport.Location')}`, dataIndex: 'Location' },
            { title: `${this.props.t('MaterialAgeingReport.UoM_QTY')}`, dataIndex: 'UoM',align: 'center'  },
            { title: `${this.props.t('MaterialAgeingReport.Available_Qty')}`, dataIndex: 'AvailableQTY', align: 'right' },
            { title: `${this.props.t('MaterialAgeingReport.Received_Date')}`, dataIndex: 'ReceivedDate' },
            { title: `${this.props.t('MaterialAgeingReport.Age_in_Days')}`, dataIndex: 'Age',align:'right' }
        ];
    }
    export = async () => {
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('MaterialAgeingReport_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        
        this.getMaterialAgeingReportEntityObject = {
            "AgeIndays": this.state.StatusID,
            "ZoneCode": this.state.LocationZoneCode,
            "MaterialMasterId": this.state.MaterialMasterID,
            "AccountID_New": this.UserInfo.AccountID,
            "Warehouseid": this.state.WarehouseID,
            "TenantID_New": this.state.TenantID,
            "IsExport": 0,
            "NofRecordsPerPage": 1000000,
            "Rownumber": 1,
        }
        const res: any = await MaterialAgeingReportNewStore.MaterialAgeingReportExport(this.getMaterialAgeingReportEntityObject)
        if (res.length) {
            const workSheet = XLSX.utils.json_to_sheet(res);
        
            const workBook = XLSX.utils.book_new()
            var len = Object.keys(res[0]).length + 65;
            for (let i = 65; i < len; i++) {
                workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            }
            workSheet['!cols'] = [{ width: 10 }, { width: 25 }, { width: 13 }, { width: 15 }, { width: 12 }, { width: 18 }, { width: 15 }, { width: 14 }];
            XLSX.utils.book_append_sheet(workBook, workSheet, "columns")
            XLSX.write(workBook, { bookType: "xlsx", type: "binary" })
            XLSX.writeFile(workBook, "MaterialAgeingReport.xlsx")
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('MaterialAgeingReport_StickyMsg.No_data_to_export'))
            this.componentDidMount();
        }
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            WHDropdownData: [],
            TenantDropdownData: [],
            SKUDropdownData: [],
            ZoneDropdownData: [],
        })
    }

    WarehouseAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({
                WarehouseID: 0, WHCode: '', LocationZoneID: 0, LocationZoneCode: '', TenantID: 0, TenantCode: '', MaterialMasterID: 0, MCODE: ''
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
    ZoneAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({
                LocationZoneID: 0, LocationZoneCode: '', MaterialMasterID: 0, MCODE: ''
            })
        }
        this.ClearDropdownData();
        if (this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('MaterialAgeingReport_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        this.ZoneEntityObject = {
            "WarehouseID": this.state.WarehouseID.toString(),
            "AccountID": this.UserInfo.AccountID,
            "prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetZonesListLMService(this.ZoneEntityObject);
        const getData = JSON.parse(res.data.result)
        const tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].LocationZoneID, value: getData[i].LocationZoneCode })
            }
        }
        this.setState({ ZoneDropdownData: tempData })
    }
    onSelectZone = (data: IKeyValueData[]) => {
        this.setState({ LocationZoneID: data[0].key, LocationZoneCode: data[0].value })
        this.ClearDropdownData();
    }
    TenantAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({
                TenantID: 0, TenantCode: '', MaterialMasterID: 0, MCODE: ''
            })
        }
        this.ClearDropdownData();
        if (this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('MaterialAgeingReport_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        this.TanantEntityObject = {
            "whid": this.state.WarehouseID,
            "prefix": prefix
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
    MaterialAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({
                MaterialMasterID: 0, MCODE: ''
            })
        }
        this.ClearDropdownData();
         if (this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('MaterialAgeingReport_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        this.MaterialEntityObject = {
            "TenantID": this.state.TenantID,
            "prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetCC_MaterialsDropDownService(this.MaterialEntityObject);
        var getData = JSON.parse(res.data.result)
        var tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].MaterialMasterID, value: getData[i].MCode })
            }
        }
        this.setState({ SKUDropdownData: tempData })
    }
    onSelectMaterial = (data: IKeyValueData[]) => {
        this.setState({ MaterialMasterID: data[0].key, MCODE: data[0].value })
        this.ClearDropdownData();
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
        this.getMaterialAgeingReportEntityObject = {
            "AgeIndays": this.state.StatusID,
            "ZoneCode": this.state.LocationZoneCode,
            "MaterialMasterId": this.state.MaterialMasterID,
            "AccountID_New": this.UserInfo.AccountID,
            "Warehouseid": this.state.WarehouseID,
            "TenantID_New": this.state.TenantID,
            "IsExport": 0,
            "NofRecordsPerPage": PageSize,
            "Rownumber": page,
        }
        const TotalRecords: any = await MaterialAgeingReportNewStore.getMaterialAgeingReportStore(this.getMaterialAgeingReportEntityObject)
        if (TotalRecords === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('MaterialAgeingReport_StickyMsg.No_Data_Found'));
        }
        else {
            this.setState({ TotalCount: TotalRecords })
        }
    };
    async MaterialAgeingReport() {
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('MaterialAgeingReport_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
       
        this.getMaterialAgeingReportEntityObject = {
            "AgeIndays": this.state.StatusID,
            "ZoneCode": this.state.LocationZoneCode,
            "MaterialMasterId": this.state.MaterialMasterID,
            "AccountID_New": this.UserInfo.AccountID,
            "Warehouseid": this.state.WarehouseID,
            "TenantID_New": this.state.TenantID,
            "IsExport": 0,
            "NofRecordsPerPage": 25,
            "Rownumber": 1,
        }
        const TotalRecords: any = await MaterialAgeingReportNewStore.getMaterialAgeingReportStore(this.getMaterialAgeingReportEntityObject)
        if (TotalRecords === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('MaterialAgeingReport_StickyMsg.No_Data_Found'));
            this.setState({ TotalCount: 0 })
        }
        else {
            this.setState({ TotalCount: TotalRecords })
        }
    }
    SelectStatus = (e: any) => {
        var val = Number(e);
        this.setState({ StatusID: val,sticky_show:false })
    }
    componentDidMount() {
        document.title = "FalconWMS - Material Ageing Report";
        MaterialAgeingReportNewStore.ClearStore();
    }
    public render() {
        const { MaterialAgeingNew } = MaterialAgeingReportNewStore;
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
                                        label={this.props.t('MaterialAgeingReport.Warehouse')} />
                                    <span className="required-label"></span>
                                    <SearchOutlined className="Icon_Align" />
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <Autocomplete
                                        options={this.state.ZoneDropdownData}
                                        onValueSelect={this.onSelectZone}
                                        AutocompleteOnChange={this.ZoneAutoComplete}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        defaultValue={this.state.LocationZoneCode}
                                        key={this.state.LocationZoneCode}
                                        label={this.props.t('MaterialAgeingReport.Zone')} />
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
                                        label={this.props.t('MaterialAgeingReport.Tenant')} />
                                    <SearchOutlined className="Icon_Align" />
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <Autocomplete
                                        options={this.state.SKUDropdownData}
                                        onValueSelect={this.onSelectMaterial}
                                        AutocompleteOnChange={this.MaterialAutoComplete}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        defaultValue={this.state.MCODE}
                                        key={this.state.MCODE}
                                        label={this.props.t('MaterialAgeingReport.SKU')} />
                                    <SearchOutlined className="Icon_Align" />
                                </div>
                            </Col>
                        </Row>
                        <Row gutter={16}>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <Select
                                        showSearch
                                        style={{ fontSize: 11 }}
                                        defaultValue={this.props.t('MaterialAgeingReport.Select_Age_in_Days')}
                                        optionFilterProp="age"
                                        onSelect={(event: any) => this.SelectStatus(event)}>
                                        <Option value="0">{this.props.t('MaterialAgeingReport.Select_Age_in_Days')}</Option>
                                        <Option value="1">0-30</Option>
                                        <Option value="2">31-90</Option>
                                        <Option value="3">91-180</Option>
                                        <Option value="4">181-365</Option>
                                        <Option value="5">{this.props.t('MaterialAgeingReport.Above')} 365</Option>
                                    </Select>
                                    <label className="required-label-dropdown-label">{this.props.t('MaterialAgeingReport.Select_Age_In_Days')}</label>
                                </div>
                            </Col>
                            <Col className="gutter-row button-alignment" span={18}>
                                <Button onClick={() => this.MaterialAgeingReport()}>{this.props.t('MaterialAgeingReport.Search')}<SearchOutlined /></Button>
                                <Button onClick={() => this.export()}>{this.props.t('MaterialAgeingReport.Export')}<FileExcelOutlined /></Button>
                            </Col>
                        </Row>
                        {MaterialAgeingNew.length <= 0 ? <></> :
                            <>
                                <Row>
                                    <Col span={24} className="SO_Table_Scroll" >
                                            <Table
                                                rowKey="UniqueID"
                                                columns={this.columns}
                                                className="SOHeader_Table"
                                                //className="Table_Scroll table-striped-rows"
                                                dataSource={MaterialAgeingNew}
                                                pagination={false}
                                                summary={(pageData) => {
                                                    const totalAvailableQty = pageData.reduce((sum, row) => sum + (row.AvailableQTY || 0), 0);
                                                    return (
                                                        <>
                                                            <Table.Summary.Row>
                                                                <Table.Summary.Cell index={0}><h3>Total</h3></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={1}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={2}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={3}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={4}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={5}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={6} className="align_right">{totalAvailableQty}</Table.Summary.Cell>
                                                                <Table.Summary.Cell index={7}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={8}></Table.Summary.Cell>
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
                                TotalCount < 25 ? <div style={{ height: '36px' }}></div> :
                                <Pagination
                                    total={TotalCount}
                                    defaultPageSize={this.state.PageSize}
                                    defaultCurrent={this.state.page}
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

export default withTranslation()(MaterialAgeingReportNew);
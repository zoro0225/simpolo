import { Button, Card, Col, Pagination, Row, Table } from "antd";
import { Content } from "antd/lib/layout/layout";
import React from "react";
import { withTranslation } from "react-i18next";
import StickyText from "../../../common/StickyText/StickyText";
import Autocomplete from "../../../common/AutoComplete/MerlinAutoComplete";
import { CalendarOutlined, FileExcelOutlined, SearchOutlined } from '@ant-design/icons';
import { CommonAutoCompleteServices } from "../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service";
import { LoginStoreCreation } from "../../General/Login/LoginStore.store";
import { UserInfoEntity } from "../../General/Login/LoginUtils";
import { Excel, pageSizeOptions } from "../../../Auth/Api/Env";
import XLSX from 'xlsx-color';
import { PalletConsolidationReportService } from "./PalletConsolidationReportSerive.service";

interface IKeyValueData {
    key: number,
    value: string
}
interface IStockAdjustment {
    TableData: any[],
    WHDropdownData: IKeyValueData[],
    TenantDropdownData: IKeyValueData[],
    MaterialDropdownData: IKeyValueData[],
    LocationDropdownData: IKeyValueData[],
    PalletDropdownData: IKeyValueData[],
    WHCode: string;
    WarehouseID: number;
    TenantID: number,
    TenantCode: string;
    ToDate: string;
    FromDate: string;
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string,
    PageSize: number,
    PageIndex: number,
    TotalCount: number
    MCode: string
    MaterialMasterID: number
    FromLoction: string
    FromLocationID: number
    CartonID: number
    CartonCode: string
}

class PalletConsolidationReport extends React.Component<any, IStockAdjustment> {
    columns: any = [];
    DropdownServiceobj: CommonAutoCompleteServices;
    PalletConsolidationServiceobj: PalletConsolidationReportService;
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.DropdownServiceobj = new CommonAutoCompleteServices();
        this.PalletConsolidationServiceobj = new PalletConsolidationReportService();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            TableData: [],
            WHDropdownData: [],
            TenantDropdownData: [],
            MaterialDropdownData: [],
            LocationDropdownData: [],
            PalletDropdownData: [],
            WHCode: '',
            WarehouseID: 0,
            TenantID: 0,
            TenantCode: '',
            ToDate: "",
            FromDate: "",
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            PageSize: 25,
            PageIndex: 1,
            TotalCount: 0,
            MCode: '',
            MaterialMasterID: 0,
            FromLoction: '',
            FromLocationID: 0,
            CartonID: 0,
            CartonCode: '',
        }
        this.columns = [
            //Plant/Tenant	Pallet ID 	From Location	SKU	From Pallet 	To Pallet	
            // Transfer Qty	Transaction Date	Transaction ID
            { title: `${this.props.t('InternalTransferRequest.Tenant')}`, dataIndex: 'Tenant' },
            { title: `${this.props.t('InternalTransferRequest.SKU')}`, dataIndex: 'SKU' },
            { title: `${this.props.t('ExpiryDateReport.Location')}`, dataIndex: 'Location' },
            { title: `${this.props.t('InternalTransferRequest.From_Pallt')}`, dataIndex: 'Pallet' },
            { title: `${this.props.t('InternalTransferRequest.To_Location')}`, dataIndex: 'To Location' },
            { title: `${this.props.t('InternalTransferRequest.To_Pallet')}`, dataIndex: 'To Pallet' },
            { title: `${this.props.t('ExpiryDateReport.Transfer_Qty')}`, dataIndex: 'Transfer Qty.', align: 'right' },
            { title: `${this.props.t('ExpiryDateReport.Transaction_Number')}`, dataIndex: 'Transaction Number' },
            { title: `${this.props.t('ExpiryDateReport.Transaction_Date')}`, dataIndex: 'Transaction Date' }
        ];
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
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            WHDropdownData: [],
            TenantDropdownData: []
        })
    }
    WarehouseAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ WarehouseID: 0, WHCode: '', TenantID: 0, TenantCode: '' })
        }
        this.ClearDropdownData();
        let WarehouseEntityObject: any = {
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
            this.setState({ TenantID: 0, TenantCode: '' })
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
    MaterialAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ MaterialMasterID: 0, MCode: '', FromLocationID: 0, FromLoction: '', CartonID: 0, CartonCode: '', sticky_show: false });
        }
        this.ClearDropdownData();
        let MaterialDropdownEntityObject = {
            prefix: prefix,
            TenantID: this.state.TenantID,
        }
        const res: any = await this.DropdownServiceobj.GetMaterial_InternalService(MaterialDropdownEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var tempData = [];
            if (getData.length) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].MaterialMasterID, value: getData[i].MCode })
                }
                this.setState({ MaterialDropdownData: tempData, sticky_show: false });
            }
            else {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.No_Data_Found'));
            }
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        }
    }
    onSelectMaterial = (data: IKeyValueData[]) => {
        this.setState({ MaterialMasterID: data[0].key, MCode: data[0].value, sticky_show: false })
        this.ClearDropdownData();
    }
    LocationsAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ FromLocationID: 0, FromLoction: '', CartonID: 0, CartonCode: '', sticky_show: false });
        }
        this.ClearDropdownData();
        let LocationsDropdownEntityObject = {
            TenantID: this.state.TenantID,
            AccountID: this.UserInfo.AccountID,
            WarehouseID: this.state.WarehouseID,
            MaterialMasterId: this.state.MaterialMasterID,
            prefix: prefix
        }
        const res: any = await this.DropdownServiceobj.GetLocationsDropDownService(LocationsDropdownEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var tempData = [];
            if (getData.length) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].LocationID, value: getData[i].Location })
                }
                this.setState({ LocationDropdownData: tempData, sticky_show: false });
            }
            else {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.No_Data_Found'));
            }
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        }
    }
    onSelectLocations = async (data: IKeyValueData[]) => {
        this.setState({ FromLocationID: data[0].key, FromLoction: data[0].value });
    }
    PalletDataAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ CartonID: 0, CartonCode: '', sticky_show: false });
        }
        this.ClearDropdownData();
        let PalletDataEntityObject = {
            LocationID: this.state.FromLocationID,
            WarehouseID: this.state.WarehouseID,
            MaterialMasterId: this.state.MaterialMasterID,
            prefix: prefix
        }
        const res: any = await this.DropdownServiceobj.GetPalletsDropDownService(PalletDataEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var tempData = [];
            if (getData.length) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].CartonID, value: getData[i].CartonCode })
                }
                this.setState({ PalletDropdownData: tempData });
            }
            else {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.No_Data_Found'));
            }
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        }
    }
    onSelectPalletData = async (data: IKeyValueData[]) => {
        this.setState({ CartonID: data[0].key, CartonCode: data[0].value, sticky_show: false })
        this.ClearDropdownData();
    }
    public handleChange = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false })
    }
    async GetDataBySearch() {
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('IBSummaryReport_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        if (this.state.TenantID === undefined || this.state.TenantID === null || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('IBSummaryReport_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        if (this.state.MCode === null || this.state.MCode === undefined || this.state.MCode === '') {
            this.stickyText(true, 'warning', 'Warning', this.props.t('InternalTransferRequest_StickyMsg.Please_Select_SKU'));
            return false;
        }
        let GetLoadingScanObject: any = {
            "warehouseID": this.state.WarehouseID,
            "tenantID": this.state.TenantID,
            "MMID":this.state.MaterialMasterID,
            "locationID":this.state.FromLocationID,
            "cartonID":this.state.CartonID,
            "fromdate": this.state.FromDate,
            "todate": this.state.ToDate,
            "isExcel": 0,
            "pageSize": this.state.PageSize,
            "pageIndex": this.state.PageIndex
        }
        const res: any = await this.PalletConsolidationServiceobj.getPalletConsolidatedDataService(GetLoadingScanObject);
        var getData = JSON.parse(res.data.result)
        if (!getData.Table.length) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('PalletManagement_StickyMsg.No_data_found'));
            this.setState({ ...this.state, TableData: [] });
            return false;
        }
        else {
            this.setState({ ...this.state, TableData: getData?.Table, TotalCount: getData?.Table1?.[0].TotalRecords });
        }
    }
    onChangePagination = async (page: any, PageSize: any) => {
        if (page === 0) {
            page = 1
        }
        let GetLoadingScanObject: any = {
            "tenantID": this.state.TenantID,
            "warehouseID": this.state.WarehouseID,
            "MMID":this.state.MaterialMasterID,
            "LocationID":this.state.FromLocationID,
            "CartonID":this.state.CartonID,
            "fromdate": this.state.FromDate,
            "todate": this.state.ToDate,
            "isExcel": 0,
            "pageSize": PageSize,
            "pageIndex": page
        }
        const res: any = await this.PalletConsolidationServiceobj.getPalletConsolidatedDataService(GetLoadingScanObject);
        var getData = JSON.parse(res.data.result).Table
        this.setState({ ...this.state, TableData: getData, PageSize: PageSize, PageIndex: page });
    };
    export = async () => {
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('IBSummaryReport_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        if (this.state.TenantID === undefined || this.state.TenantID === null || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('IBSummaryReport_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        let GetLoadingScanExcelObject: any = {
            "tenantID": this.state.TenantID,
            "warehouseID": this.state.WarehouseID,
            "MMID":this.state.MaterialMasterID,
            "LocationID":this.state.FromLocationID,
            "CartonID":this.state.CartonID,
            "fromdate": this.state.FromDate,
            "todate": this.state.ToDate,
            "isExcel": 1,
            "pageSize": this.state.PageSize,
            "pageIndex": this.state.PageIndex
        }
        const res: any = await this.PalletConsolidationServiceobj.getPalletConsolidatedDataService(GetLoadingScanExcelObject);
        var getData = JSON.parse(res.data.result).Table
        if (getData.length) {
            const workSheet = XLSX.utils.json_to_sheet(getData);
            const workBook = XLSX.utils.book_new()
            var len = Object.keys(getData[0]).length + 65;
            for (let i = 65; i < len; i++) {
                workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            }
            workSheet['!cols'] = [{ width: 15 }, { width: 30 }, { width: 10 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 18 }, { width: 18 }];
            XLSX.utils.book_append_sheet(workBook, workSheet, "columns");
            //Buffer
            //let buf=XLSX.write(workBook,{bookType:"xlsx",type:"buffer"})
            //Binary string
            XLSX.write(workBook, { bookType: "xlsx", type: "binary" });
            //Download
            XLSX.writeFile(workBook, "PalletConsolidationReport.xlsx");
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('IBSummaryReport_StickyMsg.No_data_to_export'));
            this.componentDidMount();
        }
    }
    componentDidMount() {
        document.title = "FalconWMS - Pallet Consolidation Report";
    }
    public render() {
        const { t } = this.props;
        const { TableData, TotalCount } = this.state;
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
                            <Row gutter={24}>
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
                                            options={this.state.MaterialDropdownData}
                                            onValueSelect={this.onSelectMaterial}
                                            defaultValue={this.state.MCode}
                                            AutocompleteOnChange={this.MaterialAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.MCode}
                                            label={this.props.t('InternalTransferRequest.SKU')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.LocationDropdownData}
                                            onValueSelect={this.onSelectLocations}
                                            defaultValue={this.state.FromLoction}
                                            AutocompleteOnChange={this.LocationsAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.FromLoction}
                                            label={this.props.t('InternalTransferRequest.From_Location')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.PalletDropdownData}
                                            onValueSelect={this.onSelectPalletData}
                                            defaultValue={this.state.CartonCode}
                                            AutocompleteOnChange={this.PalletDataAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.CartonCode}
                                            label='From Pallet'
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="date"
                                            name="FromDate"
                                            min={this.state.ToDate}
                                            defaultValue={this.state.FromDate} onChange={this.handleChange} />
                                        <label>{this.props.t('OutboundSummary.From_Date')}</label>

                                        <CalendarOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="date"
                                            name="ToDate"
                                            min={this.state.FromDate}
                                            defaultValue={this.state.ToDate} onChange={this.handleChange} />
                                        <label>{this.props.t('OutboundSummary.To_Date')}</label>

                                        <CalendarOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row button-alignment" span={6}>
                                    <Button onClick={() => this.GetDataBySearch()}>{this.props.t('ExpiryDateReport.Search')} <SearchOutlined /></Button>
                                    <Button onClick={() => this.export()} >{this.props.t('IBSummaryReport.Export')}<FileExcelOutlined /></Button>
                                </Col>
                            </Row>
                            {TableData.length ?
                                <>
                                    <Row>
                                        <Col className="Table_Scroll" span={24}>
                                            <Table
                                                rowKey="SNo"
                                                className="table-striped-rows"
                                                columns={this.columns}
                                                dataSource={TableData}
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
                                :
                                <></>
                            }
                        </Card>
                    </div>
                </Content>
            </div>
        )
    }
}
export default withTranslation()(PalletConsolidationReport)
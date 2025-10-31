import { Layout, Row, Col, Button, Table, Card, Pagination } from 'antd';
import { SearchOutlined, ClearOutlined, FileExcelOutlined } from '@ant-design/icons';
import React from 'react';
import { IGRNPendingType, IKeyValueData } from './GRNPendingUtils';
import StickyText from '../../../common/StickyText/StickyText';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { GRNPendingNewStore } from './GRNPendingStore.store';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import XLSX from "xlsx-color";
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { getGRNPendingListEntityObject } from './GRNPendingUtils';
import { observer } from 'mobx-react';
import { Excel, pageSizeOptions } from '../../../Auth/Api/Env';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import { withTranslation } from 'react-i18next';
const { Content } = Layout;

@observer
class GRNPending extends React.Component<any, IGRNPendingType> {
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
            PONumbersDropdownData: [],
            InvoiceNoDropdownData: [],
            SKUDropdownData: [],
            WHCode: '',
            UserId: 0,
            visible: false,
            StoreRefNo: 0,
            POID: 0,
            PONumber: '',
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            MTypeID: 1,
            MaterialMasterID: 0,
            MCode: "",
            SupplierInvoiceID: 0,
            InvoiceNumber: '',
            WarehouseID: 0,
            PageSize: 25,
            PageIndex: 1
        }
        this.columns = [
            { title: `${this.props.t('GRNPending.S_No')}`, dataIndex: 'RID', align: 'right', width: 10 },
            { title: `${this.props.t('GRNPending.Store_Ref_No')}`, dataIndex: 'StoreRefNo', },
            { title: `${this.props.t('GRNPending.Vehicle_No')}`, dataIndex: 'VehicleNo', },
            { title: `${this.props.t('GRNPending.Unloading_Date')}`, dataIndex: 'Unloadingdate', },
            { title: `${this.props.t('GRNPending.Inventory_Location')}`, dataIndex: 'Location' },
            { title: `${this.props.t('GRNPending.Quantity')}`, dataIndex: 'Quantity', align: 'right' },
            { title: `${this.props.t('GRNPending.Putaway_Status')}`, dataIndex: 'PutawayStatus', },
            { title: `${this.props.t('GRNPending.Received_Date')}`, dataIndex: 'ReceivedDate', render: (text: any) => <span className='Nowrap'>{text?.split(' ')[0]}</span> },
        ];
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            WHDropdownData: [],
            PONumbersDropdownData: [],
            InvoiceNoDropdownData: [],
        })
    }
    export = async () => {
        let getGRNPendingListEntityObject: any = {
            InboundID: this.props.inbid,
            PoHeaderID: this.state.POID,
            SupplierInvoiceID: this.state.SupplierInvoiceID === 0 ? "" : this.state.SupplierInvoiceID.toString(),
            IsExport: 1,
            NofRecordsPerPage: 25,
            Rownumber: 1,
            AccountID: this.UserInfo.AccountID,
            TenantID: 0,
            MaterialMasterID: this.state.MaterialMasterID,
            WareHouseId: this.state.WarehouseID,
            UserID: this.UserInfo.UserID
        }
        const res: any = await GRNPendingNewStore.GRNPendingListExport(getGRNPendingListEntityObject)
        if (res.length) {
            const workSheet = XLSX.utils.json_to_sheet(res);
            const workBook = XLSX.utils.book_new()
            var len = Object.keys(res[0]).length + 65;
            for (let i = 65; i < len; i++) {
                workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            }
            workSheet['!cols'] = [{ width: 10 }, { width: 13 }, { width: 16 }, { width: 15 }, { width: 10 }, { width: 10 }, { width: 13 }, { width: 16 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 22 }];
            XLSX.utils.book_append_sheet(workBook, workSheet, "columns")
            XLSX.write(workBook, { bookType: "xlsx", type: "binary" })
            XLSX.writeFile(workBook, "GRNPending.xlsx")
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('GRNPending_StickyMsg.No_data_to_export'))
            this.componentDidMount();
        }
    }
    Store_Ref_NoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ StoreRefNo: 0, WHCode: '', POID: 0, PONumber: "", InvoiceNumber: "", SupplierInvoiceID:0,sticky_show:false })
        }
        this.ClearDropdownData();
        let WarehouseEntityObject: any = {
            UserId: this.UserInfo.UserID,
            prefix: prefix,
        }
        const res: any = await this.DropdownServiceobj.GetStoreRefNumbers_RPRTService(WarehouseEntityObject);
        const getData = JSON.parse(res.data.result)
        const tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].InboundID, value: getData[i].StoreRefNo })
            }
        }
        this.setState({ WHDropdownData: tempData })
    }
    onSelecStore_Ref_NoComplete = (data: IKeyValueData[]) => {
        this.setState({ StoreRefNo: data[0].key, WHCode: data[0].value, POID: 0, PONumber: "", InvoiceNumber: "", SupplierInvoiceID: 0, sticky_show: false })
        this.ClearDropdownData();
    }
    PONumberAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ POID: 0, PONumber: '', InvoiceNumber: "", SupplierInvoiceID: 0 })
        }
        this.ClearDropdownData();
        if (this.state.StoreRefNo === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('GRNPending_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        let TenantEntityObject: any = {
            inboundID: this.state.StoreRefNo,
            prefix: prefix
        }
        const res: any = await this.DropdownServiceobj.getLoadPoNumberForGRN(TenantEntityObject);
        var getData = JSON.parse(res.data.result).Table
        var tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].POHeaderID, value: getData[i].PONumber })
            }
        }
        this.setState({ PONumbersDropdownData: tempData })
    }
    SKUAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({  MCode: '', MaterialMasterID: 0 })
        }
        this.ClearDropdownData();
        let TenantEntityObject: any = {
            'TenantID': this.UserInfo.TenantID,
            prefix: prefix
        }
        const res: any = await this.DropdownServiceobj.GetMCodeforGRN_RPRTService(TenantEntityObject);
        var getData = JSON.parse(res.data.result)
        var tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].MaterialMasterID, value: getData[i].MCode })
            }
        }
        this.setState({ SKUDropdownData: tempData })
    }
    onSelectPONumberAutoComplete = (data: IKeyValueData[]) => {
        this.setState({ POID: data[0].key, PONumber: data[0].value, InvoiceNumber: "", SupplierInvoiceID: 0, sticky_show: false })
        this.ClearDropdownData();
    }
    SelectInvoiceType = (event: any) => {
        this.setState({ MTypeID: Number(event), sticky_show: false, SupplierInvoiceID: 0, InvoiceNumber: '', MaterialMasterID: 0, MCode: '', })
    }
    InvoiceAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ InvoiceNumber: "", SupplierInvoiceID: 0 })
        }
        this.ClearDropdownData();
        if (this.state.POID === 0) {
            this.stickyText(true, 'warning', 'Warning', 'Please select po number');
            return false;
        }
        let InvoiceEntityObject: any = {
            poHeaderID: this.state.POID,
            prefix: prefix,
        }
        const res: any = await this.DropdownServiceobj.GetPOInvoiceNumbers_RPRTService(InvoiceEntityObject);
        var getData = JSON.parse(res.data.result)
        var tempData = []
        if (res.status === 200) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].SupplierInvoiceID, value: getData[i].InvoiceNumber })
                }
        }
        this.setState({ InvoiceNoDropdownData: tempData })
    }
    onSelectInvoice = (data: IKeyValueData[]) => {
        this.setState({ SupplierInvoiceID: data[0].key, InvoiceNumber: data[0].value })
        this.ClearDropdownData();
    }
    onSelectSKU = (data: IKeyValueData[]) => {
        this.setState({ MaterialMasterID: data[0].key, MCode: data[0].value })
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
    async GNRPendingReports() {
        if (this.state.StoreRefNo === undefined || this.state.StoreRefNo === null || this.state.StoreRefNo === 0) {
            this.stickyText(true, 'warning', 'Warning', 'Please select store ref. number');
            return false;
        }
        if (this.state.POID === undefined || this.state.POID === null || this.state.POID === 0) {
            this.stickyText(true, 'warning', 'Warning', 'Please select po number');
            return false;
        }
        if ((this.state.SupplierInvoiceID === undefined || this.state.SupplierInvoiceID === null || this.state.SupplierInvoiceID === 0) && this.state.MTypeID === 1) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('GRNPending_StickyMsg.Please_Select_Invoice_Number'));
            return false;
        }
        // if ((this.state.MaterialMasterID === undefined || this.state.MaterialMasterID === null || this.state.MaterialMasterID === 0) && this.state.MTypeID === 2) {
        //     this.stickyText(true, 'warning', 'Warning', this.props.t('GRNPending_StickyMsg.Please_Select_SKU'));
        //     return false;
        // }
        let getGRNPendingListEntityObject: any = {
            InboundID: this.props.inbid,
            PoHeaderID: this.state.POID,
            SupplierInvoiceID: this.state.SupplierInvoiceID === 0 ? "" : this.state.SupplierInvoiceID.toString(),
            IsExport: 0,
            NofRecordsPerPage: 25,
            Rownumber: 1,
            AccountID: this.UserInfo.AccountID,
            TenantID: 0,
            MaterialMasterID: this.state.MaterialMasterID,
            WareHouseId: this.state.WarehouseID,
            UserID: this.UserInfo.UserID
        }
        const GRNPending: any = await GRNPendingNewStore.getGRNPendingListStore(getGRNPendingListEntityObject)
        if (GRNPending.length === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('GRNPending_StickyMsg.No_data_found'));
        }
    }
    Clear = () => {
        this.setState({
            POID: 0,
            PONumber: '',
            StoreRefNo: 0,
            WHCode: '',
            MCode: '',
            InvoiceNumber: '',
            SupplierInvoiceID: 0,
            MaterialMasterID: 0
        })
        GRNPendingNewStore.ClearStore();
    }
    onChangePagination = async (page: any, PageSize: any) => {
        if (page === 0) {
            page = 1
        }
        GRNPendingNewStore.ClearStore();
        let EntityObject: any = {
            InboundID: this.props.inbid,
            PoHeaderID: this.state.POID,
            SupplierInvoiceID: this.state.SupplierInvoiceID === 0 ? "" : this.state.SupplierInvoiceID.toString(),
            IsExport: 0,
            NofRecordsPerPage: PageSize,
            Rownumber: page,
            AccountID: this.UserInfo.AccountID,
            TenantID: 0,
            MaterialMasterID: this.state.MaterialMasterID,
            WareHouseId: this.state.WarehouseID,
            UserID: this.UserInfo.UserID
        }
        this.setState({PageIndex:page,PageSize})
        const GRNPending: any = await GRNPendingNewStore.getGRNPendingListStore(EntityObject)
        if (GRNPending.length === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('GRNPending_StickyMsg.No_data_found'));
        }
    }
    async componentDidMount() {
        document.title = "FalconWMS - GRN Pending";
        GRNPendingNewStore.ClearStore();
        let EntityObject : any = {
            InboundID: this.props.inbid,
            PoHeaderID: this.state.POID,
            SupplierInvoiceID: this.state.SupplierInvoiceID === 0 ? "" : this.state.SupplierInvoiceID.toString(),
            IsExport: 0,
            NofRecordsPerPage: 25,
            Rownumber: 1,
            AccountID: this.UserInfo.AccountID,
            TenantID: 0,
            MaterialMasterID: this.state.MaterialMasterID,
            WareHouseId: this.state.WarehouseID,
            UserID: this.UserInfo.UserID
        }
        const GRNPending: any = await GRNPendingNewStore.getGRNPendingListStore(EntityObject)
        if (GRNPending.length === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('GRNPending_StickyMsg.No_data_found'));
        }
    };

    public render() {
        const { GRNPending } = GRNPendingNewStore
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
                                            onValueSelect={this.onSelecStore_Ref_NoComplete}
                                            AutocompleteOnChange={this.Store_Ref_NoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            defaultValue={this.state.WHCode}
                                            key={this.state.WHCode}
                                            label="Store.Ref.No" />
                                        <SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.PONumbersDropdownData}
                                            onValueSelect={this.onSelectPONumberAutoComplete}
                                            AutocompleteOnChange={this.PONumberAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            defaultValue={this.state.PONumber}
                                            key={this.state.PONumber}
                                            label="PO Number" />
                                        <SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.InvoiceNoDropdownData}
                                            onValueSelect={this.onSelectInvoice}
                                            AutocompleteOnChange={this.InvoiceAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            defaultValue={this.state.InvoiceNumber}
                                            key={this.state.InvoiceNumber}
                                            label="Invoice number" />
                                        <SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.SKUDropdownData}
                                            onValueSelect={this.onSelectSKU}
                                            AutocompleteOnChange={this.SKUAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            defaultValue={this.state.MCode}
                                            key={this.state.MCode}
                                            label="SKU" />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col className="gutter-row" span={16}>
                                </Col>
                                <Col className="gutter-row button-alignment" span={8}>
                                    <Button onClick={() => this.GNRPendingReports()}>{this.props.t('GRNPending.Search')}<SearchOutlined /></Button>
                                    <Button onClick={() => this.export()}>{this.props.t('GRNPending.Export')}<FileExcelOutlined /></Button>
                                    <Button onClick={() => this.Clear()}>{this.props.t('GRNPending.Clear')}<ClearOutlined /></Button>
                                </Col>
                            </Row>
                            {GRNPending.length <= 0 ? <></> :
                                <>
                                    <Row>
                                        <Col span={24}>
                                            <Table
                                                rowKey="UniqueID"
                                                className="table-striped-rows"
                                                columns={this.columns}
                                                dataSource={GRNPending}
                                                pagination={false}
                                            />
                                        </Col>
                                    </Row>
                                    {
                                        GRNPending[0]?.TotalRecords < 25 || GRNPending === undefined ? "" :
                                            <Pagination
                                                total={GRNPending[0]?.TotalRecords}
                                                defaultPageSize={this.state.PageSize}
                                                defaultCurrent={this.state.PageIndex}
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

export default withTranslation()(GRNPending);
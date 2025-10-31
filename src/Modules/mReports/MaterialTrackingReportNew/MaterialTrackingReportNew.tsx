import { Row, Col, Layout, Button, Table, Card } from 'antd'
import { SearchOutlined, FileExcelOutlined } from '@ant-design/icons';
import React from 'react';
import { IMaterialTrackingType, IKeyValueData } from './MaterialTrackingReportNewUtils';
import StickyText from '../../../common/StickyText/StickyText';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { MaterialTrackingReportNewStore } from './MaterialTrackingReportNewstore.store';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { observer } from 'mobx-react';
import XLSX from 'xlsx-color';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { Excel, pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
const { Content } = Layout;

@observer
class MaterialTrackingReportNew extends React.Component<any, IMaterialTrackingType> {
    InboundReceiptList_columns: any = [];
    OutboundDeliveryList_columns: any = [];
    data: any = [];
    DropdownServiceobj: CommonAutoCompleteServices;
    dropdownData: any = [];
    WarehouseEntityObject: any = [];
    TanantEntityObject: any = [];
    MaterialEntityObject: any = [];
    GRNNumberEntityObject:any=[];
    GetMaterialTrackingEntityObject: any = [];
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.DropdownServiceobj = new CommonAutoCompleteServices();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            WHDropdownData :[],
            TenantDropdownData :[],
            SKUDropdownData :[],
            GRNDropdownData:[],
            PoTypeDropdownData:[],
            SOTypeDropdownData:[],
            WHCode: '',
            UserId: 0,
            visible: false,
            WarehouseID: 0,
            TenantID: 0,
            TenantCode: '',
            MaterialMasterID: 0,
            MCode: '',
            grnnumber:'',
            BatchNo:'',
            SerialNo:'',
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
        }
        this.InboundReceiptList_columns = [
            { title: `${this.props.t('MaterialTrackingReport.PO_Number')}`, dataIndex: 'PO No.' },
            { title: `${this.props.t('MaterialTrackingReport.PO_Date')}`, dataIndex: 'PO Date' },
            { title: 'Invoice Number', dataIndex: 'Invoice Number' },
            { title: 'Invoice Date', dataIndex: 'Invoice Date' },
            { title: 'Tenant', dataIndex: 'Tenant' },
            { title: 'Supplier', dataIndex: 'Supplier' },
            { title: `${this.props.t('MaterialTrackingReport.Store_Ref_No')}`, dataIndex: 'Store Ref. No.', },
            { title: 'Project Ref. No.', dataIndex: 'Project Ref. No.' },
            { title: `${this.props.t('MaterialTrackingReport.SKU')}`, dataIndex: 'SKU', render: (text: any) => <div style={{ width: 'max-content' }}>{text}</div> },
            { title: `${this.props.t('MaterialTrackingReport.Received_Qty')}`, dataIndex: 'Received Qty.', align: 'right' }
        ];
        this.OutboundDeliveryList_columns = [
            { title: 'SO No.', dataIndex: 'SO No.' },
            { title: 'SO Date', dataIndex: 'SO Date' },
            { title: 'Customer PO No.', dataIndex: 'Customer PO No.' },
            { title: `${this.props.t('MaterialTrackingReport.Customer')}`, dataIndex: 'Customer' },
            { title: `${this.props.t('MaterialTrackingReport.OBD_No')}`, dataIndex: 'OBD No.' },
            { title: 'Project Ref. No.', dataIndex: 'Project Ref. No.' },
            { title: `${this.props.t('MaterialTrackingReport.SKU')}`, dataIndex: 'SKU' },
            { title: `${this.props.t('MaterialTrackingReport.Picked_Qty')}`, dataIndex: 'Picked Qty.', align: 'right' }
        ];
        }
    ClearDropdownData = () => {
        this.setState({
            sticky_show:false, 
            WHDropdownData :[],
            TenantDropdownData :[],
            SKUDropdownData :[],
            PoTypeDropdownData:[],
            SOTypeDropdownData:[],
        })
    }
    export = async () => {
        if (this.state.WHCode === undefined || this.state.WHCode === null || this.state.WHCode === '') {
            this.stickyText(true, 'warning', 'Warning', this.props.t('MaterialTrackingReport_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        if (this.state.TenantCode === undefined || this.state.TenantCode === null || this.state.TenantCode === '') {
            this.stickyText(true, 'warning', 'Warning', this.props.t('MaterialTrackingReport_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        if (this.state.MCode === undefined || this.state.MCode === null || this.state.MCode === '') {
            this.stickyText(true, 'warning', 'Warning', this.props.t('MaterialTrackingReport_StickyMsg.Please_Select_SKU'));
            return false;
        }
        this.GetMaterialTrackingEntityObject = {
            "WareHouseId": this.state.WarehouseID,
            "MaterialMasterID": this.state.MaterialMasterID,
            "GRNNumber":this.state.grnnumber,
            "BatchNo":this.state.BatchNo.trim(),
            "SerialNo":this.state.SerialNo.trim(),
            "IsExport": 0,
            "TenantID": this.state.TenantID,
        }
        const res: any = await MaterialTrackingReportNewStore.MaterialTrackingExport(this.GetMaterialTrackingEntityObject);
        const workBook = XLSX.utils.book_new();
        var workSheet:any = [];
        var workSheet1 :any= [];
        
        if(res.Table.length || res.Table1.length){
        workSheet = XLSX.utils.json_to_sheet(res.Table);
            workSheet1 = XLSX.utils.json_to_sheet(res.Table1);
            var len = Object.keys(res.Table[0]).length + 65;
            var len1 = Object.keys(res.Table1[0]).length + 65;
            for (let i = 65; i < len; i++) {
                workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            }
            for (let i = 65; i < len1; i++) {
                workSheet1[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            }
        workSheet['!cols'] = [{ width: 15 }, { width: 15 }, { width: 16 }, { width: 12 }, { width: 20 }, { width: 20 }, { width: 16 }, { width: 16 }, { width: 16 }];
        workSheet1['!cols'] = [{ width: 15 }, { width: 15 }, { width: 20 }, { width: 12 }, { width: 20 }, { width: 20 }, { width: 16 }, { width: 16 }, { width: 16 }];
        XLSX.utils.book_append_sheet(workBook, workSheet, "Inbound")
        XLSX.utils.book_append_sheet(workBook, workSheet1, "Outbound")
        XLSX.write(workBook, { bookType: "xlsx", type: "binary" })
        XLSX.writeFile(workBook, "MaterialTrackingReport.xlsx")
    }else{
        this.stickyText(true, 'warning', 'Warning', "No data found To Export");
    }
    }
    WarehouseAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({
                WarehouseID: 0, WHCode: '', TenantID: 0, TenantCode: '', MaterialMasterID: 0, MCode: ''
            })
        }
        this.ClearDropdownData();
        this.WarehouseEntityObject = {
            "UserId": this.UserInfo.UserID,
            "prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetWHDropdown_UserDropdownService(this.WarehouseEntityObject);
        const getData = JSON.parse(res.data.result)
        const tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].WarehouseID, value: getData[i].WHCode })
            }
        }
        this.setState({ WHDropdownData : tempData })
    }
    onSelectWarehouse = (data: IKeyValueData[]) => {
        this.setState({ WarehouseID: data[0].key, WHCode: data[0].value })
        this.ClearDropdownData();
    }
    TenantAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({
                TenantID: 0, TenantCode: '', MaterialMasterID: 0, MCode: '', sticky_show: false
            })
        }
        this.ClearDropdownData();
        if (this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('MaterialTrackingReport_StickyMsg.Please_Select_Warehouse'));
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
        this.setState({ TenantDropdownData : tempData })
    }
    onSelectTenant = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantCode: data[0].value })
        this.ClearDropdownData();
    }
    MaterialAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({
                MaterialMasterID: 0, MCode: ''
            })
        }
        this.ClearDropdownData();
        if (this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('MaterialTrackingReport_StickyMsg.Please_Select_Warehouse'));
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
        this.setState({ SKUDropdownData : tempData })
    }
    onSelectMaterial = (data: IKeyValueData[]) => {
        this.setState({ MaterialMasterID: data[0].key, MCode: data[0].value })
        this.ClearDropdownData();
    }

    GRNNumberAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ grnnumber: ''})
        }
        this.ClearDropdownData();
        if (this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('MaterialTrackingReport_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        this.GRNNumberEntityObject = {
            "MaterialMasterId": this.state.MaterialMasterID,
        }
        const res: any = await this.DropdownServiceobj.GetCC_MaterialsDropDownService(this.GRNNumberEntityObject);
        var getData = JSON.parse(res.data.result)
        var tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: i+1, value: getData[i].grnnumber })
            }
        }
        this.setState({ GRNDropdownData : tempData })
    }
    onSelectGRNNumber = (data: IKeyValueData[]) => {
        this.setState({  grnnumber: data[0].value })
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
    async MaterialTrackingReports() {
        if (this.state.WHCode === undefined || this.state.WHCode === null || this.state.WHCode === '') {
            this.stickyText(true, 'warning', 'Warning', this.props.t('MaterialTrackingReport_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        if (this.state.TenantCode === undefined || this.state.TenantCode === null || this.state.TenantCode === '') {
            this.stickyText(true, 'warning', 'Warning', this.props.t('MaterialTrackingReport_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        if (this.state.MCode === undefined || this.state.MCode === null || this.state.MCode === '') {
            this.stickyText(true, 'warning', 'Warning', this.props.t('MaterialTrackingReport_StickyMsg.Please_Select_SKU'));
            return false;
        }
        this.GetMaterialTrackingEntityObject = {
            "wareHouseId": this.state.WarehouseID,
            "materialMasterID": this.state.MaterialMasterID,
            "IsExport": 0,
            "tenantID": this.state.TenantID,
        }
        const MaterialTrackingReport: any = await MaterialTrackingReportNewStore.GetMaterialTrackingStore(this.GetMaterialTrackingEntityObject)
        if (MaterialTrackingReport === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('MaterialTrackingReport_StickyMsg.No_Data_Found'));
        }
    }
    componentDidMount() {
        document.title = "FalconWMS - SKU Tracking Report";
        MaterialTrackingReportNewStore.ClearStore();
    }

    public handleChange = (e: any) => {
        var input = e.target.value.replace(/  +/g, ' ');
        if (input === ' ') {
            input = '';
        }
        this.setState({ ...this.state, [e.target.name]: input, sticky_show: false })
      }
    render() {
        const { InboundReceiptList, OutboundDeliveryList } = MaterialTrackingReportNewStore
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
                                        options={this.state.WHDropdownData }
                                        onValueSelect={this.onSelectWarehouse}
                                        AutocompleteOnChange={this.WarehouseAutoComplete}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        defaultValue={this.state.WHCode}
                                        key={this.state.WHCode}
                                        label={this.props.t('MaterialTrackingReport.Warehouse')} />
                                    <span className="required-label"></span>
                                    <SearchOutlined className="Icon_Align" />
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <Autocomplete
                                        options={this.state.TenantDropdownData }
                                        onValueSelect={this.onSelectTenant}
                                        AutocompleteOnChange={this.TenantAutoComplete}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        defaultValue={this.state.TenantCode}
                                        key={this.state.TenantCode}
                                        label={this.props.t('MaterialTrackingReport.Tenant')} />
                                    <span className="required-label"></span>
                                    <SearchOutlined className="Icon_Align" />
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <Autocomplete
                                        options={this.state.SKUDropdownData }
                                        onValueSelect={this.onSelectMaterial}
                                        AutocompleteOnChange={this.MaterialAutoComplete}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        defaultValue={this.state.MCode}
                                        key={this.state.MCode}
                                        label={this.props.t('MaterialTrackingReport.SKU')} />
                                    <span className="required-label"></span>
                                    <SearchOutlined className="Icon_Align" />
                                </div>
                            </Col>
                            <Col className="gutter-row button-alignment" span={6}>
                                <Button onClick={() => this.MaterialTrackingReports()}>{this.props.t('MaterialTrackingReport.Search')}<SearchOutlined /></Button>
                                <Button onClick={() => this.export()}>{this.props.t('MaterialTrackingReport.Export')}<FileExcelOutlined /></Button>
                            </Col>
                          
                                 
                         
                        </Row>

                        {InboundReceiptList.length <= 0 ? <></> :
                            <>
                                <br />
                                <h3>Inbound Receipt</h3>
                                <Row>
                                    <Col span={24} className='Table_Scroll'>
                                        <Table
                                            rowKey="UniqueID"
                                            className="table-striped-rows"
                                            columns={this.InboundReceiptList_columns}
                                            dataSource={InboundReceiptList}
                                            pagination={{
                                                pageSizeOptions: pageSizeOptions,
                                                showSizeChanger: true,
                                                defaultPageSize: 25,
                                                hideOnSinglePage: InboundReceiptList !== undefined ? InboundReceiptList.length <= 25 ? true : false : true
                                            }}
                                        />
                                    </Col>
                                </Row>
                            </>
                        }
                        {OutboundDeliveryList.length <= 0 ? <></> :
                            <>
                                <br />
                                <h3>{this.props.t('MaterialTrackingReport.Outbound_Delivery')}</h3>
                                <Row>
                                    <Col span={24} className='Table_Scroll'>
                                        <Table
                                            rowKey="UniqueID"
                                            className="table-striped-rows"
                                            columns={this.OutboundDeliveryList_columns}
                                            dataSource={OutboundDeliveryList}
                                            pagination={{
                                                pageSizeOptions: pageSizeOptions,
                                                showSizeChanger: true,
                                                defaultPageSize: 25,
                                                hideOnSinglePage: OutboundDeliveryList !== undefined ? OutboundDeliveryList.length <= 25 ? true : false : true
                                            }}
                                        />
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

export default withTranslation()(MaterialTrackingReportNew);
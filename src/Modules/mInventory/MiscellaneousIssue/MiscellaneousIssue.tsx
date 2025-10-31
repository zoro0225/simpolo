import React from 'react';
import { Layout, Row, Col, Button, Table, Card, Select } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { IDetailsProps, IKeyValueData } from './MiscellaneousIssueUtils';
import StickyText from '../../../common/StickyText/StickyText';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { MiscellaneousIssueStoreCreation } from './MiscellaneousIssueStore.store';
import { observer } from 'mobx-react';
import { MiscellaneousIssueService } from './MiscellaneousIssueService.service';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { LocationDropdownEntityObject } from './../../mReports/CurrentStockReport/CurrentStockReportUtils'
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
const { Content } = Layout;
const { Option } = Select;

@observer
class MiscellaneousIssue extends React.Component<any, IDetailsProps> {
    columns: any = [];
    MiscellaneousIssueServiceobj: MiscellaneousIssueService;
    CommonAutocompleteServiceobj: CommonAutoCompleteServices;
    WarehouseDropdownEntityObject: any = [];
    TenantDropdownEntityObject: any = [];
    MaterialDropdownEntityObject: any = [];
    StorageLocationDropdownEntityObject: any = [];
    LoadMaterialDetailsEntityObject: any = [];
    MiscellaneousIssueDataEntityObject: any = [];
    PickItemEntityObject: any = [];
    UserInfo: UserInfoEntity;

    constructor(props: any) {
        super(props);
        this.MiscellaneousIssueServiceobj = new MiscellaneousIssueService();
        this.CommonAutocompleteServiceobj = new CommonAutoCompleteServices();
        this.handleChange = this.handleChange.bind(this);
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            WHDropdownData: [],
            TenantDropdownData: [],
            MaterialDropdownData: [],
            LocationDropdownData: [],
            SLocDropdownData: [],
            selectedRowKeys: [],
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            WarehouseID: 0,
            WHCode: '',
            TenantID: 0,
            TenantCode: '',
            MaterialMasterID: 0,
            MCode: '',
            UoM: '',
            MDescription: '',
            GoodsMovementDetailsID: 0,
            LocationID: 0,
            Location: '',
            AVAILABLE: 0,
            Id: 0,
            Code: '',
            BatchNo: '',
            MfgDate: '',
            ExpDate: '',
            SerialNo: '',
            ProjectRefNo: '',
            CartonCode: '',
            MRP: '',
            Remarks: '',
            SOQuantity: 0,
            CartonCoderecord: "",
            POQuantity: 0,
            StorageLocation: "",
            StorageLocationID: 0
        }

        this.columns = [
            { title: `${this.props.t('MiscellaneousIssue.Location')}`, dataIndex: 'Location' },
            { title: `${this.props.t('MiscellaneousIssue.Pallet_Code')}`, dataIndex: 'CartonCode' },
            { title: `${this.props.t('MiscellaneousIssue.Quantity')}`, dataIndex: 'AVAILABLE', align: 'right'},
            { title: `${this.props.t('MiscellaneousIssue.Storage_Location')}`, dataIndex: 'Code' },
            { title: `${this.props.t('MiscellaneousIssue.Batch_No')}`, dataIndex: 'BatchNo', align: 'right' },
            { title: `${this.props.t('StockAdjustment.Grade')}`, dataIndex: 'Grade' },
            { title: `${this.props.t('MiscellaneousIssue.Mfg_Date')}`, dataIndex: 'MfgDate' },
            { title: `${this.props.t('MiscellaneousIssue.Exp_Date')}`, dataIndex: 'ExpDate' },
            { title: `${this.props.t('MiscellaneousIssue.Serial_No')}`, dataIndex: 'SerialNo', align: 'right' },
            { title: `${this.props.t('MiscellaneousIssue.Project_Ref_No')}`, dataIndex: 'ProjectRefNo', align: 'right' },
            { title: `${this.props.t('MiscellaneousIssue.MRP')}`, dataIndex: 'MRP', align: 'right' }
        ];
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            WHDropdownData: [],
            TenantDropdownData: [],
            MaterialDropdownData: [],
            LocationDropdownData: [],
            SLocDropdownData: [],
        })
    }
    onSelectChange = (selectedRowKeys: React.Key[], record: any) => {
        this.setState({
            StorageLocation: record[0].Code,
            CartonCode: record[0].Location,
            StorageLocationID: record[0].StorageLocationID,
            GoodsMovementDetailsID: record[0].GoodsMovementDetailsID
        })
        this.setState({ selectedRowKeys, sticky_show: false })
    };
    WarehouseAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ WarehouseID: 0, WHCode: "", TenantID: 0, TenantCode: "", MaterialMasterID: 0, MCode: "" });
        }
        this.ClearDropdownData();
        this.WarehouseDropdownEntityObject = {
            "prefix": prefix,
            "UserId": this.UserInfo.UserID
        }
        const res: any = await this.CommonAutocompleteServiceobj.GetWHDropdown_UserDropdownService(this.WarehouseDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].WarehouseID, value: getData[i].WHCode })
            }
        }
        this.setState({ WHDropdownData: tempData, sticky_show: false });
    }
    onSelectWarehouse = (data: IKeyValueData[]) => {
        this.setState({ WarehouseID: data[0].key, WHCode: data[0].value })
        this.ClearDropdownData();
    }
    TenantAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ TenantID: 0, TenantCode: "", MaterialMasterID: 0, MCode: "" });
        }
        this.ClearDropdownData();
        if (this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousIssue_StickyMsg.Please_select_Warehouse')}`);
        }
        this.TenantDropdownEntityObject = {
            "prefix": prefix,
            "whid": this.state.WarehouseID
        }
        const res: any = await this.CommonAutocompleteServiceobj.GetTenantsDropdown_WarehouseService(this.TenantDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].TenantID, value: getData[i].TenantCode })
            }
        }
        this.setState({ TenantDropdownData: tempData, sticky_show: false });
    }
    onSelectTenant = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantCode: data[0].value })
        this.ClearDropdownData();
    }
    MaterialAutoComplete = async (prefix: string) => {
         
        if (prefix === "") {
            this.setState({ MaterialMasterID: 0, MCode: "" });
        }
        this.ClearDropdownData();
        if (this.state.TenantID === null || this.state.TenantID === undefined || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning',  `${this.props.t('MiscellaneousIssue_StickyMsg.Please_Select_Tenant')}`);
            return false;
        }

        this.MaterialDropdownEntityObject = {
            "prefix": prefix,
            "TenantID": this.state.TenantID,
            "AccountID": this.UserInfo.AccountID
        }
        const res: any = await this.CommonAutocompleteServiceobj.getMaterialForMiscReceiptDropdownService(this.MaterialDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].MaterialMasterID, value: getData[i].MCode })
            }
        }
        this.setState({ MaterialDropdownData: tempData, sticky_show: false });
    }
    onSelectMaterial = (data: IKeyValueData[]) => {
        this.setState({ MaterialMasterID: data[0].key, MCode: data[0].value })
        this.ClearDropdownData();
    }
    LocationAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ LocationID: 0, Location: "" });
        }
        this.ClearDropdownData();
        let LocationDropdownEntityObject: LocationDropdownEntityObject = {
            prefix: prefix,
            AccountID: this.UserInfo.AccountID,
            WarehouseID: this.state.WarehouseID
        }
        const res: any = await this.CommonAutocompleteServiceobj.getLocationDropdownService(LocationDropdownEntityObject);
        var getData = JSON.parse(res.data.entityObject.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].LocationID, value: getData[i].Location === null ? "" : getData[i].Location })
            }
        }
        this.setState({ LocationDropdownData: tempData, sticky_show: false });
    }
    onSelectLocation = (data: IKeyValueData[]) => {
        this.setState({ LocationID: data[0].key, Location: data[0].value })
        this.ClearDropdownData();
    }
    getDataFromSticky(show: boolean) {
        this.setState({ sticky_show: show })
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
    GetSearchList = async () => {
        if (this.state.WarehouseID === null || this.state.WarehouseID === undefined || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousIssue_StickyMsg.Please_select_Warehouse')}`);
            return false;
        }
        if (this.state.TenantID === null || this.state.TenantID === undefined || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousIssue_StickyMsg.Please_Select_Tenant')}`);
            return false;
        }
        if (this.state.MaterialMasterID === null || this.state.MaterialMasterID === undefined || this.state.MaterialMasterID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousReceipt_StickyMsg.Please_Select_SKU')}`);
            return false;
        }
        this.setState({SOQuantity: 0,POQuantity:0,Remarks: '',StorageLocation:'',Id:0,CartonCode:'',StorageLocationID:0,GoodsMovementDetailsID:0,sticky_show: false})
        this.LoadMaterialDetailsEntityObject = {
            "TenantID": this.state.TenantID,
            "MaterialMasterID": this.state.MaterialMasterID,
            "warehouseID":this.state.WarehouseID
        }
        var getData: any = await MiscellaneousIssueStoreCreation.getLoadMaterialDetails(this.LoadMaterialDetailsEntityObject);
        if (getData.Table.length === 0 || getData.Table1.length === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousIssue_StickyMsg.No_data_found')}`);
        }
        else {
            this.setState({ ...this.state, ...getData.Table[0], selectedRowKeys: [] })
        }
    }
    SelectedRowForTransfer(record: any) {
        this.setState({
            StorageLocation: record.Code,
            CartonCode: record.Location,
            StorageLocationID: record.StorageLocationID,
            GoodsMovementDetailsID: record.GoodsMovementDetailsID
        })
    }
    async PickItem() {
        if (!this.state.selectedRowKeys.length) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousIssue_StickyMsg.Please_select_atleast_one_record')}`);
            return false;
        }
        var POQuantity = Number(this.state.POQuantity);
        if (POQuantity === null || POQuantity === undefined ||POQuantity === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousIssue_StickyMsg.Please_enter_Quantity')}`);
            return false;
        }
        if (this.state.CartonCode === null || this.state.CartonCode === undefined || this.state.CartonCode === '') {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousIssue_StickyMsg.Please_Select_Pick_Location')}`);
            return false;
        }
        if (this.state.StorageLocationID === null || this.state.StorageLocationID === undefined || this.state.StorageLocationID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousIssue_StickyMsg.Please_Select_Storage_Location')}`);
            return false;
        }
        if (this.state.Remarks === null || this.state.Remarks === undefined || this.state.Remarks === '') {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousIssue_StickyMsg.Please_Enter_Remarks')}`);
            return false;
        }
        this.PickItemEntityObject = {
            "MaterialMasterID": this.state.MaterialMasterID,
            "SOQunatity": this.state.POQuantity,
            "LOCATION": this.state.CartonCode,
            "ActiveStockDetailsID": this.state.GoodsMovementDetailsID,
            "Remarks": this.state.Remarks.trim(),
            "slocid": this.state.StorageLocationID,
            "AccountID": this.UserInfo.AccountID,
            "WarehouseID": this.state.WarehouseID,
            "TenantID": this.state.TenantID,
            "UpdatedBy": this.UserInfo.UserID,
            "userID": this.UserInfo.UserID,           
            "batchNo":  this.state.BatchNo,
            "projectRefNo": this.state.ProjectRefNo,
            "remarks": this.state.Remarks,
            "pickQuantity": 0,
            "part": "",
            "um": "",
            "qadLocation": "",
            "mmid": 0,
            "gmdid": 0,
        }
        const res: any = await this.MiscellaneousIssueServiceobj.getPickItemService(this.PickItemEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result)
            var N = getData
            if (N === 1) {
                this.stickyText(true, 'success', 'Success', `${this.props.t('MiscellaneousIssue_StickyMsg.Successfully')}`);
                setTimeout(() => {
                    this.GetSearchList();
                    this.setState({SOQuantity: 0, Remarks: '',sticky_show: false,selectedRowKeys:[]})
                }, 3000)
                return false;
            }
            else if (N === -1) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousIssue_StickyMsg.Quantity_not_available')}`);
                return false;
            }
            else if (N === -2) {
                this.stickyText(true, 'warning', 'Warning', "QAD Error");
                return false;
            }
            this.setState({SOQuantity: 0, Remarks: '',sticky_show: false})
            this.GetSearchList();
        }
        this.GetSearchList();
    }
    async componentDidMount() {
        document.title = "FalconWMS - Miscellaneous Issue";
        MiscellaneousIssueStoreCreation.ClearStore();
    }
    public handleChange = (e: any) => {
        var input = e.target.value.replace(/  +/g, ' ');
        if (input === ' ') {
            input = '';
        }
        if (e.target.name === 'POQuantity') {
            const re = /^\d{0,4}(\d\.\d?|\.\d)?\d?$/;
            if (e.target.value === "" || re.test(e.target.value)) {
                this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
            }
        }
        else {
            this.setState({ ...this.state, [e.target.name]: input, sticky_show: false })
        }
    }

    public render() {
        const { MiscellaneousData } = MiscellaneousIssueStoreCreation;
        const { selectedRowKeys } = this.state;
        const { t } = this.props;
        const rowSelection = { selectedRowKeys, onChange: this.onSelectChange };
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
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.WHDropdownData}
                                            onValueSelect={this.onSelectWarehouse}
                                            defaultValue={this.state.WHCode}
                                            AutocompleteOnChange={this.WarehouseAutoComplete}
                                            aPICallRequired={true}
                                            key={this.state.WHCode}
                                            PrefixMinLenght={0}
                                            label={t('MiscellaneousIssue.Warehouse')}
                                        />
                                        <span className="required-label"></span>
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.TenantDropdownData}
                                            onValueSelect={this.onSelectTenant}
                                            defaultValue={this.state.TenantCode}
                                            AutocompleteOnChange={this.TenantAutoComplete}
                                            aPICallRequired={true}
                                            key={this.state.TenantCode}
                                            PrefixMinLenght={0}
                                            label={t('MiscellaneousIssue.Tenant')}
                                        />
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
                                            key={this.state.MCode}
                                            PrefixMinLenght={0}
                                            label={t('MiscellaneousIssue.SKU')}
                                        />
                                        <span className="required-label"></span>
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row button-alignment" span={6}>
                                    <Button onClick={() => this.GetSearchList()}>{t('MiscellaneousIssue.Search')}<SearchOutlined /></Button>
                                </Col>
                            </Row><br />
                            {
                                MiscellaneousData.length !== 0 ?
                                    <>
                                        <Row gutter={16}>
                                            <Col className="gutter-row" span={12}>
                                                <p><span className="Misc_Text">{t('MiscellaneousIssue.Description')}</span> {this.state.MDescription}</p>
                                            </Col>
                                            <Col className="gutter-row" span={12}>
                                                <p><span className="Misc_Text">{t('MiscellaneousIssue.BUoM_Qty')}</span> {this.state.UoM}</p>
                                            </Col>
                                        </Row>
                                        <Row gutter={16}>
                                            <Col span={24} className='Table_Scroll'>
                                                <Table
                                                    rowKey="GoodsMovementDetailsID"
                                                    columns={this.columns}
                                                    className="table-striped-rows MisIssue"
                                                    rowSelection={{ type: 'radio', ...rowSelection }}
                                                    dataSource={MiscellaneousData}
                                                    pagination={{
                                                        pageSizeOptions: pageSizeOptions,
                                                        showSizeChanger: true,
                                                        defaultPageSize: 25,
                                                        hideOnSinglePage: MiscellaneousData !== undefined ? MiscellaneousData.length <= 25 ? true : false : true
                                                    }}
                                                />
                                            </Col>
                                        </Row>
                                        <Row gutter={16}>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <input type="text" required autoComplete='off'
                                                        name="POQuantity"
                                                        value={this.state.POQuantity !== 0 ? this.state.POQuantity : ''}
                                                        onChange={this.handleChange}
                                                    />
                                                    <label>{t('MiscellaneousIssue.Pick_Quantity')}</label>
                                                    <span className="required-label"></span>
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <input type="text" required autoComplete='off'
                                                        name="CartonCode"
                                                        value={this.state.CartonCode}
                                                        onChange={this.handleChange}
                                                        maxLength={10}
                                                        disabled
                                                    />
                                                    <label>{t('MiscellaneousIssue.Pick_Location')}</label>
                                                    <span className="required-label"></span>
                                                    <SearchOutlined className="Icon_Align" />
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <input type="text" required autoComplete='off'
                                                        name="CartonCoderecord"
                                                        value={this.state.StorageLocation}
                                                        disabled
                                                        onChange={this.handleChange}
                                                    />
                                                    <label>{t('MiscellaneousIssue.Storage_Location')}</label>
                                                    <span className="required-label"></span>
                                                    <SearchOutlined className="Icon_Align" />
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <input type="text" required autoComplete='off'
                                                        name="Remarks"
                                                        value={this.state.Remarks}
                                                        maxLength={200}
                                                        onChange={this.handleChange}
                                                    />
                                                    <label>{t('MiscellaneousIssue.Remarks')}</label>
                                                    <span className="required-label"></span>
                                                </div>
                                            </Col>
                                            <Col className="gutter-row button-alignment" span={24}>
                                                <Button onClick={() => this.PickItem()}>{t('MiscellaneousIssue.Pick_Item')}</Button>
                                            </Col>
                                        </Row>
                                    </>
                                    : <></>
                            }
                        </Card>
                    </div>
                </Content>
            </div>
        )
    }
}
export default withTranslation()(MiscellaneousIssue)
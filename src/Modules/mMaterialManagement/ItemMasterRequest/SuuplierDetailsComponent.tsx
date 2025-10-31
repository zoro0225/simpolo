import 'antd/dist/antd.css';
import { Layout, Row, Col, Button, Table, Modal, Tooltip } from 'antd';
import { PlusOutlined, SearchOutlined, EditOutlined, DeleteOutlined, ClearOutlined, CloseOutlined, SaveOutlined } from '@ant-design/icons';
import { observer } from 'mobx-react';
import React, { MouseEventHandler } from 'react';
import { ItemMasterRequestService } from './ItemMasterRequestService.service';
import { DropdownService } from '../../../common/Services/MasterDataAutoComplete/DropdownService.service';
import { MaterialMasterService } from '../MaterialMasterList/MaterialMasterService.service';
import { ItemMasterRequestStoreCreation } from './ItemMasterRequestStore.store';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import StickyText from '../../../common/StickyText/StickyText';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import DeleteConfirmationComponent from '../../../common/DeleteConfirmationComponent/DeleteConfirmationComponent';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
const { Content } = Layout;


interface IKeyValueData {
    key: number,
    value: string
}
interface SupplierDetails {
    SupplierDropdownData: IKeyValueData[],
    CurrencyDropdownData: IKeyValueData[],
    selectedKey: number,
    loading: boolean;
    visible: boolean;
    sticky_show: boolean,
    sticky_message: string,
    sticky_type: string,
    sticky_title: string,
    TenantID: number,
    CreatedBy: number,
    CreatedOn: string,
    Currency: string,
    CurrencyID: number,
    ExpectedUnitCost: number,
    InitialOrderQuantity: number,
    MaterialMasterID: number,
    MaterialMaster_SupplierID: number,
    PlannedDeliveryTime: number,
    SupplierID: number,
    SupplierName: string,
    SupplierPartNumber: string,
    UpdatedBy: number,
    UpdatedOn: string,
    DeleteConfirmationShow: boolean,
    DeleteMessage: string,
    DeleteMessageTitle: string,

}
interface DeleteSupplierDetailsEntityObject {
    MaterialMaster_SupplierID: number,
    MaterialMasterID: number,
    SupplierID: number,
}
@observer
class SupplierDetailsComponent extends React.Component<any, SupplierDetails> {
    handleOk: () => void;
    handleCancel: MouseEventHandler<HTMLElement> | undefined;
    DropdownServiceobj: DropdownService;
    MaterialMasterListObj: MaterialMasterService;
    ItemMasterRequestServiceObj: ItemMasterRequestService;
    SupplierDetailsColumns: any = [];
    CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.DropdownServiceobj = new DropdownService();
        this.MaterialMasterListObj = new MaterialMasterService();
        this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
        this.ItemMasterRequestServiceObj = new ItemMasterRequestService();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            SupplierDropdownData: [],
            CurrencyDropdownData: [],
            selectedKey: 0,
            loading: false,
            visible: false,
            sticky_show: false,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',
            TenantID: 0,
            CreatedBy: this.UserInfo.UserID,
            CreatedOn: '',
            Currency: '',
            CurrencyID: 0,
            ExpectedUnitCost: 0,
            InitialOrderQuantity: 0,
            MaterialMasterID: this.props.MMID,
            MaterialMaster_SupplierID: 0,
            PlannedDeliveryTime: 0,
            SupplierID: 0,
            SupplierName: '',
            SupplierPartNumber: '',
            UpdatedBy: this.UserInfo.UserID,
            UpdatedOn: '',
            DeleteConfirmationShow: false,
            DeleteMessage: "",
            DeleteMessageTitle: '',
        }
        this.SupplierDetailsColumns = [
            { title: `${this.props.t('EditItemMasterRequest.Supplier')}`, dataIndex: 'SupplierName' },
            { title: `${this.props.t('EditItemMasterRequest.EAN')}`, dataIndex: 'SupplierPartNumber' },
            { title: `${this.props.t('EditItemMasterRequest.Currency')}`, dataIndex: 'Currency' },
            {
                title: `${this.props.t('EditItemMasterRequest.Expected_Unit_Cost')}`, dataIndex: 'ExpectedUnitCost', align: 'right',
                render: (text: any, record: any, index: any) =>
                    <span >
                        {text === null || text === 0 ? '' : text}
                    </span>
            },
            {
                title: `${this.props.t('EditItemMasterRequest.Lead_Time')}`, dataIndex: 'PlannedDeliveryTime', align: 'right',
                render: (text: any, record: any, index: any) =>
                    <span >
                        {text === null || text === 0 ? '' : text}
                    </span>
            },
            { title: `${this.props.t('EditItemMasterRequest.Lead_Time')}`, dataIndex: 'MaterialMaster_SupplierID', className: "display_none", align: 'right' },
            {
                title: `${this.props.t('EditItemMasterRequest.Min_Order_Qty')}`, dataIndex: 'InitialOrderQuantity', align: 'right',
                render: (text: any, record: any, index: any) =>
                    <span >
                        {text === null || text === 0 ? '' : text}
                    </span>
            },
           
            {
                title: `${this.props.t('EditItemMasterRequest.Delete')}`,
                dataIndex: '',
                textAlign: 'center',
                render: (text: any, record: any, index: any) =>
                    <span onClick={(event) => this.DeleteSupplierDetailsShow(record)} >
                        <Tooltip placement="left" title={this.props.t('EditItemMasterRequest.Delete')}>
                            <DeleteOutlined />
                        </Tooltip>
                    </span>
            },
            {
                title: "Action",
                dataIndex: '',
                key: 'x',
                render: (text: any, record: any, index: any) =>
                    <span onClick={(event) => this.showModal(record)}  ><Tooltip placement="left" title={this.props.t('EditItemMasterRequest.Edit')}>
                        <EditOutlined />
                    </Tooltip>
                    </span>
            },
        ];
        this.handleOk = () => {
            setTimeout(() => {
                this.setState({ loading: false, visible: false, sticky_show: false });
            }, 3000);
        };
        this.handleCancel = () => {
            // 
            this.setState({
                Currency: "",
                CurrencyID: 0,
                ExpectedUnitCost: 0,
                InitialOrderQuantity: 0,
                MaterialMaster_SupplierID: 0,
                PlannedDeliveryTime: 0,
                SupplierID: 0,
                SupplierName: "",
                SupplierPartNumber: "",
                UpdatedBy: 0,
                UpdatedOn: "",
                visible: false,
                sticky_show: false
            });
        };
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            SupplierDropdownData: [],
            CurrencyDropdownData: [],
        })
    }
    showModal = (record: any) => {
        // 
        if (record.MaterialMaster_SupplierID) {
            this.setState({
                ...record,
                visible: true,
                sticky_show: false
            })
        } else {
            this.setState({
                Currency: "",
                CurrencyID: 0,
                ExpectedUnitCost: 0,
                InitialOrderQuantity: 0,
                MaterialMaster_SupplierID: 0,
                PlannedDeliveryTime: 0,
                SupplierID: 0,
                SupplierName: "",
                SupplierPartNumber: "",
                UpdatedBy: 0,
                UpdatedOn: "",
                visible: true,
                sticky_show: false
            })
        }
    };
    clearpop = () => {
        this.setState({
            Currency: "",
            CurrencyID: 0,
            ExpectedUnitCost: 0,
            InitialOrderQuantity: 0,
            MaterialMaster_SupplierID: 0,
            PlannedDeliveryTime: 0,
            SupplierID: 0,
            SupplierName: "",
            SupplierPartNumber: "",
            UpdatedBy: 0,
            UpdatedOn: "",
            visible: true,
            sticky_show: false
        })
    }

    SuppliersAutoComplete = async (prefix: string) => {
         
        if (prefix === "") {
            this.setState({ SupplierID: 0, SupplierName: "" })
        }
        this.ClearDropdownData();
        let BasicMaterialData: any = await ItemMasterRequestStoreCreation.getSupplierDetailsStore();
        let TenantID = BasicMaterialData[0].TenantID;
        let SuppliersEntityObject:any = {
            prefix: prefix,
            AccountID: this.UserInfo.AccountID,
            TenantID:TenantID
        }
        const res : any = await this.CommonAutoCompleteServicesObj.GetSupplierDropdown_TenantService(SuppliersEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].SupplierID, value: getData[i].SupplierName })
            }
        }
        this.setState({ SupplierDropdownData: tempData });
    }
    onSelectSuppliers = (data: IKeyValueData[]) => {
        this.setState({ SupplierID: data[0].key, SupplierName: data[0].value })
        this.ClearDropdownData();
    }
    CurrencyAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ CurrencyID: 0, Currency: "" })
        }
        this.ClearDropdownData();
        let CurrencyEntityObject = {
            accountID: this.UserInfo.AccountID,
            tenantID: this.UserInfo.TenantID
        }
        const res: any = await this.ItemMasterRequestServiceObj.getMaterialParameterAutoCompleteService(CurrencyEntityObject);
        var getData = JSON.parse(res.data.result);
         
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.Table6.length; i++) {
                tempData.push({ key: getData.Table6[i].CurrencyID, value: getData.Table6[i].Currency })
            }
        }
        this.setState({ CurrencyDropdownData: tempData });
    }
    onSelectCurrency = (data: IKeyValueData[]) => {
        this.setState({ CurrencyID: data[0].key, Currency: data[0].value })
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
    async SaveUpdateSupplierDetails() {
        if (this.state.SupplierID === 0 || this.state.SupplierID === undefined || this.state.SupplierID === null) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.Please_Select_Supplier'));
            return false;
        }
        if (this.state.SupplierPartNumber === '' || this.state.SupplierPartNumber === undefined || this.state.SupplierPartNumber === null) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.Please_Enter_EAN_Number'));
            return false;
        }
        if (this.state.CurrencyID === 0 || this.state.CurrencyID === undefined || this.state.CurrencyID === null) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.Please_Select_Currency'));
            return false;
        }
        let BasicMaterialData: any = await ItemMasterRequestStoreCreation.getSupplierDetailsStore();
        let TenantID = BasicMaterialData[0].TenantID;
        let SaveUpdateSupplierDetailsEntityObject = {
            MaterialMaster_SupplierID: this.state.MaterialMaster_SupplierID,
            MaterialMasterID: this.state.MaterialMasterID,
            SupplierID: this.state.SupplierID,
            TenantID: TenantID,
            ExpectedUnitCost: this.state.ExpectedUnitCost === null ? 0 : this.state.ExpectedUnitCost,
            PlannedDeliveryTime: this.state.PlannedDeliveryTime === null ? 0 : this.state.PlannedDeliveryTime,
            InitialOrderQuantity: this.state.InitialOrderQuantity === null ? 0 : this.state.InitialOrderQuantity,
            CurrencyID: this.state.CurrencyID,
            CreatedBy: this.UserInfo.UserID,
            SupplierPartNo: this.state.SupplierPartNumber.trim(),
            AccountId: this.UserInfo.AccountID,
            userId:this.UserInfo.UserID
        }
        const res: any = await this.ItemMasterRequestServiceObj.SaveUpdateSupplierDetailsService(SaveUpdateSupplierDetailsEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            if (getData === 1) {
                this.setState({ visible: false });
                this.stickyText(true, 'success', 'success', this.props.t('EditItemMasterRequest_StickyMsg.Supplier_Details_Successfully_Inserted'));
                this.ReloadFunction();
            }
            else if (getData === 2) {
                this.setState({ visible: false });
                this.stickyText(true, 'success', 'Success', this.props.t('EditItemMasterRequest_StickyMsg.Supplier_Details_Successfully_Updated'));
                this.ReloadFunction();
            }
            else if (getData === 3) {
                this.setState({ visible: true });
                this.stickyText(true, 'error', 'Error', this.props.t('EditItemMasterRequest_StickyMsg.Cannot_Save_as_this_Supplier_is_configured_in_PO'));
            }
            else if (res === "error") {
                this.setState({ visible: true })
                this.stickyText(true, 'error', 'Error', this.props.t('EditItemMasterRequest_StickyMsg.internal_server_error'));
            }
        }
    }
    async DeleteSupplierDetailsShow(record: any) {
         
        this.setState({
            MaterialMaster_SupplierID: record.MaterialMaster_SupplierID,
            MaterialMasterID: record.MaterialMasterID,
            SupplierID: record.SupplierID,
            DeleteConfirmationShow: true,
            DeleteMessage: `${this.props.t('EditItemMasterRequest.Are_you_sure_you_want_to_delete_supplier_details')}`
        })
    }
    DeleteSupplierDetails = async (deleteconfirmation: boolean) => {
        this.setState({ DeleteConfirmationShow: false })
        if (deleteconfirmation) {
            let DeleteSupplierDetailsEntityObject: DeleteSupplierDetailsEntityObject = {
                MaterialMaster_SupplierID: this.state.MaterialMaster_SupplierID,
                MaterialMasterID: this.state.MaterialMasterID,
                SupplierID: this.state.SupplierID,
            }
            // const res: any = await this.ItemMasterRequestServiceObj.DeleteSupplierDetailsService(DeleteSupplierDetailsEntityObject);
            // if (res.status === 200) {
            //     var getData = JSON.parse(res.data.entityObject.result);
            //     if (getData[0].N === 1) {
            //         this.setState({ visible: false });
            //         this.stickyText(true, 'success', 'Success', this.props.t('EditItemMasterRequest_StickyMsg.Supplier_Details_Deleted_Successfully'));
            //         this.ReloadFunction();
            //     }
            //     else if (getData[0].N === 2) {
            //         this.setState({ visible: false });
            //         this.stickyText(true, 'error', 'Error', this.props.t('EditItemMasterRequest_StickyMsg.Cannot_Save_as_this_Supplier_is_configured_in_PO'));
            //         //this.ReloadFunction();
            //     }
            //     else if (res === "error" {
            //         this.setState({ visible: true })
            //         this.stickyText(true, 'error', 'Error', this.props.t('EditItemMasterRequest_StickyMsg.internal_server_error'));
            //     }

            // }
        }
    }
    public handleChange = (e: any) => {
        var input = e.target.value.replace(/ +/g, ' ');
        if (input === ' ') {
            input = '';
        }
        if (e.target.name === 'ExpectedUnitCost' || e.target.name === 'PlannedDeliveryTime' || e.target.name === 'InitialOrderQuantity') {
            const re = /^\d{0,5}(\.\d{0,2})?$/;
            if (input === "") {
                this.setState({ ...this.state, [e.target.name]: 0, sticky_show: false });
            }
            else if (re.test(input)) {
                this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
            }
        }
        else {
            this.setState({ ...this.state, [e.target.name]: input, sticky_show: false })
        }
    }
    ReloadFunction = async () => {
        let ItemMasterRequestEntityObject = {
            MaterialMasterID: this.props.MMID,
            AccountID_New: this.UserInfo.AccountID,
            LoginAccountId: this.UserInfo.AccountID,
            LoginUserId: this.UserInfo.UserID,
            LoginTanentId: this.UserInfo.TenantID
        };
        let BasicMaterialData: any = await ItemMasterRequestStoreCreation.getPageLoadDataStore(ItemMasterRequestEntityObject);
        if (BasicMaterialData) { }
        setTimeout(() => {
            this.componentDidMount();
        }, 2000);
    }
    componentDidMount = async () => {
        this.setState({ sticky_show: false });
    }
    public render() {
        // 
        const { t } = this.props;
        const { visible } = this.state;
        const { SupplierDetailsList } = ItemMasterRequestStoreCreation;
        return (
            <div>
                <Content>
                    <div >
                        <>
                            {
                                this.state.DeleteConfirmationShow ?
                                    <DeleteConfirmationComponent
                                        display={this.state.DeleteConfirmationShow}
                                        DeleteMessageTitle={this.state.DeleteMessageTitle}
                                        DeleteMessage={this.state.DeleteMessage}
                                        sendData={this.DeleteSupplierDetails}
                                    />
                                    :
                                    <></>
                            }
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
                        {/* <Row gutter={16}>
                            <Col className="gutter-row" span={18}>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="btn__align">
                                    <Button onClick={this.showModal}>{t('EditItemMasterRequest.Add_Supplier')} <PlusOutlined /></Button>
                                </div>
                            </Col>
                        </Row> */}
                        <Row>
                            <Col span={24}>
                                <Table
                                    rowKey="UniqueID"
                                    columns={this.SupplierDetailsColumns}
                                    dataSource={SupplierDetailsList}
                                    pagination={{
                                        pageSizeOptions: pageSizeOptions,
                                        showSizeChanger: true,
                                        defaultPageSize: 25,
                                        hideOnSinglePage: SupplierDetailsList !== undefined ? SupplierDetailsList.length <= 25 ? true : false : true
                                    }}
                                />
                            </Col>
                        </Row>
                    </div>
                </Content>
                <Modal
                    visible={visible}
                    title="Add Supplier"
                    onOk={this.handleOk}
                    onCancel={this.handleCancel}
                    footer={[
                        <Button key="back" onClick={this.handleCancel}>
                            {t('EditItemMasterRequest.Close')}<CloseOutlined />
                        </Button>,
                        <Button key="Clear" onClick={this.clearpop}>
                            {t('EditItemMasterRequest.Clear')} <ClearOutlined />
                        </Button>,
                        <Button key="Save" onClick={() => this.SaveUpdateSupplierDetails()}>
                            {t('EditItemMasterRequest.Save')} <SaveOutlined />
                        </Button>
                    ]}
                >
                    <Row gutter={16}>
                        <Col className="gutter-row" span={12} >
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.SupplierDropdownData}
                                    defaultValue={this.state.SupplierName}
                                    onValueSelect={this.onSelectSuppliers}
                                    AutocompleteOnChange={this.SuppliersAutoComplete}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.SupplierName}
                                    label={t('EditItemMasterRequest.Supplier')}
                                />
                                <SearchOutlined className="Icon_Align" />
                                <span className="required-label"></span>
                            </div>
                        </Col>
                        <Col className="gutter-row" span={12} >
                            <div className="divFlex">
                                <input type="text" required autoComplete="off"
                                    name="SupplierPartNumber"
                                    maxLength={40}
                                    value={this.state.SupplierPartNumber}
                                    onChange={this.handleChange}
                                />
                                <label>{t('EditItemMasterRequest.EAN')}</label>
                                <span className="required-label"></span>
                            </div>
                        </Col>
                    </Row>
                    <Row gutter={16}>
                        <Col className="gutter-row" span={12} >
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.CurrencyDropdownData}
                                    defaultValue={this.state.Currency}
                                    onValueSelect={this.onSelectCurrency}
                                    AutocompleteOnChange={this.CurrencyAutoComplete}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.Currency}
                                    label={t('EditItemMasterRequest.Currency')}
                                />
                                <SearchOutlined className="Icon_Align" />
                                <span className="required-label"></span>
                            </div>
                        </Col>
                        <Col className="gutter-row" span={12} >
                            <div className="divFlex">
                                <input type="text" required autoComplete="off"
                                    name="ExpectedUnitCost"
                                    maxLength={6}
                                    value={this.state.ExpectedUnitCost === 0 ? '' : this.state.ExpectedUnitCost}
                                    onChange={this.handleChange}
                                />
                                <label>{t('EditItemMasterRequest.Expected_Unit_Cost')}</label>
                            </div>
                        </Col>
                    </Row>
                    <Row gutter={16}>
                        <Col className="gutter-row" span={12} >
                            <div className="divFlex">
                                <input type="text" required autoComplete="off"
                                    name="PlannedDeliveryTime"
                                    maxLength={3}
                                    value={this.state.PlannedDeliveryTime === 0 ? '' : this.state.PlannedDeliveryTime}
                                    onChange={this.handleChange}
                                />
                                <label>{t('EditItemMasterRequest.Planned_Delivery_Time_Days')}</label>
                            </div>
                        </Col>
                        <Col className="gutter-row" span={12} >
                            <div className="divFlex">
                                <input type="text" required autoComplete="off"
                                    name="InitialOrderQuantity"
                                    maxLength={6}
                                    value={this.state.InitialOrderQuantity === 0 ? '' : this.state.InitialOrderQuantity}
                                    onChange={this.handleChange}
                                />
                                <label>{t('EditItemMasterRequest.Min_Order_Qty')}</label>
                            </div>
                        </Col>
                    </Row>
                </Modal>
            </div>
        );
    }
}
export default withTranslation()(SupplierDetailsComponent)
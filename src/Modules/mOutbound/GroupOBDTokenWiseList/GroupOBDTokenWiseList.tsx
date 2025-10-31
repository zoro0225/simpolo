import { Component } from 'react'
import { Button, Col, Row, Layout, Table, Card, Modal, List, Pagination } from 'antd'
import { SearchOutlined, PlusOutlined, EyeFilled, CloseOutlined, DeleteOutlined } from '@ant-design/icons';
import { IKeyValueData, IOBDLoadPointMapping } from './GroupOBDTokenWiseListUtils';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { OBDLoadPointMappingStoreCreation } from './GroupOBDTokenWiseListStore.store';
import { OBDLoadPointMappingService } from './GroupOBDTokenWiseListService.service';
import StickyText from '../../../common/StickyText/StickyText';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import DeleteConfirmationComponent from '../../../common/DeleteConfirmationComponent/DeleteConfirmationComponent';
import { PickListService } from '../PickList/PickListService.service';

const { Content } = Layout;

class OBDLoadPointMapping extends Component<any, IOBDLoadPointMapping> {
    DropdownServiceobj: CommonAutoCompleteServices;
    OutboundServiceobj: OBDLoadPointMappingService;
    outboundServiceobj: PickListService;
    UserInfo: any;
    columns: any[];
    TokenWiseListcolumns: any[]
    constructor(props: any) {
        super(props);
        this.DropdownServiceobj = new CommonAutoCompleteServices();
        this.OutboundServiceobj = new OBDLoadPointMappingService();
        this.outboundServiceobj = new PickListService();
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
            OBDLoadPointMappingModifiedTable: [],
            OBDNumber: "",
            TokenNumber: "",
            TokenNumberDropdownData: [],
            TokenWiseModalVisible: false,
            ViewTokenWiseListModalTableData: [],
            DeleteConfirmationShow: false,
            DeleteMessage: '',
            DeleteMessageTitle: '',
            OutboundID: 0,
            ModalTokenNumber : ''
        }

        this.columns = [
            { title: `${this.props.t('PickList.Token_Number')}`, dataIndex: 'TokenNumber' },
            { title: `${this.props.t('PickList.Group_OBD_Status')}`, dataIndex: 'Status' },
            { title: `${this.props.t('PickList.Vehicle_Number')}`, dataIndex: 'VehicleNo' },
            { title: `${this.props.t('PickList.Customer_Name')}`, dataIndex: 'CustomerName' },
            { title: `${this.props.t('PickList.Customer_City')}`, dataIndex: 'City' },
            {
                title: `${this.props.t('PickList.Token_Creation_Date')}`,
                dataIndex: 'LoadingPointUpdatedOn',
                render: (text: any, record: any) => (
                    <>
                        {text ? (
                            <span className='Nowrap'>{text.split('T')[0]}{" "}<span style={{ color: 'red' }}>({record.Difference} days)</span></span>
                        ) : ""}
                    </>
                ),
            },

            { title: `${this.props.t('PickList.Created_By')}`, dataIndex: 'UserName' },
            { title: `${this.props.t('PickList.View')}`, render: (record: any) => <><EyeFilled onClick={() => this.TokenWiseModalVisible(record)} /></>, align: 'center' },
        ];

        this.TokenWiseListcolumns = [
            { title: `${this.props.t('PickList.OBD_Number')}`, dataIndex: 'OBDNumber' },
            { title: `${this.props.t('PickList.Vehicle_Number')}`, dataIndex: 'VehicleNumber' },
            { title: `${this.props.t('PickList.Loading_Point')}`, dataIndex: 'LoadingPoint' },
            {
                title: `${this.props.t('InboundDetails.Delete')}`, align: 'center', render: (record: any) =>
                    <><DeleteOutlined onClick={() => this.ConfirmDeleteTokenWiseModel(record)} /></>
            }
        ]
    }
    ConfirmDeleteTokenWiseModel = (record: any) => {
        this.setState({
            DeleteConfirmationShow: true,
            DeleteMessage: 'Are you sure you want to delete ?',
            OutboundID: record.OutboundID,
            TokenNumber: record.TokenNumber,
            sticky_show: false
        })
    }
    DeleteTokenWiseModel = async (deleteconfirmation: any, record?: any) => {
        this.setState({ DeleteConfirmationShow: false })
        if (deleteconfirmation) {
            let DeleteDiscrepancEntityObject = {
                "TenantID": this.state.TenantID,
                "accountid": this.UserInfo.AccountID,
                "Warehouseid": this.state.WarehouseID,
                TokenNumber: this.state.ModalTokenNumber,
                OutboundID: this.state.OutboundID
            }
            const res: any = await this.OutboundServiceobj.DeleteOBDTokenWiseService(DeleteDiscrepancEntityObject);
            var getData: any = JSON.parse(res.data.result).Table[0];
            if (getData.Success) {
                this.setState({ TokenWiseModalVisible: false });
                this.stickyText(true, "success", "Success", getData.Success);
            }
        }
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            WHDropdownData: [],
            TenantDropdownData: [],
            TokenNumberDropdownData: [],
        })
    }
    TokenWiseModalVisible = async (record: any) => {
        let TokenWiseListEntityObject = {
            TokenNumber: record.TokenNumber,
        };
        const res: any = await this.OutboundServiceobj.GetDetailsByTokenWiseService(TokenWiseListEntityObject);
        const getData = JSON.parse(res?.data?.result)?.Table;
        if (getData.length === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('PickList_StickyMsg.NoData')}`);
            return false;
        }
        this.setState({
            ViewTokenWiseListModalTableData: getData,
            TokenWiseModalVisible: !this.state.TokenWiseModalVisible,
            sticky_show: false,
            ModalTokenNumber: record.TokenNumber,
        });
    };

    handleCancelTokenModal = () => {
        this.setState({ TokenWiseModalVisible: false, sticky_show: false, OBDNumber : '', ModalTokenNumber : '' })
    }

    WarehouseAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ TenantID: 0, TenantName: "", WarehouseID: 0, WHCode: "", TokenNumber: "" })
        }
        this.ClearDropdownData();
        let WarehouseEntityObject = {
            "userid": this.UserInfo.UserID,
            "Prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetWHDropdown_UserDropdownService(WarehouseEntityObject);
        var getData = JSON.parse(res.data.result);
        if (getData.length === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.NoData')}`);
        }
        else {
            var tempData: any = [];
            if (res.status === 200) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].WarehouseID, value: getData[i].WHCode })
                }
            }
            this.setState({ WHDropdownData: tempData, sticky_show: false });
        }
    }
    onSelectwarehouse = (data: IKeyValueData[]) => {
        this.setState({ WarehouseID: data[0].key, WHCode: data[0].value, TenantID: 0, TenantName: "" });
        this.ClearDropdownData();
    }
    TenantAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ TenantID: 0, TenantName: "" })
        }
        this.ClearDropdownData();
        if (this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        let TenantEntityObject = {
            "whid": this.state.WarehouseID,
            "Prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetTenantDropdown_WarehouseDropDownService(TenantEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        if (getData.length === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.NoData')}`);
        }
        else {
            var tempData = [];
            if (res.status === 200) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].TenantID, value: getData[i].TenantName })
                }
            }
            this.setState({ TenantDropdownData: tempData, sticky_show: false });
        }
    }

    onSelectTenant = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantName: data[0].value })
        this.ClearDropdownData();
    }
    TokenNumberAutoComplete = async (prefix: any) => {
        if (prefix === "") {
            this.setState({ TokenNumber: '' })
        }
        this.ClearDropdownData();
        let TenantEntityObject = {
            "prefix": prefix,
            "loginaccountid": this.UserInfo.AccountID,
            "logintenantid": this.state.TenantID,
            "warehouseid": this.state.WarehouseID
        }
        const res: any = await this.DropdownServiceobj.getTokenNumberService(TenantEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result).Table;
            if (getData.length === 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.NoData')}`);
            }
            else {
                var tempData: any = [];
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({
                        key: i + 1,
                        value: getData[i].TokenNumber
                    });
                }
                this.setState({ TokenNumberDropdownData: tempData, sticky_show: false });
            }
        }
    }
    onSelectTokenNumber = (data: any) => {
        this.setState({ TokenNumber: data[0]?.value })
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

    public handleChange = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false })
    }

    GetOBDData = async (flag: any) => {
        this.setState({ OBDLoadPointMappingModifiedTable: [] })
        if (this.state.WarehouseID === null || this.state.WarehouseID === undefined || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        let OBDDetailsTokenWiseEntityObject =
        {
            "tenantid": this.state.TenantID,
            "UserId": this.UserInfo.UserID,
            "accountid": this.UserInfo.AccountID,
            "warehouseid": this.state.WarehouseID,
            "TokenNumber": this.state.TokenNumber
        };
        const res: any = await OBDLoadPointMappingStoreCreation.GetOBDDetailsTokenWiseStore(OBDDetailsTokenWiseEntityObject);
        if (res.length === 0) {
            if (flag === 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.NoData')}`);
                this.setState({ OBDLoadPointMappingModifiedTable: [] })
                return false;
            }
        }
        else {
            this.setState({ OBDLoadPointMappingModifiedTable: res })
            this.forceUpdate();
        }
    }

    getDataFromSticky(val: boolean) {
        this.setState({ sticky_show: val })
    }

    SaveNewOBD = async (record: any) => {
        let SaveVLPDOBDEntityObject = {
            OBDNumber: this.state.OBDNumber,
            TokenNumber: this.state.ModalTokenNumber,
            userid: this.UserInfo.UserID
        }
        const res: any = await this.OutboundServiceobj.AddOBDTokenWiseService(SaveVLPDOBDEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        if (res.status === 200) {
            if (getData[0]?.Success) {
                this.stickyText(true, "success", "Success", getData[0]?.Success);
                this.setState({ TokenWiseModalVisible: false, OBDNumber: '' })
            }
            else if (getData[0]?.Error) {
                this.stickyText(true, "error", "Error", getData[0]?.Error);
                this.setState({ OBDNumber: '' })
            }
        }
    }
    async componentDidMount() {
        document.title = "FalconWMS - Group OBD Creation";
    };

    render() {
        const { t } = this.props;
        return (
            <div>
                <Content>
                    <div className="site-layout-background layout_height" >
                        <>
                            {
                                this.state.DeleteConfirmationShow ?
                                    <DeleteConfirmationComponent
                                        display={this.state.DeleteConfirmationShow}
                                        DeleteMessageTitle={this.state.DeleteMessageTitle}
                                        DeleteMessage={this.state.DeleteMessage}
                                        sendData={this.DeleteTokenWiseModel}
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
                                            label={t('DeliveryCreation.Warehouse')}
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
                                            label={t('DeliveryCreation.Tenant')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className='gutter-row' span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.TokenNumberDropdownData}
                                            defaultValue={this.state.TokenNumber}
                                            onValueSelect={this.onSelectTokenNumber}
                                            AutocompleteOnChange={this.TokenNumberAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.TokenNumber}
                                            label={t('DeliveryCreation.Token_Number')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className='gutter-row button-alignment' span={6}>
                                    <Button onClick={() => this.GetOBDData(0)}>{this.props.t('DeliveryCreation.Get_Data')}</Button>
                                </Col>
                            </Row>
                            {
                                this.state.OBDLoadPointMappingModifiedTable.length <= 0 ? <></> :
                                    <>
                                        <Row gutter={16}>
                                            <Col span={24} className="Table_Scroll">
                                                <Table
                                                    columns={this.columns}
                                                    dataSource={this.state.OBDLoadPointMappingModifiedTable}
                                                    pagination={{
                                                        pageSizeOptions: pageSizeOptions,
                                                        showSizeChanger: true,
                                                        defaultPageSize: 25,
                                                        hideOnSinglePage: this.state.OBDLoadPointMappingModifiedTable.length <= 25
                                                    }}
                                                />
                                            </Col>
                                        </Row>
                                    </>
                            }
                        </Card>
                    </div>
                    <Modal
                        visible={this.state.TokenWiseModalVisible}
                        title={this.props.t('PickList.GroupOBD_Token_Wise_List')}
                        onCancel={this.handleCancelTokenModal}
                        onOk={this.handleCancelTokenModal}
                        footer={[
                            <Button onClick={this.handleCancelTokenModal}>
                                {this.props.t('PickList.Close')} <CloseOutlined />
                            </Button>,
                        ]}
                    >
                        <Row gutter={16}>
                            <Col className="gutter-row" span={12}>
                                <div className='divFlex'>
                                    <input
                                        type="text"
                                        required
                                        name="OBDNumber"
                                        autoComplete="off"
                                        value={this.state.OBDNumber}
                                        onChange={this.handleChange}
                                    />
                                    <label>{t('PickList.OBD_Number')}</label>
                                </div>
                            </Col>
                            <Col className="gutter-row button-alignment" span={12}>
                                <Button onClick={this.SaveNewOBD} >{t('PickList.Save')} <PlusOutlined /></Button>
                            </Col>
                        </Row>
                        <Table
                            rowKey="key"
                            columns={this.TokenWiseListcolumns}
                            dataSource={this.state.ViewTokenWiseListModalTableData}
                            pagination={{
                                pageSizeOptions: pageSizeOptions,
                                showSizeChanger: true,
                                defaultPageSize: 10,
                                hideOnSinglePage:
                                    this.state.ViewTokenWiseListModalTableData?.length <= 10,
                            }}
                        />
                    </Modal>
                </Content>
            </div>
        )
    }
}

export default withTranslation()(OBDLoadPointMapping)

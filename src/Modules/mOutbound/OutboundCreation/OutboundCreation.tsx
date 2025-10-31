import { Button, Col, Row, Layout, Table, Card } from 'antd'
import { RiseOutlined, ClearOutlined, SearchOutlined,PlusOutlined } from '@ant-design/icons';
import React from 'react';
import { Service } from '../../../common/axiosSetup';
import { IKeyValueData, IOutboundCreation } from './OutboundCreationUtils';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { OutboundCreationStoreCreation } from './OutboundCreationStore.store';
import { observer } from 'mobx-react';
import { OutboundCreationService } from './OutboundCreationService.service';
import StickyText from '../../../common/StickyText/StickyText';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
const { Content } = Layout;


@observer
class OutboundCreation extends React.Component<any, IOutboundCreation> {
    Service: Service;
    DropdownServiceobj: CommonAutoCompleteServices;
    OutboundServiceobj: OutboundCreationService;
    columns: any = [];
    data: any = [];
    WarehouseEntityObject: any = [];
    TenantEntityObject: any = [];
    OBDTypesEntityObject: any = [];
    SOEntityObject: any = [];
    CreateOutboundEntityObject: any = [];
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        this.DropdownServiceobj = new CommonAutoCompleteServices();
        this.OutboundServiceobj = new OutboundCreationService();
        this.handleChange = this.handleChange.bind(this);
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            WHDropdownData:[],
            TenantDropdownData:[],
            OBDTypesDropdownData:[],
            WarehouseID: 0,
            WHCode: '',
            TenantID: 0,
            TenantName: '',
            DocumentTypeID: 0,
            DocumentType: '',
            PriorityTypeID: 1,
            selectedRowKeys: [],
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: ''
        }
        this.columns = [
            { title: `${this.props.t('OutboundCreation.SONumber')}`, dataIndex: 'SONumber', },
            // { title: `${this.props.t('OutboundCreation.OBD_Number')}`, dataIndex: 'OBDNumber'},
            {
                title: `${this.props.t('OutboundCreation.Customer')}`, dataIndex: 'CustomerName',
                sorter: (a: any, b: any) => a.CustomerName.length - b.CustomerName.length,
                sortDirections: ['descend', 'ascend']
            },
            { title: `${this.props.t('OutboundCreation.SO_Date')}`, dataIndex: 'SODate' },
            { title: `${this.props.t('OutboundCreation.So_Type')}`, dataIndex: 'SOType' },
            { title: `${this.props.t('OutboundCreation.Status')}`, dataIndex: 'StatusName' },
            { title: 'ID', dataIndex: 'SOHeaderID', className: "display_none" }
        ];
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show:false, 
            WHDropdownData:[],
            TenantDropdownData:[],
            OBDTypesDropdownData:[]
        })
    }
    WarehouseAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ TenantID: 0, TenantName: "", WarehouseID: 0, WHCode: "",  DocumentTypeID: 0, DocumentType: "", selectedRowKeys: "" })
            await OutboundCreationStoreCreation.ClearStore();
        }
        this.ClearDropdownData();
        this.WarehouseEntityObject = {
            "userid": this.UserInfo.UserID,
            "Prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetWHDropdown_UserDropdownService(this.WarehouseEntityObject);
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
        this.setState({ WarehouseID: data[0].key, WHCode: data[0].value, TenantID: 0, TenantName: "" })
        this.ClearDropdownData();
    }
    TenantAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ TenantID: 0, TenantName: "" })
        }
        this.ClearDropdownData();
        if (this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('OutboundCreation_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        this.TenantEntityObject = {
            "whid": this.state.WarehouseID,
            "Prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetTenantDropdown_WarehouseDropDownService(this.TenantEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].TenantID, value: getData[i].TenantName })
            }
        }
        // if(!tempData.length){
        //     this.stickyText(true, 'warning', 'Warning', 'No data found');
        //     return false;
        // }
        this.setState({ TenantDropdownData: tempData, sticky_show: false });
    }
    onSelectTenant = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantName: data[0].value  })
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
    getDataFromSticky(val: boolean) {
        this.setState({ sticky_show: val })
    }
    async GetSOData() {
        if (this.state.WarehouseID === null || this.state.WarehouseID === undefined || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('OutboundCreation_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        if (this.state.TenantID === null || this.state.TenantID === undefined || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('OutboundCreation_StickyMsg.Please_Select_Tenant')}`);
            return false;
        }
        this.SOEntityObject =
        {
            "tenantID": this.state.TenantID,
            "userID": this.UserInfo.UserID
        };
        const res: any = await OutboundCreationStoreCreation.getSOStore(this.SOEntityObject);
        if (res === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('OutboundCreation_StickyMsg.NoData')}`);
            return false;
        }
        else {
            this.forceUpdate();
        }
    }
    clear = () => {
        this.setState({
            sticky_show: false,
            TenantID: 0, TenantName: "", WarehouseID: 0, WHCode: "",
        })
        OutboundCreationStoreCreation.ClearStore();
    }
    async componentDidMount() {
        document.title = "FalconWMS - Create Outbound";
    }
    async CreateOutbound() {
         
        if (this.state.selectedRowKeys.length === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('OutboundCreation_StickyMsg.Please_select_at_least_one_SO')}`);
            return false;
        }
        
        this.CreateOutboundEntityObject = {
            "soNumbers": this.state.selectedRowKeys.join(),
            "accountID": this.UserInfo.AccountID,
            "tenantId": this.state.TenantID,
            "wareHouseId": this.state.WarehouseID,
            "deliveryTypeId":1,// this.state.DocumentTypeID,
            "createdBy": this.UserInfo.UserID,
            "priorityTypeID": this.state.PriorityTypeID
        }
        //return false;
        const res: any = await this.OutboundServiceobj.CreateOutboundService(this.CreateOutboundEntityObject);
        if (res.status === 200) {
            var res1 = JSON.parse(res.data.result)
            var refNumber = res1[0].OutboundNo
            if (res1[0].OutBoundID > 0) {
                this.stickyText(true, 'success', 'Success', `${`${this.props.t('OutboundCreation_StickyMsg.Outbound_Created_Successfully_with')}`}${refNumber}`);
                setTimeout(() => { this.GetSOData(); this.setState({ selectedRowKeys: [] }) }, 2000)
                return false;
            }
            if (res1[0].N === -0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('OutboundCreation_StickyMsg.Error_Creation')}`);
                setTimeout(() => { this.GetSOData(); this.setState({ selectedRowKeys: [] }) }, 2000)
                return false;
            }
            else if (res1[0].N === -1) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('OutboundCreation_StickyMsg.NoPendingQty_SO')}`);
                setTimeout(() => { this.GetSOData(); this.setState({ selectedRowKeys: [] }) }, 2000)
                return false;
            }
            else if (res1[0].N === -3) {
                this.stickyText(true,'warning', 'Warning', `${this.props.t('OutboundCreation_StickyMsg.Source_Warehouse_Destination_Warehouse_Cannot_be_same')}`);
                setTimeout(() => { this.GetSOData(); this.setState({ selectedRowKeys: [] }) }, 2000)
                return false;
            }
            setTimeout(() => { this.GetSOData(); this.setState({ selectedRowKeys: [] }) }, 2000)
        }
    }
    public handleChange = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false })
    }
    onSelectChange = (selectedRowKeys: any) => {
        this.setState({ selectedRowKeys, sticky_show: false });
    };

    public render() {
        const { SOData } = OutboundCreationStoreCreation;
         
        const { t } = this.props;
        const { selectedRowKeys } = this.state;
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
                                        label={t('OutboundCreation.Warehouse')}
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
                                        label={t('OutboundCreation.Tenant_Name')}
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
                                        //AutocompleteOnChange={this.TenantAutoComplete}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        key={this.state.TenantName}
                                        label={"SO Type"}
                                    />
                                    <SearchOutlined className="Icon_Align" />
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            <Col className='gutter-row button-alignment' span={6}>
                                <Button onClick={() => this.GetSOData()}>{t('OutboundCreation.Get_SOs')} <RiseOutlined /></Button>
                                    <Button onClick={this.clear}>{t('OutboundCreation.Clear')}<ClearOutlined /></Button>
                            </Col>
                        </Row>
                        {SOData <= 0 ? <></> :
                            <>
                                <Row gutter={16}>
                                    <Col span={24} className="Table_Scroll">
                                        <Table
                                            rowKey="SONumber"
                                            columns={this.columns}
                                            rowSelection={rowSelection}
                                            dataSource={SOData}
                                            pagination={{
                                                pageSizeOptions: pageSizeOptions,
                                                showSizeChanger: true,
                                                defaultPageSize: 25,
                                                hideOnSinglePage: SOData !== undefined ? SOData.length <= 25 ? true : false : true
                                            }}
                                        />
                                        {/* <Table rowKey="SONumber" rowSelection={rowSelection} columns={this.columns} dataSource={SOData} onChange={onChange} pagination = {false} /> */}
                                    </Col>
                                </Row>
                                <Row gutter={16}>
                                    <Col className='gutter-row' span={18}></Col>
                                    <Col className='gutter-row button-alignment' span={6}>
                                        <Button onClick={() => this.CreateOutbound()}>{t('OutboundCreation.Create_Outbound')} <PlusOutlined /></Button>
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
export default withTranslation()(OutboundCreation)
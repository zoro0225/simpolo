import { observer } from 'mobx-react';
import { Row, Col, Button, Layout, Table, Card, Modal } from 'antd'
import { SearchOutlined, CloseOutlined } from '@ant-design/icons';
import { IDetailsProps } from "./KittingListUtils";
import { KitPlannerListStoreCreation } from './KittingListStore.store'
import React from 'react';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import { Service } from '../../../common/axiosSetup';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { TenantDropdownEntityObject, KitPlannerListEntityObject, KitMaterialDropdownEntityObject } from './KittingListUtils'
import StickyText from '../../../common/StickyText/StickyText';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
const { Content } = Layout;
interface IKeyValueData {
    key: number,
    value: string
}
interface IState {
    dropdownData: IKeyValueData[],
    selectedKey: number
}
@observer
class KitPlannerList extends React.Component<any, IDetailsProps, IState> {
    columns: any = [];
    KitRefChildcolumns: any = [];
    CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
    Service: Service;
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            TenantID: 0,
            TenantDropdownData: [],
            KitDropdownData: [],
            materialmasterid: 0,
            mcode: '',
            AccountID: 0,
            MMid: 0,
            TenantName: '',
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            KitChildVisible:false
        }

        this.columns = [
            { key: "1", title: "Kitting Ref. No.", dataIndex: 'KitRefNo', render: (text: any, record: any, index: any) => <span style={{color:'blue',cursor:'pointer'}} onClick={()=>this.ShowKitRefNoPopup(record)}>{text}</span>},
            { title: "Kitting Qty.", dataIndex: 'KITQuantity', align: 'right' },
            { title: "Outbound Number", dataIndex: 'OBDNumber' },
            { title: "Inbound Number", dataIndex: 'IBDNumber' },
            { title: "Kitting Type", dataIndex: 'KittingType' }
        ];
        this.KitRefChildcolumns = [
            { key: "1", title: "Child SKU", dataIndex: 'ChildSKU' },
            { key: "2", title: "Quantity", dataIndex: 'Quantity', align: 'right' }
        ];
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            TenantDropdownData: [],
            KitDropdownData: []
        })
    }
    handleCancelKitChildPopup = () => {
        this.setState({KitChildVisible:false})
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
    ShowKitRefNoPopup = async (record: any) => {
        let KitChildDataEntityObject: any = {
            KitHeaderID: record.KitHeaderID
        };
        var res: any = await KitPlannerListStoreCreation.getKitChildDataStore(KitChildDataEntityObject);
        this.setState({KitChildVisible:true})
    }
    TenantAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ TenantID: 0, TenantName: '', materialmasterid: 0, mcode: '' });
        }
        this.ClearDropdownData();
        let TenantDropdownEntityObject: TenantDropdownEntityObject = {
            AccountID: this.UserInfo.AccountID,
            prefix: prefix
        }
        const res: any = await this.CommonAutoCompleteServicesObj.getGetTenantDropdown_AccountService(TenantDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            if (getData.length === 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('KitPlannerList_StickyMsg.No_Data_found')}`);
                return false;
            }
            else {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].TenantID, value: getData[i].TenantName })
                }
            }
        }
        this.setState({ TenantDropdownData: tempData, sticky_show: false });
    }
    onSelectTenant = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantName: data[0].value })
        this.ClearDropdownData();
    }
    ///////////
    KitMaterialAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ materialmasterid: 0, mcode: '', });
        }
        this.ClearDropdownData();
        if (this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('KitPlannerList_StickyMsg.Please_Select_Tenant')}`);
            return false;
        }
        let KitMaterialDropdownEntityObject: KitMaterialDropdownEntityObject = {
            TenantID: this.state.TenantID,
            Prefix: prefix
        }
        const res: any = await this.CommonAutoCompleteServicesObj.getKitStoreRefNoService(KitMaterialDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            if (getData.length === 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('KitPlannerList_StickyMsg.No_Data')}`);
                this.ClearDropdownData();
                return false;
            }
            else {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].KitHeaderID, value: getData[i].KitRefNo })
                }
                this.setState({ KitDropdownData: tempData, sticky_show: false });
            }
        }
    }
    onSelectKitMaterial = (data: IKeyValueData[]) => {
        this.setState({ materialmasterid: data[0].key, mcode: data[0].value })
        this.ClearDropdownData();
    }
    getListBySearch = async () => {
        if (this.state.TenantID === null || this.state.TenantID === undefined || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('KitPlannerList_StickyMsg.Please_Select_Tenant')}`);
            return false;
          }
        let KitPlannerListEntityObject: KitPlannerListEntityObject = {
            TenantID: this.state.TenantID,
            AccountID: this.UserInfo.AccountID,
            KitRefNo: this.state.mcode,
            LoginAccountId: this.UserInfo.AccountID,
            LoginUserId: this.UserInfo.UserID,
            LoginTanentId: this.UserInfo.TenantID
        };
        var res: any = await KitPlannerListStoreCreation.getKitPlannerListStore(KitPlannerListEntityObject);
        if (res === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('KitPlannerList_StickyMsg.No_Data_found')}`);
            return false;
        }
    }
    componentDidMount = async () => {
        document.title = "FalconWMS - Kit Planner List";
        let KitPlannerListEntityObject: KitPlannerListEntityObject = {
            TenantID: this.state.TenantID,
            AccountID: this.UserInfo.AccountID,
            KitRefNo: "",
            LoginAccountId: this.UserInfo.AccountID,
            LoginUserId: this.UserInfo.UserID,
            LoginTanentId: this.UserInfo.TenantID
        };
        var res: any = await KitPlannerListStoreCreation.getKitPlannerListStore(KitPlannerListEntityObject);
        // if (res === 0) {
        //     this.stickyText(true, 'error', 'Error', `${this.props.t('KitPlannerList_StickyMsg.No_Data_found')}`);
        //     return false;
        // }
    }
    public render() {
        const { t } = this.props;
        const { KitPlannerList, KitChildData } = KitPlannerListStoreCreation;
        //console.log(KitPlannerList);
        return (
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
                                        options={this.state.TenantDropdownData}
                                        onValueSelect={this.onSelectTenant}
                                        AutocompleteOnChange={this.TenantAutoComplete}
                                        defaultValue={this.state.TenantName}
                                        key={this.state.TenantName}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        label={t('KitPlannerList.Tenant')}
                                    />
                                    <SearchOutlined className="Icon_Align" />
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <Autocomplete
                                        options={this.state.KitDropdownData}
                                        onValueSelect={this.onSelectKitMaterial}
                                        AutocompleteOnChange={this.KitMaterialAutoComplete}
                                        defaultValue={this.state.mcode}
                                        key={this.state.mcode}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        label="Kitting Ref. No."
                                    />
                                    <SearchOutlined className="Icon_Align" />
                                </div>
                            </Col>
                            <Col className="" span={6}>
                            </Col>
                            <Col className="gutter-row button-alignment" span={6}>
                                <Button  onClick={this.getListBySearch}>{t('KitPlannerList.Search')} <SearchOutlined /></Button>
                                {/* <NavLink className="nav-link" exact to='./CreateKitPlannerRequest'>
                                    <Button style={{ padding: '5px 15px' }}>{t('KitPlannerList.Add')}<PlusOutlined /></Button>
                                </NavLink> */}
                            </Col>
                        </Row>
                        <Row>
                            <Col span={24}>
                                <Table
                                    className="table-striped-rows"
                                    rowKey="UniqueID"
                                    columns={this.columns}
                                    dataSource={KitPlannerList}
                                    pagination={{
                                        pageSizeOptions: pageSizeOptions,
                                        showSizeChanger: true,
                                        defaultPageSize: 25,
                                        hideOnSinglePage: KitPlannerList !== undefined ? KitPlannerList.length <= 25 ? true : false : true
                                    }}
                                />
                            </Col>
                        </Row>
                    </Card>
                    <Modal
                        visible={this.state.KitChildVisible}
                        title="Child Details"
                        // onOk={this.handleOkSID}
                        onCancel={this.handleCancelKitChildPopup}
                        // className="POModel"
                        footer={[
                            <Button key="back" onClick={this.handleCancelKitChildPopup}>
                                {this.props.t('PODetailsInfo.Close')}<CloseOutlined />
                            </Button>
                        ]}
                    >
                        <Row>
                            <Col span={24}>
                                <Table
                                    className="table-striped-rows"
                                    rowKey="UniqueID"
                                    columns={this.KitRefChildcolumns}
                                    dataSource={KitChildData}
                                    pagination={{
                                        pageSizeOptions: pageSizeOptions,
                                        showSizeChanger: true,
                                        defaultPageSize: 25,
                                        hideOnSinglePage: KitChildData !== undefined ? KitChildData.length <= 25 ? true : false : true
                                    }}
                                />
                            </Col>
                        </Row>
                    </Modal>
                </div>
            </Content>
        )
    }
}
export default  withTranslation()(KitPlannerList)
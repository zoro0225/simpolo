import { Row, Col, Button, Modal, Card } from 'antd';
import { SearchOutlined,ClearOutlined,SaveOutlined, CloseOutlined} from '@ant-design/icons';
import { Table } from 'antd';
import React from 'react';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { Adminstration } from '../../../common/Services/AdminstrationAutoComplete/AdministrationAutoComplete'
import { IKeyValueData } from '../../TPL/AccountList/AccountListUtils';
import { CreateMaterialStore } from './MaterialTypeListStore.store';
import { observer } from 'mobx-react';
import { MaterialTypeService } from './MaterialTypeLIstService.service';
import StickyText from '../../../common/StickyText/StickyText';
import { Content } from 'antd/lib/layout/layout';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import DeleteConfirmationComponent from '../../../common/DeleteConfirmationComponent/DeleteConfirmationComponent';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { IMaterialType, DeleteMaterialTypeStoreEntityObject } from './MaterialTypeUtils';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';

@observer
class MaterialType extends React.Component<any, IMaterialType> {
    columns: any = [];
    DropdownServiceobj: Adminstration;
    CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
    MaterialTypeServiceObj: MaterialTypeService;
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.MaterialTypeServiceObj = new MaterialTypeService();
        this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
        this.DropdownServiceobj = new Adminstration();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            visible: false,
            dropdownData: [],
            TenantID: 0,
            TenantName: '',
            //
            MT_MTypeID: 0,
            MT_MType: '',
            MT_TenantID: 0,
            MT_Description: '',
            MT_TenantName: '',
            //
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            MTypeID: 0,
            DeleteMessage: '',
            DeleteMessageTitle: '',
            DeleteConfirmationShow: false,
            WarehouseCondition: false,
            searchText:"",
            MaterialTypeListdata:[],
            FilterData:[]
        }
        this.columns = [
            { title: <div style={{ textAlign: "left" }}>  {this.props.t('MaterialType.S_No')}</div>, dataIndex: 'SNo', align: 'center', width: 80, render: (text: any, record: any, index: any) => (index + 1) },
            { title: `${this.props.t('MaterialType.Tenant')}`, dataIndex: 'TenantName' },
            { title: `${this.props.t('MaterialType.Material_Type')}`, dataIndex: 'MType' },
            { title: `${this.props.t('MaterialType.Description')}`, dataIndex: 'Description' },
            // {
            //     title: `${this.props.t('MaterialType.Edit')}`,
            //     dataIndex: 'Action', align: 'center',
            //     render: (text: any, record: any, index: any) =>
            //         <span >
            //             <Tooltip placement="left" title={this.props.t('MaterialType.Edit')}>
            //                 <EditOutlined onClick={(event) => this.showModal(record)} />
            //             </Tooltip>
            //         </span>
            // },
            // {
            //     title: `${this.props.t('MaterialType.Delete')}`,
            //     dataIndex: '', align: 'center',
            //     textAlign: 'center',
            //     render: (text: any, record: any, index: any) =>
            //         <span >
            //             <Tooltip placement="left" title={this.props.t('MaterialType.Delete')}>
            //                 <DeleteOutlined onClick={(event) => this.DeleteOnSelectShow(record)} />
            //             </Tooltip>
            //         </span>
            // },
        ];
    }

    handleOk = () => {
        this.setState({
            visible: false,
            sticky_show: false
        })
    }
    handleCancel = () => {
        this.setState({
            visible: false,
            sticky_show: false
        })
    }

    showModal(record: any) {
        if (record.MTypeID) {
            this.setState({
                MT_MTypeID: record.MTypeID,
                MT_MType: record.MType,
                MT_TenantID: record.TenantID,
                MT_Description: record.Description,
                MT_TenantName: record.TenantName,
                visible: true,
                sticky_show: false
            })
        }
        else {
            this.setState({
                MT_MTypeID: 0,
                MT_MType: '',
                MT_TenantID: 0,
                MT_Description: '',
                MT_TenantName: '',
                visible: true,
                sticky_show: false
            })
        }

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
    async saveandupdate() {
        if (this.state.MT_TenantName === undefined || this.state.MT_TenantName === null || this.state.MT_TenantName === '') {
            this.stickyText(true, 'warning', 'Warning', this.props.t('MaterialType_StickyMsg.Please_select_tenant'));
            return false;
        }
        if (this.state.MT_MType === undefined || this.state.MT_MType === null || this.state.MT_MType === '') {
            this.stickyText(true, 'warning', 'Warning', this.props.t('MaterialType_StickyMsg.Please_enter_Material_Type'));
            return false;
        }
        let SaveUpdateMaterialTypeEntityObject: any = {
            mtypeID: this.state.MT_MTypeID,
            mtype: this.state.MT_MType.trim(),
            desc: this.state.MT_Description.trim(),
            tenantId: this.state.MT_TenantID,
            userID: this.UserInfo.UserID,
            tenant: this.state.TenantName
        }
        const res: any = await this.MaterialTypeServiceObj.SaveUpdateMaterialTypeService(SaveUpdateMaterialTypeEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            if (getData === 1) {
                this.stickyText(true, 'success', 'Success', this.props.t('MaterialType_StickyMsg.Material_Type_created_successfully'));
                this.setState({
                    visible: false,
                })
            }
            else if (getData === 2) {
                this.stickyText(true, 'success', 'Success', this.props.t('MaterialType_StickyMsg.Material_Type_successfully_updated'));
                this.setState({
                    visible: false,
                })
            }
            else if (getData === 3) {
                this.stickyText(true, 'warning', 'Warning',this.props.t('MaterialType_StickyMsg.Material_Type_already_exist'));
                return false;
            }
            else {
                this.stickyText(true, 'error', 'Error', this.props.t('MaterialType_StickyMsg.Error_while_updating'));
                this.setState({
                    visible: false,
                })
            }
            setTimeout(() => {
                this.componentDidMount();
            }, 2000);
            
        }
    }
    async DeleteOnSelectShow(record: any) {
         
        this.setState({
            MTypeID: record.MTypeID,
            DeleteConfirmationShow: true,
            DeleteMessage:this.props.t('MaterialType_StickyMsg.Are_you_sure_you_want_to_delete_material_type')
        })
    }
    DeleteOnSelect = async (deleteconfirmation: boolean) => {
        this.setState({ DeleteConfirmationShow: false,sticky_show: false })
        if (deleteconfirmation) {
            let DeleteMaterialTypeStoreEntityObject: DeleteMaterialTypeStoreEntityObject = {
                mtypeID: this.state.MTypeID
            }
            const res: any = await this.MaterialTypeServiceObj.DeleteMaterialTypeService(DeleteMaterialTypeStoreEntityObject)
            if (res.status === 200) {
                var getData = JSON.parse(res.data.result);
                if (getData === 2) {
                    this.stickyText(true, 'success', 'Success', this.props.t('MaterialType_StickyMsg.Material_Type_successfully_deleted'));
                }
                else if (getData === 1) {
                    this.stickyText(true, 'error', 'Error', this.props.t('MaterialType_StickyMsg.Could_not_delete_as_Item_is_mapped_with_this_Material_Type'));
                    return false;
                }
                setTimeout(() => {
                    this.componentDidMount();
                }, 2000);
            }
        }
    }
    TenantAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ MT_TenantID: 0, MT_TenantName: '', dropdownData: [], sticky_show: false })
        }
        let TenantDropdownEntityObject: any = {
            prefix: prefix,
            accountID: this.UserInfo.AccountID,
            userid: this.UserInfo.UserID,
            tenantID: this.UserInfo.TenantID
        }
        const res: any = await this.CommonAutoCompleteServicesObj.getTenantDropdown_Account_User_Tenant_Service(TenantDropdownEntityObject);
        const getData = JSON.parse(res.data.result)
        const tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].TenantID, value: getData[i].TenantName })
            }
        }
        this.setState({ dropdownData: tempData })
    }
    onSelectTenant = (data: IKeyValueData[]) => {
        this.setState({ MT_TenantID: data[0].key, MT_TenantName: data[0].value, dropdownData:[], sticky_show:false })
    }
     componentDidMount = async () => {
        document.title = "FalconWMS - Material Type";
        this.setState({ MaterialTypeListdata: [], FilterData: [] })
        let getMaterialTypeListEntityObject: any = {
            accountID_New: this.UserInfo.AccountID,
            userID: this.UserInfo.UserID,
            tenantID_New: this.UserInfo.TenantID,
        }
        const getData: any = await CreateMaterialStore.GetMaterialTypeList(getMaterialTypeListEntityObject);
        this.setState({ MaterialTypeListdata: getData, FilterData: getData,sticky_show: false })
        var WarehousesLength = this.UserInfo.Warehouses
        if (WarehousesLength === undefined || WarehousesLength === null || WarehousesLength.length === 0) {
            this.setState({ WarehouseCondition: true,sticky_show: false })
        }
        else {
            this.setState({ WarehouseCondition: false,sticky_show: false })
        }
    }
    public handleChange = (e: any) => {
        var input = e.target.value.replace(/  +/g, ' ');
        if (input === ' ') {
            input = '';
        }
        if (e.target.name === "MT_MType") {
            const re = /^[A-Za-z0-9 ]+$/ig;
            if (input === "" || (re.test(input))) {
                this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
            }
        }
        else {
            this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
        }
    }
    clearpop = () => {
        this.setState({
            MT_MType: '',
            MT_Description: '',
            MT_TenantName: '',
            MT_TenantID: 0,
            visible: true,
            sticky_show: false
        })
    }
    public handleChange1 = (e: any) => {
        let searchInput = e.target.value;
        let { MaterialTypeListdata } = this.state;
        let filteredData = MaterialTypeListdata.filter((value: any) => {
            return (
                (value?.TenantName?.toLowerCase() ?? '').includes(searchInput?.toLowerCase()) ||
                (value?.MType?.toLowerCase() ?? '').includes(searchInput?.toLowerCase()) ||
                (value?.Description?.toString().toLowerCase() ?? '').includes(searchInput?.toLowerCase()) 
            );
        });
        this.setState({ ...this.state, [e.target.name]: e.target.value, FilterData: filteredData, sticky_show: false});
        this.forceUpdate()
    }
    public render() {
        const { MaterialTypeList } = CreateMaterialStore;
        const { FilterData } = this.state;
        const { visible } = this.state;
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
                                        sendData={this.DeleteOnSelect}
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
                                        sendData={this.getDatafromChild}
                                        key={this.state.sticky_title}
                                    />
                                    :
                                    <></>
                            }
                        </>
                        <Card>
                        <Row >
                            <Col className="gutter-row" span={15}></Col>
                            
                                <Col className="gutter-row " span={6}>
                                    <div className="divFlex">
                                        <input type="text" required
                                            name="searchText"
                                            onChange={this.handleChange1}
                                            value={this.state.searchText}
                                            autoComplete="off"
                                        />
                                        <label>{this.props.t('CycleCountList.Search')}</label>
                                    </div>
                                </Col>
                            {/* <Col className="gutter-row button-alignment" span={3}>
                                <Button onClick={() => this.showModal(0)}>{this.props.t('MaterialType.Add')} <PlusOutlined /></Button>
                            </Col> */}
                        </Row>
                        <Row>
                            <Col span={24}>
                                <Table
                                    rowKey="UniqueID"
                                    columns={this.columns}
                                    dataSource={FilterData}
                                    pagination={{
                                        pageSizeOptions: pageSizeOptions,
                                        showSizeChanger: true,
                                        defaultPageSize: 25,
                                        hideOnSinglePage: FilterData !== undefined ? FilterData.length <= 25 ? true : false : true
                                    }}
                                />
                            </Col>
                        </Row>
                        </Card>
                    </div>
                </Content>
                <Modal
                    visible={visible}
                    title={this.props.t('MaterialType.Material_Type_Details')}
                    onOk={this.handleOk}
                    onCancel={this.handleCancel}
                    footer={[
                        <Button key="Close" onClick={this.handleOk}>
                            {this.props.t('MaterialType.Close')}<CloseOutlined/>
                        </Button>,
                        <Button key="Clear" onClick={this.clearpop}>
                            {this.props.t('MaterialType.Clear')} <ClearOutlined/>
                        </Button>,
                        <Button onClick={() => this.saveandupdate()}>
                            {this.props.t('MaterialType.Save')} <SaveOutlined/>
                        </Button>
                    ]}
                >
                    <Row gutter={24}>
                        <Col className="gutter-row" span={24} >
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.dropdownData}
                                    onValueSelect={this.onSelectTenant}
                                    AutocompleteOnChange={this.TenantAutoComplete}
                                    PrefixMinLenght={0}
                                    key={this.state.MT_TenantName}
                                    label={this.props.t('MaterialType.Tenant')}
                                    defaultValue={this.state.MT_TenantName} /><SearchOutlined className="Icon_Align" />
                                <span className="required-label"></span>
                            </div>
                        </Col>
                    </Row>
                    <Row gutter={24}>
                        <Col className="gutter-row" span={24} >
                            <div className="divFlex">
                                <input type="text" required autoComplete="off"
                                    value={this.state.MT_MType}
                                    onChange={this.handleChange}
                                    maxLength={50}
                                    name="MT_MType" />
                                <label>{this.props.t('MaterialType.Material_Type')}</label>
                                <span className="required-label"></span>
                            </div>
                        </Col>
                    </Row>
                    <Row gutter={24}>
                        <Col className="gutter-row" span={24} >
                            <div className="divFlex">
                                <input type="text" required autoComplete="off"
                                    value={this.state.MT_Description}
                                    onChange={this.handleChange}
                                    maxLength={200}
                                    name="MT_Description" />
                                <label>{this.props.t('MaterialType.Description')}</label>
                            </div>
                        </Col>
                    </Row>
                </Modal>
            </div>
        )
    }
}
export default withTranslation()(MaterialType);

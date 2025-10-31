import { MouseEventHandler } from 'react'
import { Row, Col, Button, Tooltip, Modal, Input, Card } from 'antd';
import { PlusOutlined, SearchOutlined, EditOutlined, DeleteOutlined,ClearOutlined,SaveOutlined,CloseOutlined } from '@ant-design/icons';
import { Layout, Table } from 'antd';
import React from 'react';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { IKeyValueData } from '../../TPL/AccountList/AccountListUtils';
import { Adminstration } from '../../../common/Services/AdminstrationAutoComplete/AdministrationAutoComplete';
import { observer } from 'mobx-react';
import { MGroupServiceStoreCreation } from './MGroupMasterStore.store';
import { MGroupService } from './MGroupMasterService.service';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import StickyText from '../../../common/StickyText/StickyText';
import DeleteConfirmationComponent from '../../../common/DeleteConfirmationComponent/DeleteConfirmationComponent';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { TenantDropdownEntityObject } from './../MaterialType/MaterialTypeUtils'
import {
    IMGroupMaster,
    DeleteGroupMasterEntityObject,
    SaveMGroupMasterDataEntityObject,
    GetMGroupMasterDataEntityObject
} from './MGroupMasterUtils';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
const { Content } = Layout;

@observer
class MGroupMaster extends React.Component<any, IMGroupMaster> {
    columns: any = [];
    dropdownData: any = [];
    DropdownServiceobj: Adminstration;
    AutocompleteServiceobj: CommonAutoCompleteServices;
    MGroupMasterServiceobj: MGroupService;
    UserInfo: UserInfoEntity;
    handleOk: () => void;
    handleCancel: MouseEventHandler<HTMLElement> | undefined;
    constructor(props: any) {
        super(props);
        this.handleChange = this.handleChange.bind(this);
        this.DropdownServiceobj = new Adminstration();
        this.MGroupMasterServiceobj = new MGroupService();
        this.AutocompleteServiceobj = new CommonAutoCompleteServices();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            loading: false,
            visible: false,
            dropdownData: [],
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            TenantID: 0,
            TenantName: '',
            MG_MGroupID: 0,
            MG_MaterialGroup: '',
            MG_MaterialGroupDesc: '',
            MG_TenantID: 0,
            MG_TenantName: '',
            DeleteMessage: '',
            DeleteMessageTitle: '',
            DeleteConfirmationShow: false,
            MGroupID: 0,
            WarehouseCondition: false,
            MaterialGroupListdata:[],
            FilterData:[],
            searchText:""
        }
        this.columns = [
            { title: <div style={{textAlign:"left"}}>  {this.props.t('MGroupMaster.S_No')}</div>, dataIndex: 'SNo', align: 'center', width:80, render: (text: any, record: any, index: any) => `${index + 1}` },
            { title:  `${this.props.t('MGroupMaster.Tenant')}`, dataIndex: 'TenantName' },
            {
                title:  `${this.props.t('MGroupMaster.Material_Group')}`, dataIndex: 'MaterialGroup',
             },
            { title:  `${this.props.t('MGroupMaster.Description')}`, dataIndex: 'MaterialGroupDesc' },
            // {
            //     title:  `${this.props.t('MGroupMaster.Edit')}`,
            //     dataIndex: 'Action',align:'center',
            //     render: (text: any, record: any, index: any) =>
            //         <span >
            //             <Tooltip placement="left" title= {this.props.t('MGroupMaster.Edit')}>
            //                 <EditOutlined onClick={(event) => this.showModal(record)} />
            //             </Tooltip>
            //         </span>
            // },
            // {
            //     title:  `${this.props.t('MGroupMaster.Delete')}`,
            //     dataIndex: '',align:'center',
            //     render: (text: any, record: any, index: any) =>
            //         <span >
            //             <Tooltip placement="left" title={this.props.t('MGroupMaster.Delete')}>
            //                 <DeleteOutlined onClick={(event) => this.DeleteMgroupInputModelShow(record)} />
            //             </Tooltip>
            //         </span>
            // },
        ];

        this.handleOk = () => {
            setTimeout(() => {
                this.setState({ loading: false, visible: false, sticky_show: false });
            }, 3000);
        };
        this.handleCancel = () => {
            this.setState({ visible: false, sticky_show: false });
        };
    }

    showModal(record: any): void {
        // 
        //console.log(record)
        if (record.MGroupID) {
            this.setState({
                MG_MGroupID: record.MGroupID,
                MG_MaterialGroup: record.MaterialGroup,
                MG_MaterialGroupDesc: record.MaterialGroupDesc,
                MG_TenantID: record.TenantID,
                MG_TenantName: record.TenantName,
                visible: true,
                sticky_show: false
            })
        }
        else {
            this.setState({
                MG_MGroupID: 0,
                MG_MaterialGroup: '',
                MG_MaterialGroupDesc: '',
                MG_TenantID: 0,
                MG_TenantName: '',
                visible: true,
                sticky_show: false
            })

        }
    }
    TenantAutoComplete = async (prefix: string) => {
        // 
        if (prefix === '') {
            this.setState({ MG_TenantID: 0, MG_TenantName: '', dropdownData: [], sticky_show: false })
        }
        let TenantDropdownEntityObject: any = {
            prefix: prefix,
            accountID: this.UserInfo.AccountID,
            userid: this.UserInfo.UserID,
            tenantID: this.UserInfo.TenantID
        }
        const res: any = await this.AutocompleteServiceobj.getTenantDropdown_Account_User_Tenant_Service(TenantDropdownEntityObject);
        const getData = JSON.parse(res.data.result)
        const tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].TenantID, value: getData[i].TenantName })
            }
        }
        this.setState({ dropdownData: tempData, sticky_show: false  })
    }
    onSelectMGroupType = (data: IKeyValueData[]) => {
        this.setState({ MG_TenantID: data[0].key, MG_TenantName: data[0].value, dropdownData:[], sticky_show:false })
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
    async saveUpateInfo() {
         
        if (this.state.MG_TenantID === undefined || this.state.MG_TenantID === null || this.state.MG_TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('MGroupMaster_StickyMsg.Please_select_tenant'));
            return false;
        }
        if (this.state.MG_MaterialGroup === undefined || this.state.MG_MaterialGroup === null || this.state.MG_MaterialGroup === '') {
            this.stickyText(true, 'warning', 'Warning', this.props.t('MGroupMaster_StickyMsg.Please_enter_Material_Group_Code'));
            return false;
        }
        if (this.state.MG_MaterialGroupDesc === undefined || this.state.MG_MaterialGroupDesc === null || this.state.MG_MaterialGroupDesc === '') {
            this.stickyText(true, 'warning', 'Warning', this.props.t('MGroupMaster_StickyMsg.Please_enter_Material_Group_Description'));
            return false;
        }
        let SaveMGroupMasterDataEntityObject: SaveMGroupMasterDataEntityObject = {
            mGroupID: this.state.MG_MGroupID,
            materialGroup: this.state.MG_MaterialGroup.trim(),
            materialGroupDesc: this.state.MG_MaterialGroupDesc.trim(),
            tenantID: this.state.MG_TenantID,
            userID: this.UserInfo.UserID,
        }
        const res: any = await this.MGroupMasterServiceobj.saveandupdateGroupMasterData(SaveMGroupMasterDataEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            if (getData === 1) {
                this.stickyText(true, 'success', 'success', this.props.t('MGroupMaster_StickyMsg.Material_Group_successfully_saved'));
                this.setState({ visible: false })
                setTimeout(() => {
                    this.componentDidMount();
                }, 2000);
            }
            else if (getData === 2) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('MGroupMaster_StickyMsg.Cannot_update_as_Material_Group_is_mapped_to_an_item'));
            }
            else if (getData === 3) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('MGroupMaster_StickyMsg.Material_Group_Code_is_already_exists'));
            }
            else if (getData === 4) {
                this.stickyText(true, 'success', 'Success', this.props.t('MGroupMaster_StickyMsg.Material_Group_successfully_updated'));
                this.setState({ visible: false })
                setTimeout(() => {
                    this.componentDidMount();
                }, 2000);
            }
            else {
                this.stickyText(true, 'warning', 'Warning', "Error While Creation");
            }
        }
    }
    async DeleteMgroupInputModelShow(record: any) {
         
        this.setState({
            MGroupID: record.MGroupID,
            DeleteConfirmationShow: true,
            DeleteMessage: this.props.t('MGroupMaster_StickyMsg.Are_you_sure_you_want_to_delete_material_group'),
            sticky_show: false
        })
    }
    DeleteMgroupInputModel = async (deleteconfirmation: boolean) => {
        this.setState({ DeleteConfirmationShow: false })
        if (deleteconfirmation) {
            let DeleteGroupMasterEntityObject: DeleteGroupMasterEntityObject = {
                mGroupID: this.state.MGroupID
            }
            const res: any = await this.MGroupMasterServiceobj.DeleteGroupMasterData(DeleteGroupMasterEntityObject);
            if (res.status === 200) {
                var getData = JSON.parse(res.data.result);
                if (getData === 1) {
                    this.stickyText(true, 'error', 'error', this.props.t('MGroupMaster_StickyMsg.Could_not_delete_as_Item_is_mapped_with_this_Material_Group'));
                }
                else if (getData === 2) {
                    this.stickyText(true, 'success', 'Success', this.props.t('MGroupMaster_StickyMsg.Material_Group_successfully_deleted'));
                    setTimeout(() => {
                        this.componentDidMount();
                    }, 2000);
                }
            }
        }
    }

     componentDidMount = async () =>  {
        this.setState({ sticky_show: false })
        document.title = "FalconWMS - Material Group";
        this.setState({ MaterialGroupListdata: [], FilterData: [] })
        let GetMGroupMasterDataEntityObject: any = {
            accountID: this.UserInfo.AccountID,
            userID: this.UserInfo.UserID,
            tenantID: this.UserInfo.TenantID
        }
         const getData: any = await MGroupServiceStoreCreation.GetMGroupMasterDataStore(GetMGroupMasterDataEntityObject)
        this.setState({ MaterialGroupListdata: getData, FilterData: getData,sticky_show: false })
        var WarehousesLength = this.UserInfo.Warehouses
        if (WarehousesLength === undefined || WarehousesLength === null || WarehousesLength.length === 0) {
            this.setState({ WarehouseCondition: true })
        }
        else {
            this.setState({ WarehouseCondition: false })
        }
    }
    public handleChange = (e: any) => {
        var input = e.target.value.replace(/  +/g, ' ');
        if (input === ' ') {
            input = '';
        }
        if (e.target.name === "MG_MaterialGroup") {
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
            MG_MaterialGroup: '',
            MG_MaterialGroupDesc: '',
            MG_TenantName: '',
            MG_TenantID: 0,
            visible: true,
            sticky_show: false
        })
    }
    public handleChange1 = (e: any) => {
        let searchInput = e.target.value;
        let { MaterialGroupListdata } = this.state;
        let filteredData = MaterialGroupListdata.filter((value: any) => {
            return (
                value?.TenantName?.toLowerCase()?.includes(searchInput.toLowerCase()) ||
                value?.MaterialGroup?.toLowerCase()?.includes(searchInput.toLowerCase()) ||
                value?.MaterialGroupDesc?.toString()?.toLowerCase()?.includes(searchInput.toLowerCase())
            );
        });
        this.setState({ ...this.state, [e.target.name]: e.target.value, FilterData: filteredData, sticky_show: false });
        this.forceUpdate()
    }
    public render() {
        const { visible } = this.state;
        const { FilterData } = this.state;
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
                                        sendData={this.DeleteMgroupInputModel}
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
                                <Button onClick={() => this.showModal(0)}> {this.props.t('MGroupMaster.Add')} <PlusOutlined /></Button>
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
                                {/* <Table columns={this.columns} dataSource={MGroupMastereData} onChange={onChange} pagination={{defaultPageSize: 10, hideOnSinglePage: true}}/> */}
                            </Col>
                        </Row>
                        </Card>
                    </div>
                </Content>
                <Modal
                    visible={visible}
                    title={this.props.t('MGroupMaster.Material_Group_Details')}
                    onOk={this.handleOk}
                    onCancel={this.handleCancel}
                    footer={[
                        <Button key="back" onClick={this.handleCancel}>
                            {this.props.t('MGroupMaster.Close')}<CloseOutlined/>
                        </Button>,
                        <Button key="Clear" onClick={this.clearpop}>
                            {this.props.t('MGroupMaster.Clear')} <ClearOutlined/>
                        </Button>,
                        <Button onClick={() => this.saveUpateInfo()}>
                            {this.props.t('MGroupMaster.Save')} <SaveOutlined/>
                        </Button>
                    ]}
                >
                    <Row gutter={24}>
                        <Col className="gutter-row" span={24} >
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.dropdownData}
                                    onValueSelect={this.onSelectMGroupType}
                                    AutocompleteOnChange={this.TenantAutoComplete}
                                    PrefixMinLenght={0}
                                    key={this.state.MG_TenantName}
                                    defaultValue={this.state.MG_TenantName}
                                    label={this.props.t('MGroupMaster.Tenant')}
                                /><SearchOutlined className="Icon_Align" />
                                <span className="required-label"></span>
                            </div>
                        </Col>
                    </Row>
                    <Row gutter={24}>
                        <Col className="gutter-row" span={24} >
                            <div className="divFlex">
                                <input type="text" required
                                    autoComplete="off"
                                    value={this.state.MG_MaterialGroup}
                                    maxLength={50}
                                    name="MG_MaterialGroup"
                                    onChange={this.handleChange}
                                />
                                <label>{this.props.t('MGroupMaster.Material_Group')}</label>
                                <span className="required-label"></span>
                            </div>
                        </Col>
                    </Row>
                    <Row gutter={24}>
                        <Col className="gutter-row" span={24} >
                            <div className="divFlex">
                                <input type="text" required
                                    autoComplete="off"
                                    value={this.state.MG_MaterialGroupDesc}
                                    maxLength={150}
                                    name="MG_MaterialGroupDesc"
                                    onChange={this.handleChange}
                                />
                                <label>{this.props.t('MGroupMaster.Description')}</label>
                                <span className="required-label"></span>
                            </div>
                        </Col>
                    </Row>
                </Modal>
            </div>
        )
    }
}
export default withTranslation()(MGroupMaster);
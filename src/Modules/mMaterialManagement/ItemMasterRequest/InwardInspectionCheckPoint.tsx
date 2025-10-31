import 'antd/dist/antd.css';
import { Layout, Row, Col, Button, Table, Modal, Checkbox, Tooltip } from 'antd';
import { PlusOutlined, SearchOutlined, EditOutlined, DeleteOutlined ,ClearOutlined,CloseOutlined,SaveOutlined} from '@ant-design/icons';
import { observer } from 'mobx-react';
import React, { MouseEventHandler } from 'react';
import { ItemMasterRequestService } from './ItemMasterRequestService.service';
import { MaterialMasterService } from '../MaterialMasterList/MaterialMasterService.service';
import { ItemMasterRequestStoreCreation } from './ItemMasterRequestStore.store';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import StickyText from '../../../common/StickyText/StickyText';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import DeleteConfirmationComponent from '../../../common/DeleteConfirmationComponent/DeleteConfirmationComponent';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
const { Content } = Layout;

interface IKeyValueData {
    key: number,
    value: string
}
interface IState {
    dropdownData: IKeyValueData[],
    selectedKey: number,
    loading: boolean;
    visible: boolean;
    sticky_show: boolean,
    sticky_message: string,
    sticky_type: string,
    sticky_title: string,
    QualityParameterID: number,
    ParameterName: string,
    MaterialMaster_QualityParameterID: number,
    MaterialMasterID: number,
    TenantID: number,
    IsRequired: number,
    Cratedby: number,
    MinTolerance: number,
    MaxTolerance: number,
    DeleteConfirmationShow: boolean,
    DeleteMessage: string,
    DeleteMessageTitle: string,

}
interface DeleteQCEntityObject {
    TenantID: number,
    MaterialMasterID: number,
    MaterialMaster_QualityParameterID: number,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,
}
@observer
class InwardInspectionCheckPoint extends React.Component<any, IState> {
    MaterialMasterListObj: MaterialMasterService;
    ItemMasterRequestServiceObj: ItemMasterRequestService;
    InwardInspectionCheckpointColumns: any = [];
    UserInfo: UserInfoEntity;
    handleOk: () => void;
    handleCancel: MouseEventHandler<HTMLElement> | undefined;
    constructor(props: any) {
        super(props);
        this.MaterialMasterListObj = new MaterialMasterService();
        this.ItemMasterRequestServiceObj = new ItemMasterRequestService();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            dropdownData: [],
            selectedKey: 0,
            loading: false,
            visible: false,
            sticky_show: false,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',
            QualityParameterID: 0,
            ParameterName: '',
            MaterialMaster_QualityParameterID: 0,
            MaterialMasterID: 0,
            TenantID: 0,
            IsRequired: 1,
            Cratedby: 0,
            MinTolerance: 0,
            MaxTolerance: 0,
            DeleteConfirmationShow: false,
            DeleteMessage: "",
            DeleteMessageTitle: '',
        }

        this.InwardInspectionCheckpointColumns = [
            { title: `${this.props.t('EditItemMasterRequest.Checkpoint')}`, dataIndex: 'ParameterName', },
            { title: `${this.props.t('EditItemMasterRequest.Min_Threshold')}`, dataIndex: 'MinTolerance', align: 'right' },
            { title: `${this.props.t('EditItemMasterRequest.Max_Threshold')}`, dataIndex: 'MaxTolerance', align: 'right' },
            { title: "ID", dataIndex: 'MaterialMaster_QualityParameterID', className: "display_none" },
            {
                title: "Is Required", dataIndex: 'IsRequired',
                render: (text: any, record: any, index: any) =>
                    <span >
                        {text === true ? `${this.props.t('EditItemMasterRequest.Yes')}` : `${this.props.t('EditItemMasterRequest.No')}`}
                    </span>
            },
           
            {
                title: `${this.props.t('EditItemMasterRequest.Delete')}`,
                dataIndex: '',
                textAlign: 'center',
                render: (text: any, record: any, index: any) =>
                    <span onClick={(event) => this.DeleteQCshow(record)}>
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
                    <span onClick={(event) => this.showModal(record)} ><Tooltip placement="left" title={this.props.t('EditItemMasterRequest.Edit')}>
                        <EditOutlined />
                    </Tooltip>
                    </span>
            },
        ];
        this.handleOk = () => {
            setTimeout(() => {
                this.setState({ loading: false, visible: false });
            }, 3000);
        };
        this.handleCancel = () => {
            // 
            this.setState({
                QualityParameterID: 0,
                ParameterName: '',
                MaterialMaster_QualityParameterID: 0,
                MaterialMasterID: 0,
                IsRequired: 1,
                MinTolerance: 0,
                MaxTolerance: 0,
                visible: false,
                sticky_show: false
            });
        };
    }
    showModal = (record: any) => {
         
        if (record.MaterialMaster_QualityParameterID) {
            var IsRequired = 0;
            if (record.IsRequired === true) {
                IsRequired = 1
            }
            else {
                IsRequired = 0
            }
            this.setState({
                ...record,
                IsRequired: IsRequired,
                visible: true,
                sticky_show: false
            })
        } else {
            this.setState({
                QualityParameterID: 0,
                ParameterName: '',
                MaterialMaster_QualityParameterID: 0,
                MaterialMasterID: 0,
                IsRequired: 1,
                MinTolerance: 0,
                MaxTolerance: 0,
                visible: true
            })
        }
    };
    ParametersAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ QualityParameterID: 0, ParameterName: "", dropdownData: [] })
        }
        let ParametersServiceEntityObject = {
            accountID: this.UserInfo.AccountID,
      tenantID: this.UserInfo.TenantID
        }
        const res: any = await this.ItemMasterRequestServiceObj.getMaterialParameterAutoCompleteService(ParametersServiceEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var tempData = [];
            if (getData.Table9.length) {
                for (var i = 0; i < getData.Table9.length; i++) {
                    tempData.push({ key: getData.Table9[i].QualityParameterID, value: getData.Table9[i].ParameterName })
                }
                this.setState({ dropdownData: tempData });
            }
            else {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.No_Data_Found'));
            }
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        }
    }
    onSelectParameters = (data: IKeyValueData[]) => {
        this.setState({ QualityParameterID: data[0].key, ParameterName: data[0].value , dropdownData:[], sticky_show: false})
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
    async IsRequiredCheck(e: any) {
         
        if (e.target.checked) {
            this.setState({ IsRequired: 1 })
        }
        else {
            this.setState({ IsRequired: 0 })
        }
    }
    async SaveUpdateQCDetails() {
         
        if (this.state.QualityParameterID === 0 || this.state.QualityParameterID === undefined || this.state.QualityParameterID === null) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.Please_Select_Parameter_Name'));
            return false;
        }
        if (this.state.MinTolerance === 0 || this.state.MinTolerance === undefined || this.state.MinTolerance === null || this.state.MinTolerance < 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.Please_Enter_Min_Threshold'));
            return false;
        }
        if (this.state.MaxTolerance === 0 || this.state.MaxTolerance === undefined || this.state.MaxTolerance === null) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.Please_Enter_Max_Threshold'));
            return false;
        }
        if (this.state.MinTolerance > this.state.MaxTolerance) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.Min_Threshold_should_be_less_than_the_Max_Threshold'));
            return false;
        }
        let SaveUpdateQCEntityObject = {
            MaterialMaster_QualityParameterID: this.state.MaterialMaster_QualityParameterID,
            QualityParameterID: this.state.QualityParameterID,
            MaterialMasterID: this.props.MMID,
            TenantID: this.state.TenantID,
            IsRequired: this.state.IsRequired,
            Cratedby: this.UserInfo.UserID,
            MinTolerance: this.state.MinTolerance,
            MaxTolerance: this.state.MaxTolerance,
            LoginAccountId: this.UserInfo.AccountID,
            LoginUserId: this.UserInfo.UserID,
            LoginTanentId: this.UserInfo.TenantID
        }
        const res: any = await this.ItemMasterRequestServiceObj.SaveUpdateQCService(SaveUpdateQCEntityObject);
        var getData = JSON.parse(res.data.entityObject.result);
        var ID = getData[0].N;
        if (res.status === 200) {
            if (ID === 1) {
                this.stickyText(true, 'success', 'Success', this.props.t('EditItemMasterRequest_StickyMsg.Succesfully_Created'));
                this.ReloadFunction();
            }
            else if (ID === 2) {
                this.stickyText(true, 'success', 'Success', this.props.t('EditItemMasterRequest_StickyMsg.Succesfully_Updated'));
                this.ReloadFunction();
            }
            else if (ID === 3) {
                this.stickyText(true, 'error', 'Error', this.props.t('EditItemMasterRequest_StickyMsg.Cannot_Edit_as_QC_is_configure_in_PO'));
            }
            else {
                this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
            }
            this.setState({ visible: false });
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        }
    }
    async DeleteQCshow(record: any) {
         
        this.setState({
            MaterialMaster_QualityParameterID: record.MaterialMaster_QualityParameterID,
            DeleteConfirmationShow: true,
            DeleteMessage: this.props.t('EditItemMasterRequest_StickyMsg.Are_you_sure_you_want_to_delete_inward_inspection_checkpoint'),
            sticky_show: false
        })
    }
    DeleteQC = async (deleteconfirmation: boolean) => {
        this.setState({ DeleteConfirmationShow: false })
        if (deleteconfirmation) {
            let DeleteQCEntityObject: DeleteQCEntityObject = {
                TenantID: this.state.TenantID,
                MaterialMasterID: this.props.MMID,
                MaterialMaster_QualityParameterID: this.state.MaterialMaster_QualityParameterID,
                LoginAccountId: this.UserInfo.AccountID,
                LoginUserId: this.UserInfo.UserID,
                LoginTanentId: this.UserInfo.TenantID
            }
            // const res: any = await this.ItemMasterRequestServiceObj.DeleteQCService(DeleteQCEntityObject);
            // // 1 - c
            // var getData = JSON.parse(res.data.entityObject.result);
            // var ID = getData[0].N;
            // if (res.status === 200) {

            //     if (ID === 1) {
            //         this.stickyText(true, 'error', 'Error',   `${this.props.t('EditItemMasterRequest_StickyMsg.Cannot_Edit_as_Uom_is_configure_in_PO')}`);
            //         //this.ReloadFunction();
            //     }
            //     else if (ID === 2) {
            //         this.stickyText(true, 'success', 'Success',  `${this.props.t('EditItemMasterRequest_StickyMsg.Succesfully_Deleted')}`);
            //         this.ReloadFunction();
            //     }
            //     else {
            //         this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
            //     }
            //     this.setState({ visible: false });
            // }
            // else {
            //     this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
            // }
        }
    }
    clearpop = () => {
        this.setState({
            QualityParameterID: 0,
            ParameterName: '',
            MaterialMaster_QualityParameterID: 0,
            MaterialMasterID: 0,
            IsRequired: 1,
            MinTolerance: 0,
            MaxTolerance: 0,
            visible: true
        })
    }
    public handleChange = (e: any) => {
         
        if (e.target.name === "MinTolerance") {
            const re = /^[0-9]*$/;
            if (e.target.value === "" || re.test(e.target.value)) {
                var value = e.target.value;
                if (value === "") {
                    value = 0
                }
                else {
                    value = parseInt(value);
                }
                if (value < 0) {
                    this.stickyText(true, 'error', 'Error', this.props.t('EditItemMasterRequest_StickyMsg.Please_Enter_Greater_than_0_in_Min_Threshold'));
                    return false;
                }
                else {
                    this.setState({ ...this.state, [e.target.name]: value, sticky_show: false });
                }
            }
        }
        else if (e.target.name === "MaxTolerance") {
            const re = /^[0-9]*$/;
            if (e.target.value === "" || re.test(e.target.value)) {
                var value1 = e.target.value;
                if (value1 === "") {
                    value1 = 0
                }
                else {
                    value1 = parseInt(value1);
                }
                if (value1 < 0) {
                    this.stickyText(true, 'error', 'Error', this.props.t('EditItemMasterRequest_StickyMsg.Min_Stock_Value_Should_be_less_than_Max_Stock_Value'));
                    return false;
                }
                else {
                    this.setState({ ...this.state, [e.target.name]: value1, sticky_show: false });
                }
            }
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
        ItemMasterRequestStoreCreation.getPageLoadDataStore(ItemMasterRequestEntityObject);

        setTimeout(() => {
            this.componentDidMount()
        }, 1000);
    }
    componentDidMount = async () => {
         
        ItemMasterRequestStoreCreation.getInwardInspectionStore();
        const res: any = await ItemMasterRequestStoreCreation.getBasicMaterialStore();
        this.setState({ TenantID: res[0].TenantID, sticky_show:false })
    }
    public render() {
         
        const { t } = this.props;
        const { visible } = this.state;
        const { InwardInspectionList } = ItemMasterRequestStoreCreation
        return (
            <div>
                <>
                    {
                        this.state.DeleteConfirmationShow ?
                            <DeleteConfirmationComponent
                                display={this.state.DeleteConfirmationShow}
                                DeleteMessageTitle={this.state.DeleteMessageTitle}
                                DeleteMessage={this.state.DeleteMessage}
                                sendData={this.DeleteQC}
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
                <Content>
                    <div>
                        <Row gutter={16}>
                            <Col className="gutter-row" span={18}>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="btn__align">
                                    <Button onClick={this.showModal}>{t('EditItemMasterRequest.Add_QC_Parameters')}<PlusOutlined /></Button>
                                </div>
                            </Col>
                        </Row>
                        <Row>
                            <Col span={24}>
                                <Table
                                    rowKey="MaterialMaster_QualityParameterID"
                                    columns={this.InwardInspectionCheckpointColumns}
                                    dataSource={InwardInspectionList}
                                    pagination={{
                                        pageSizeOptions: pageSizeOptions,
                                        showSizeChanger: true,
                                        defaultPageSize: 25,
                                        hideOnSinglePage: InwardInspectionList !== undefined ? InwardInspectionList.length <= 25 ? true : false : true
                                    }}
                                />
                            </Col>
                        </Row>
                    </div>
                </Content>
                <Modal
                    visible={visible}
                    title="Add QC Parameter"
                    onOk={this.handleOk}
                    onCancel={this.handleCancel}
                    footer={[
                        <Button key="back" onClick={this.handleCancel}>
                            {t('EditItemMasterRequest.Close')}<CloseOutlined/>
                        </Button>,
                        <Button key="Clear" onClick={this.clearpop}>
                            {t('EditItemMasterRequest.Clear')} <ClearOutlined/>
                        </Button>,
                        <Button key="Save" onClick={() => this.SaveUpdateQCDetails()}>
                            {t('EditItemMasterRequest.Save')}<SaveOutlined/>
                        </Button>
                    ]}
                >
                    <Row gutter={16}>
                        <Col className="gutter-row" span={12} >
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.dropdownData}
                                    defaultValue={this.state.ParameterName}
                                    onValueSelect={this.onSelectParameters}
                                    AutocompleteOnChange={this.ParametersAutoComplete}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.ParameterName}
                                    label={t('EditItemMasterRequest.Parameter_Name')}
                                />
                                <SearchOutlined className="Icon_Align" />
                                <span className="required-label"></span>
                            </div>
                        </Col>
                        <Col className="gutter-row" span={12} >
                            <div className="divFlex">
                                <input type="text" required autoComplete="off"
                                    name="MinTolerance"
                                    maxLength={5}
                                    value={this.state.MinTolerance === 0 ? '' : this.state.MinTolerance}
                                    onChange={this.handleChange}
                                />
                                <label>{t('EditItemMasterRequest.Min_Threshold')}</label>
                                <span className="required-label"></span>
                            </div>
                        </Col>
                    </Row>
                    <Row gutter={16}>
                        <Col className="gutter-row" span={12} >
                            <div className="divFlex">
                                <input type="text" required autoComplete="off"
                                    name="MaxTolerance"
                                    maxLength={5}
                                    value={this.state.MaxTolerance === 0 ? '' : this.state.MaxTolerance}
                                    onChange={this.handleChange}
                                />
                                <label>{t('EditItemMasterRequest.Max_Threshold')}</label>
                                <span className="required-label"></span>
                            </div>
                        </Col>
                        <Col className="gutter-row" span={12} >
                            <Checkbox checked={this.state.IsRequired === 1 ? true : false} onChange={(event) => this.IsRequiredCheck(event)}>{t('EditItemMasterRequest.Required')}</Checkbox>
                        </Col>
                    </Row>
                </Modal>
            </div>
        );
    }
}
export default  withTranslation()(InwardInspectionCheckPoint)
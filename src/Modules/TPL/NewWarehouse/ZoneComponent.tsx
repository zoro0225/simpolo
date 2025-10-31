import { MouseEventHandler } from 'react'
import { NavLink } from "react-router-dom";
import { Table, Row, Col, Button, Tooltip, Modal, Input } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined, ClearOutlined, CloseOutlined, SaveOutlined } from '@ant-design/icons';
import { observer } from 'mobx-react';
import React from 'react';
import { NewWarehouseService } from './NewWarehouseService.service';
import StickyText from '../../../common/StickyText/StickyText';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { IZoneComponent, ZoneListEntityObject, DeleteZoneinfoEntityObject, SaveUpdateZoneinfoEntityObject } from './NewWarehouseUtils'
import { UserInfoEntity } from './../../General/Login/LoginUtils'
import DeleteConfirmationComponent from '../../../common/DeleteConfirmationComponent/DeleteConfirmationComponent';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';

const { TextArea } = Input;
function onChange(pagination: any, filters: any, sorter: any, extra: any) {
    //console.log('params', pagination, filters, sorter, extra);
}


@observer
class ZoneComponent extends React.Component<any, IZoneComponent> {
    WarehouseServiceObj: NewWarehouseService;
    Zone_Creation_Columns: any = [];
    handleOkZone: () => void;
    handleCancelZone: MouseEventHandler<HTMLElement> | undefined;
    columns: any = [];
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.WarehouseServiceObj = new NewWarehouseService();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            ZoneListData: [],
            selectedKey: 0,
            loadingZone: false,
            visibleZone: false,

            Z_IsActive: 0,
            Z_IsDockZone: false,
            Z_LocationZoneCode: '',
            Z_LocationZoneID: 0,
            Z_WareHouseName: this.props.Warehouse,
            Z_WarehouseID: this.props.WarehouseID,
            Z_ZoneDesc: '',

            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            ZoneID: 0,
            WarehouseID: 0,
            DeleteConfirmationShow: false,
            DeleteMessage: '',
            LocationZoneID: 0,
            DeleteMessageTitle: '',
        }
        this.Zone_Creation_Columns = [
            { key: "1", title: `${this.props.t('Warehouse_Creation.Warehouse')}`, dataIndex: 'WareHouseName', },
            { key: "2", title: `${this.props.t('Warehouse_Creation.Zone_Code')}`, dataIndex: 'LocationZoneCode', },
            { key: "3", title: `${this.props.t('Warehouse_Creation.Description')}`, dataIndex: 'ZoneDesc', },
            {
                title: `${this.props.t('Warehouse_Creation.Edit')}`,
                dataIndex: '',
                key: '4',
                render: (text: any, record: any, index: any) =>
                    <>
                        <span onClick={(event) => this.showModalZone(record)}>
                            <Tooltip placement="left" title={this.props.t('Warehouse_Creation.Edit')}>
                                <EditOutlined />
                            </Tooltip>
                        </span>
                    </>
            },
            {
                title: `${this.props.t('Warehouse_Creation.Delete')}`,
                dataIndex: '',
                textAlign: 'center',
                render: (text: any, record: any, index: any) =>
                    <>
                        <span onClick={(event) => this.DeleteZoneShow(record)}>
                            <Tooltip placement="left" title={this.props.t('Warehouse_Creation.Delete')} >
                                <DeleteOutlined />
                            </Tooltip>
                        </span>
                    </>
            },
            {
                render: (text: any, record: any, index: any) =>
                    <span className="AddLocation">
                        <>
                            {
                                record.LocationZoneCode === 'DZ' ?
                                    ""
                                    :
                                    record.IsDockZone === true || record.IsDockZone === null ?
                                        <NavLink className="nav-link " exact to={`${`/MasterData/LocationManager`}/${record.WarehouseID}/${record.LocationZoneID}`}>
                                            <Button>{this.props.t('Warehouse_Creation.Add_Location')} <PlusOutlined /></Button>
                                        </NavLink>
                                        :
                                        ""
                            }
                        </>

                    </span>
            }
        ];
        this.handleOkZone = () => {
            setTimeout(() => {
                this.setState({ loadingZone: false, visibleZone: false, sticky_show: false });
            }, 3000);
        };

        this.handleCancelZone = () => {
            this.setState({
                Z_IsActive: 1,
                Z_IsDockZone: true,
                Z_LocationZoneCode: '',
                Z_LocationZoneID: 0,
                //Z_WareHouseName: this.state.Z_WareHouseName,
                //Z_WarehouseID: this.state.Z_WarehouseID,
                Z_ZoneDesc: '',
                visibleZone: false,
                sticky_show: false
            });
        };
    }
    showModalZone = (record: any) => {
        if (record.LocationZoneID) {
            this.setState({
                Z_IsActive: record.IsActive,
                Z_IsDockZone: record.IsDockZone,
                Z_LocationZoneCode: record.LocationZoneCode,
                Z_LocationZoneID: record.LocationZoneID,
                Z_WareHouseName: record.WareHouseName,
                Z_WarehouseID: record.WarehouseID,
                Z_ZoneDesc: record.ZoneDesc,
                visibleZone: true,
                sticky_show: false
            })
        } else {
            this.setState({
                Z_IsActive: 0,
                Z_IsDockZone: false,
                Z_LocationZoneCode: '',
                Z_LocationZoneID: 0,
                Z_ZoneDesc: '',
                visibleZone: true,
                sticky_show: false
            })
        }
    };
    async SaveUpdateZoneinfo() {
        if (this.state.Z_LocationZoneCode === undefined || this.state.Z_LocationZoneCode === null || this.state.Z_LocationZoneCode === '') {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Zone_StickyMsg.Please_Enter_Zone_Code')}`);
            return false;
        }
        if (this.state.Z_LocationZoneCode.length <= 2 || this.state.Z_LocationZoneCode.length > 4) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Zone_StickyMsg.Zone_Code_should_be_min_3_characters')}`);
            return false;
        }
        if (this.state.Z_ZoneDesc === undefined || this.state.Z_ZoneDesc === null || this.state.Z_ZoneDesc === '') {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Zone_StickyMsg.Please_Enter_Zone_Description')}`);
            return false;
        }
        var ind = this.state.ZoneListData.filter((item:any) =>  ( item.LocationZoneCode === this.state.Z_LocationZoneCode && item.LocationZoneID !== this.state.Z_LocationZoneID))
        if(ind.length > 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Zone_StickyMsg.Zone_Already_Exists')}`);
            return false;
        }
         
        let SaveUpdateZoneinfoEntityObject: any = {
            zoneCode: this.state.Z_LocationZoneCode.trim(),
            zoneDesc: this.state.Z_ZoneDesc.trim(),
            warehouseID: this.state.Z_WarehouseID,
            zoneID: this.state.Z_LocationZoneID
        }
        const res: any = await this.WarehouseServiceObj.SaveUpdateZoneinfo(SaveUpdateZoneinfoEntityObject);
         
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var ID = Number(getData);
            //console.log(ID)
            if (ID === 1) {
                this.setState({ visibleZone: false })
                this.stickyText(true, 'success', 'Success', `${this.props.t('Zone_StickyMsg.Zone_Saved_Successfully')}`);
                this.componentDidMount();
                return false;
            }
            else if (ID === 2) {
                this.setState({ visibleZone: false })
                this.stickyText(true, 'success', 'Success', `${this.props.t('Zone_StickyMsg.Zone_Updated_Successfully')}`);
                this.componentDidMount();
                return false;
            }
            else if (ID === 3) {
                this.setState({ visibleZone: true })
                this.stickyText(true, 'error', 'Error', `${this.props.t('Zone_StickyMsg.Zone_Already_Exists')}`);
                this.componentDidMount();
                return false;
            }
        }
    }
    async DeleteZoneShow(record: any) {

        this.setState({
            LocationZoneID: record.LocationZoneID,
            WarehouseID: record.WarehouseID,
            DeleteConfirmationShow: true,
            sticky_show: false,
            DeleteMessage: `${this.props.t('Zone_StickyMsg.Are_you_sure_you_want_to_delete_zone')}`
        })
    }
    deleteZone = async (deleteconfirmation: boolean) => {
        
        this.setState({ DeleteConfirmationShow: false, sticky_show: false })
        if (deleteconfirmation) {
            let DeleteZoneinfoEntityObject: DeleteZoneinfoEntityObject = {
                ZoneID: this.state.LocationZoneID,
                WarehouseID: this.state.WarehouseID,
                LoginAccountId: this.UserInfo.AccountID,
                LoginUserId: this.UserInfo.UserID,
                LoginTanentId: this.UserInfo.TenantID
            }
            const res: any = await this.WarehouseServiceObj.DeleteZoneinfoService(DeleteZoneinfoEntityObject);
 
            if (res.status === 200) {
                var getData = JSON.parse(res.data.result);
                var ID = Number(getData);
                if (ID === 1) {
                    this.setState({ visibleZone: false })
                    this.stickyText(true, 'success', 'Success', `${this.props.t('Zone_StickyMsg.Zone_Deleted_Successfully')}`);
                    this.componentDidMount();
                    return false;
                }
                else {
                    this.setState({ visibleZone: false })
                    this.stickyText(true, 'error', 'Error', `${this.props.t('Zone_StickyMsg.Could_not_Delete_since_ISDockzone_location_is_mapped')}`);
                    this.componentDidMount();
                    return false;
                }
            }
        }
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
    async componentDidMount() {
        let ZoneListEntityObject: any = {
            AccountID: this.props.AccountID,
            WarehouseID: this.props.WarehouseID
        }
        const res: any = await this.WarehouseServiceObj.getZoneListService(ZoneListEntityObject);
        var getData = JSON.parse(res.data.result);
        if (getData.length) {
            this.setState({ ...this.state, ZoneListData: getData, Z_WarehouseID: getData[0].WarehouseID, Z_WareHouseName: getData[0].WareHouseName });
        }
    }
    public handleChange = (e: any) => {
        var input = e.target.value.replace(/ +/g, ' ');
        if (input === ' ') {
            input = '';
        }
        if (e.target.name === "Z_ZoneDesc") {
            const re = /^[A-Za-z0-9-._ ]+$/;
            if (input === "" || (re.test(input))) {
                this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
            }
        }
        else if (e.target.name === "Z_LocationZoneCode") {
            const re = /^[A-Za-z0-9]+$/;
            if (input === "" || re.test(input)) {
                this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
            }
        }
        else {
            this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
        }
    }
    clear_Zone = () => {
        this.setState({
            Z_IsActive: 0,
            Z_IsDockZone: false,
            Z_LocationZoneCode: '',
            Z_LocationZoneID: 0,
            Z_ZoneDesc: '',
            visibleZone: true,
            sticky_show: false
        })
    }
    public render() {
        const { t } = this.props;
        const { visibleZone } = this.state;
        const WarehouseDetails = this.state;
        const ZoneListData = this.state.ZoneListData;
        return (
            <div>
                <>
                    {
                        this.state.DeleteConfirmationShow ?
                            <DeleteConfirmationComponent
                                display={this.state.DeleteConfirmationShow}
                                DeleteMessageTitle={this.state.DeleteMessageTitle}
                                DeleteMessage={this.state.DeleteMessage}
                                sendData={this.deleteZone}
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
                <Row>
                    <Col span={18}></Col>
                    <Col span={6} className="gutter-row button-alignment">
                        <Button onClick={this.showModalZone}>{t('Warehouse_Creation.Create_Zone')} <PlusOutlined /></Button>
                    </Col>
                </Row>
                <Row gutter={16}>
                    <Col span={24}>
                        <Table
                            className="table-striped-rows"
                            rowKey="LocationZoneID"
                            columns={this.Zone_Creation_Columns}
                            dataSource={ZoneListData}
                            onChange={onChange}
                            pagination={{
                                pageSizeOptions: pageSizeOptions,
                                showSizeChanger: true,
                                defaultPageSize: 25,
                                hideOnSinglePage: ZoneListData !== undefined ? ZoneListData.length <= 25 ? true : false : true
                            }}
                        />
                    </Col>
                </Row>
                <Modal
                    visible={visibleZone}
                    title={t('Warehouse_Creation.Create_Zone')}
                    onOk={this.handleOkZone}
                    onCancel={this.handleCancelZone}
                    footer={[
                        <Button key="back" onClick={this.handleCancelZone}>
                            {t('Warehouse_Creation.Close')}<CloseOutlined />
                        </Button>,
                        <Button key="Clear" onClick={this.clear_Zone}>
                            {t('Warehouse_Creation.Clear')} <ClearOutlined />
                        </Button>,
                        <Button key="Save" onClick={() => this.SaveUpdateZoneinfo()}>
                            {t('Warehouse_Creation.Save')}<SaveOutlined />
                        </Button>
                    ]}
                >
                    <Row gutter={16}>
                        <Col className="gutter-row" span={12} >
                            <div className="divFlex">
                                <input type="text" required
                                    autoComplete="off"
                                    name="Z_WareHouseName"
                                    maxLength={20}
                                    value={this.state.Z_WareHouseName}
                                    onChange={this.handleChange}
                                    disabled
                                />
                                <label>{t('Warehouse_Creation.Warehouse')}</label>
                            </div>
                        </Col>
                        <Col className="gutter-row" span={12} >
                            <div className="divFlex">
                                <input type="text" required
                                    name="Z_LocationZoneCode"
                                    maxLength={4}
                                    value={WarehouseDetails.Z_LocationZoneCode}
                                    onChange={this.handleChange}
                                    autoComplete="off"
                                />
                                <label>{t('Warehouse_Creation.Zone_Code')}</label>
                                <span className="required-label"></span>
                            </div>
                        </Col>
                    </Row>
                    <Row gutter={16}>
                        <Col className="gutter-row" span={24} >
                            <div className="divFlex">
                                <TextArea required
                                    name="Z_ZoneDesc"
                                    value={WarehouseDetails.Z_ZoneDesc}
                                    maxLength={200}
                                    autoComplete="off"
                                    onChange={this.handleChange}
                                    rows={4}
                                    placeholder={t('Warehouse_Creation.Zone_Description')}
                                />
                                <span className="required-label"></span>
                            </div>
                        </Col>
                    </Row>
                </Modal>
            </div>
        )
    }
}
export default withTranslation()(ZoneComponent)
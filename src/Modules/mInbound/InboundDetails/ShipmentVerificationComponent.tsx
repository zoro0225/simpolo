import { observer } from 'mobx-react';
import 'antd/dist/antd.css';
import { Row, Col, Button } from 'antd';
import { ClearOutlined, PlusOutlined, CalendarOutlined } from '@ant-design/icons';
import React from 'react';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { InboundDetailsStoreCreation } from './InboundDetailsStore.store';
import { InboundDetailsService } from './InboundDetailsService.service';
import moment from 'moment';
import StickyText from '../../../common/StickyText/StickyText';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { withTranslation } from 'react-i18next';
import { InboundBasicDataEntityObject } from './InboundDetailsUtils';

interface IInboundDetails {
    sticky_show: boolean,
    sticky_message: string,
    sticky_type: string,
    sticky_title: string,
    ShipmentVerifiedOn: string,
    Disc_CheckedBy: string,
    Remarks: string
    WHCode:string
}
@observer
class ShipmentVerificationComponent extends React.Component<any, IInboundDetails>{
    InboundDetailsServiceobj: InboundDetailsService;
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.InboundDetailsServiceobj = new InboundDetailsService();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            sticky_show: false,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',
            ShipmentVerifiedOn: '',
            Disc_CheckedBy: '',
            WHCode:"",
            Remarks: ''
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
    Clear = () => {
        this.setState({
            ShipmentVerifiedOn: "",
            Disc_CheckedBy: "",
            Remarks: "",
            sticky_show:false
        })
    }
    async UpdateShipmentVerification() {
        if (this.state.ShipmentVerifiedOn === "" || this.state.ShipmentVerifiedOn === null || this.state.ShipmentVerifiedOn === undefined) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('ShipmentVerificationComponent_StickyMsg.Please_Enter_Shipment_Verification_Date'));
            return false;
        }
        const result : any = await InboundDetailsStoreCreation.getInboundPageLoadStore();
        let UpdateShipmentVerificationEntityObject = {
            "inboundID": this.props.inbID,
            "warehouseId": result[0].WarehouseID.toString(),
            "supplierInvoiceID": result[0].supplierInvoiceID,
            "remarks": this.state.Remarks === null ? '' : this.state.Remarks.trim(),
            "shipmentTypeID": 0,
            "userID": this.UserInfo.UserID
        }
        const res: any = await this.InboundDetailsServiceobj.UpdateShipmentVerificationService(UpdateShipmentVerificationEntityObject)
        if (res.status === 200) {           
            var getData = JSON.parse(res.data.result);
            var ID = getData;
            if (ID === 11) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('ShipmentVerificationComponent_StickyMsg.GRN_is_not_yet_done_for_received_items'))
                setTimeout(() => {
                    this.componentDidMount();
                },2000)
                return false
            }
            else if (ID === 10) {
                this.stickyText(true, 'success', 'Success',this.props.t('ShipmentVerificationComponent_StickyMsg.Shipment_verification_details_successfully_updated'));
                setTimeout(() => {
                    this.pageReload();
                    this.componentDidMount();
                },2000)
                return false
            }
            else if (ID === 9) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('ShipmentVerificationComponent_StickyMsg.Verification_date_cannot_deceed_shipment_received_date'));
                setTimeout(() => {
                    this.componentDidMount();
                },2000)
                return false
            }
            else if (ID === 8) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('ShipmentVerificationComponent_StickyMsg.QC_yet_to_be_captured'));
                setTimeout(() => {
                    this.componentDidMount();
                },2000)
                return false
            }
            else if (ID === 7) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('ShipmentVerificationComponent_StickyMsg.This_shipment_is_already_verified'));
                setTimeout(() => {
                    this.componentDidMount();
                },2000)
                return false
            }
            else if (ID === -7) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('ShipmentVerificationComponent_StickyMsg.Discrepency_Pending'));
                setTimeout(() => {
                    this.componentDidMount();
                },2000)
                return false
            }
            else if (ID === 6) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('ShipmentVerificationComponent_StickyMsg.Please_putaway_the_Container'));
                setTimeout(() => {
                    this.componentDidMount();
                },2000)
                return false
            }
            else if (ID === 5) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('ShipmentVerificationComponent_StickyMsg.Shipment_not_received_yet'));
                setTimeout(() => {
                    this.componentDidMount();
                },2000)
                return false
            }
            else if (ID === 4) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('ShipmentVerificationComponent_StickyMsg.Discrepancy_verification_not_yet_done'));
                setTimeout(() => {
                    this.componentDidMount();
                },2000)
                return false
            }
            else if (ID === 3) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('ShipmentVerificationComponent_StickyMsg.Goods_IN_is_not_yet_performed'));
                setTimeout(() => {
                    this.componentDidMount();
                },2000)
                return false
            }
            else if (ID === 2) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('ShipmentVerificationComponent_StickyMsg.This_shipment_has_discrepancy_Please_add_discrepancy_line_items'));
                setTimeout(() => {
                    this.componentDidMount();
                },2000)
                return false
            }
            else if (ID === 1) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('ShipmentVerificationComponent_StickyMsg.This_shipment_has_discrepancy_Please_add_discrepancy_line_items'));
                setTimeout(() => {
                    this.componentDidMount();
                },2000)
                return false
            }
            else if (ID === 11) {
                this.stickyText(true, 'warning', 'Warning', "GRN is not updated");
                setTimeout(() => {
                    this.componentDidMount();
                }, 2000)
                return false
            }
            else {
                this.stickyText(true, 'warning', 'Warning', this.props.t('ShipmentVerificationComponent_StickyMsg.Error_occur_While_Updating'));
                setTimeout(() => {
                    this.componentDidMount();
                },2000)
                return false
            }
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        }
    }
    pageReload = async() => {
        const result: any = await InboundDetailsStoreCreation.getInboundPageLoadStore();
        let InboundBasicDataEntityObject: InboundBasicDataEntityObject = {
            InboundId: result[0].InboundID,
            LoginAccountId: this.UserInfo.AccountID,
            LoginUserId: this.UserInfo.UserID,
            LoginTanentId: this.UserInfo.TenantID
        }
        await InboundDetailsStoreCreation.getIbBasicDataStore(InboundBasicDataEntityObject);
    }
    async componentDidMount() {
        const result : any = await InboundDetailsStoreCreation.getInboundPageLoadStore();
        this.setState({ sticky_show:false,WHCode: result[0].WHCode });
        let ShipmentVerificationEntityObject = {
            "inboundID": this.props.inbID,
        }
        var GetData = await InboundDetailsStoreCreation.GetShipmentVerificationDataStore(ShipmentVerificationEntityObject);
        if(GetData.length) {
            this.setState({ ...GetData[0],sticky_show:false });
            let InboundBasicDataEntityObject: InboundBasicDataEntityObject = {
                InboundId: result[0].InboundID,
                LoginAccountId: this.UserInfo.AccountID,
                LoginUserId: this.UserInfo.UserID,
                LoginTanentId: this.UserInfo.TenantID
            }
            await InboundDetailsStoreCreation.getIbBasicDataStore(InboundBasicDataEntityObject);
        }        
    }
    public handleChange = (e: any) => {
        var input = e.target.value.replace(/  +/g, ' ');
        if (input === ' ') {
            input = '';
        }
        this.setState({ ...this.state, [e.target.name]: input, sticky_show: false })
    }
    public render() {
        return (
            <div>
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
                <Row gutter={16}>
                    <Col className="gutter-row button-alignment" span={24}>
                        <p className='paraColor'>[ {this.state.WHCode} ]</p>
                    </Col>
                </Row>
                <Row gutter={16}>
                    <Col className="gutter-row" span={6}>
                        <div className="divFlex">
                            <input type="date"
                                autoComplete='off'
                                name="ShipmentVerifiedOn"
                                value={this.state.ShipmentVerifiedOn !== '' || this.state.ShipmentVerifiedOn !== null ? moment(this.state.ShipmentVerifiedOn).format("YYYY-MM-DD") : ''}
                                onChange={this.handleChange}
                            />
                            <label>{this.props.t('InboundDetails.Shipment_Verification_Date')}</label>
                            <CalendarOutlined className="Icon_Align" />
                            <span className="required-label"></span>
                        </div>
                    </Col>
                    <Col className="gutter-row" span={6}>
                        <div className="divFlex">
                            <input type="text" required
                                autoComplete='off'
                                name="Remarks"
                                maxLength={200}
                                value={this.state.Remarks}
                                onChange={this.handleChange}
                            />
                            <label>{this.props.t('InboundDetails.Remarks')}</label>
                        </div>
                    </Col>
                    <Col className="gutter-row button-alignment" span={12}>
                        <Button onClick={() => this.Clear()}>{this.props.t('InboundDetails.Clear')}<ClearOutlined /></Button>
                        <Button onClick={() => this.UpdateShipmentVerification()}>{this.props.t('InboundDetails.Verify')}<PlusOutlined /></Button>
                    </Col>
                </Row>
            </div>
        );
    }
}

export default withTranslation()(ShipmentVerificationComponent);
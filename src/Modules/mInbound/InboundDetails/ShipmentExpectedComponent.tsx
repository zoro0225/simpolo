import { observer } from 'mobx-react';
import 'antd/dist/antd.css';
import { Row, Col, Button } from 'antd';
import {CalendarOutlined,SaveOutlined  } from '@ant-design/icons';
import React from 'react';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { InboundDetailsStoreCreation } from './InboundDetailsStore.store';
import moment from 'moment';
import StickyText from '../../../common/StickyText/StickyText';
import { InboundDetailsService } from './InboundDetailsService.service';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { withTranslation } from 'react-i18next';
import { InboundBasicDataEntityObject } from './InboundDetailsUtils';
interface IInboundDetails {
    excelData: any;
    ShipmentExpectedDate: string
    sticky_show: boolean,
    sticky_message: string,
    sticky_type: string,
    sticky_title: string,
}
@observer
class ShipmentExpectedComponent extends React.Component<any, IInboundDetails>{
    columns: any = [];
    InboundDetailsServiceObj: InboundDetailsService;
    InboundBasicData: any;
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.InboundDetailsServiceObj = new InboundDetailsService();
        const { GetInboundBasicData } = InboundDetailsStoreCreation
        this.InboundBasicData = GetInboundBasicData;
        this.state = {
            excelData: [],
            ShipmentExpectedDate: '',
            sticky_show: false,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',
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
    getDataFromSticky(show: boolean) {
        this.setState({ sticky_show: show })
    }
    public handleChange = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false })
    }
    UpdateShipmentexpecteddetails = async () => {
         
        const result : any = await InboundDetailsStoreCreation.getInboundPageLoadStore();
        if (this.state.ShipmentExpectedDate === null || this.state.ShipmentExpectedDate === undefined || this.state.ShipmentExpectedDate === "") {
            this.stickyText(true, 'warning', 'Warning', this.props.t('ShipmentExpectedComponent_StickyMsg.Please_enter_Shipment_Expected_Date'));
            return false
        }
        let UpdateShipmentexpecteddetailsEntityObject = {
            shipmentExpectedDate: this.state.ShipmentExpectedDate,
            inboundID: result[0].InboundID
        }
        const res: any = await this.InboundDetailsServiceObj.UpdateShipmentexpecteddetailsService(UpdateShipmentexpecteddetailsEntityObject)
        var getData = JSON.parse(res.data.result);
         
        if (getData === -1) {
            this.stickyText(true, 'warning', 'Warning', 'Cannot change the expected date, as shipment is received');
        }
        if (getData === -2) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('ShipmentExpectedComponent_StickyMsg.Add_at_least_one_PO_Invoice_line_item'));
        }
        if (getData === -3) {
            this.stickyText(true, 'warning', 'Warning', 'Storage location cannot be empty');
        }
        if (getData === -4) {
            this.stickyText(true, 'warning', 'Warning', 'Error while updating shipment expected details');
        }
        if (getData === 1) {
            this.stickyText(true, 'success', 'Success', this.props.t('ShipmentExpectedComponent_StickyMsg.Shipment_Expected_Details_Successfully_Updated'));
            setTimeout( async() => {
                let InboundBasicDataEntityObject: InboundBasicDataEntityObject = {
                    InboundId: result[0].InboundID,
                    LoginAccountId: this.UserInfo.AccountID,
                    LoginUserId: this.UserInfo.UserID,
                    LoginTanentId: this.UserInfo.TenantID
                }
                this.setState ({
                    sticky_show: false
                })
                await InboundDetailsStoreCreation.getIbBasicDataStore(InboundBasicDataEntityObject);
            },2000)
        }
    }
    componentDidMount = async() => {
        const res : any = await InboundDetailsStoreCreation.getInboundPageLoadStore();
        this.setState ({
            ShipmentExpectedDate : res[0].ShipmentExpectedDate
        })
    }
    public render() {
        const { InboundBasicData } = InboundDetailsStoreCreation;
        const InboundStatus = InboundBasicData?.length ? InboundBasicData[0].InboundStatus : "";
         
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
                    <Col className="gutter-row" span={6}>
                        <div className="divFlex">
                            <input type="date" 
                                name="ShipmentExpectedDate"
                                autoComplete="off"
                                onChange={this.handleChange}
                                min={this.state.ShipmentExpectedDate !== '' || this.state.ShipmentExpectedDate !== null || this.state.ShipmentExpectedDate !== undefined ? moment(this.state.ShipmentExpectedDate).format("YYYY-MM-DD") : new Date().toISOString().split('T')[0]}
                                value={this.state.ShipmentExpectedDate !== '' || this.state.ShipmentExpectedDate !== null ? moment(this.state.ShipmentExpectedDate).format("YYYY-MM-DD") : ''}
                                disabled={InboundStatus === "Shipment Closed" || InboundStatus === "Shipment Received"}
                            />
                            <label>{this.props.t('InboundDetails.Shipment_Exp_Date')}</label>
                            <CalendarOutlined className="Icon_Align" />
                            <span className="required-label"></span>
                        </div>
                    </Col>
                    <Col className="gutter-row  button-alignment" span={18}>
                        <div className="btn__align">
                        {
                            (( InboundStatus === "Shipment Closed" || InboundStatus === "Shipment Received")) ?
                                null
                                :
                                <Button onClick={() => this.UpdateShipmentexpecteddetails()}>{this.props.t('InboundDetails.Update')}<SaveOutlined /></Button>
                        }
                        </div>
                    </Col>
                </Row>
            </div>
        );
    }
}

export default withTranslation()(ShipmentExpectedComponent);
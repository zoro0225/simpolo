import { observer } from 'mobx-react';
import 'antd/dist/antd.css';
import { Layout, Row, Col, Collapse, Button } from 'antd';
import React from 'react';
import BasicDataComponent from './BasicDataComponent';
import ShipmentExpectedComponent from './ShipmentExpectedComponent';
import ReceivingDockComponent from './ReceivingDockComponent';
import ShipmentReceivedComponent from './ShipmentReceivedComponent';
import GRNDetailsComponent from './GRNDetailsComponent';
import DiscrepancyComponent from './DiscrepancyComponent';
import ShipmentVerificationComponent from './ShipmentVerificationComponent';
import InwardOrderInvoiceDetailsComponent from './InwardOrderInvoiceDetailsComponent';
import ASNDataComponent from './ASNDataComponent';
import { InboundDetailsStoreCreation } from './InboundDetailsStore.store';
import { NavLink } from 'react-router-dom';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { RollbackOutlined } from '@ant-design/icons';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { withTranslation } from 'react-i18next';
const { Panel } = Collapse;
const { Content } = Layout;

export interface IInbound{
    InboundStatusID:number
}

@observer
class InboundDetails extends React.Component<any,IInbound>{
    InboundBasicData: any;
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state={
            InboundStatusID:0,
        }
    }
    async componentDidMount() {
        document.title = "FalconWMS - New Inbound"
    }
    public render() {
         
        const inbID = Number(this.props.match.params.inbID);
        const INBID = this.props.match.params.inbID;
        const { InboundBasicData, ResponseCode } = InboundDetailsStoreCreation;
        const InboundStatus = InboundBasicData?.length ? InboundBasicData[0].InboundStatus : "";
        const InboundStatusID = InboundBasicData?.length ? InboundBasicData[0].InboundStatusID : "";
        return (
            <div>
                <Content>
                    <div className="site-layout-background layout_height" >
                        <Row>
                            <Col span={21}>
                                <h2>{this.props.match.params.inbID === undefined || this.props.match.params.inbID === null || InboundBasicData.length === 0 ? "" : InboundStatus}</h2>
                            </Col>
                            <Col span={3} className="gutter-row button-alignment">
                                <NavLink className="nav-link" exact to='/Inbound/NewInboundSearch'>
                                    <Button><RollbackOutlined /> {this.props.t('InboundDetails.Back_To_List')}</Button>
                                </NavLink>
                            </Col>
                        </Row>
                        <Collapse defaultActiveKey={["1"]} >
                            <Panel header={this.props.t('InboundDetails.1_Inbound_Basic_Data')} key="1" >
                                <BasicDataComponent inbID={inbID} Location={this.props} />
                            </Panel>
                            <Panel header={this.props.t('InboundDetails.2_Inward_Order_Invoice_Details')} key="2" collapsible={INBID === undefined || INBID === null ? 'disabled' : undefined}>
                                <InwardOrderInvoiceDetailsComponent inbID={inbID} Location={this.props} />
                            </Panel>
                            <Panel header={this.props.t('InboundDetails.3_ASNData')} key="3" collapsible={INBID === undefined || INBID === null ? 'disabled' : undefined}>
                                <ASNDataComponent inbID={inbID} Location={this.props} />
                            </Panel>
                            <Panel header={this.props.t('InboundDetails.4_Shipment_Expected')} key="4" collapsible={INBID === undefined || INBID === null || ResponseCode === 0 ? 'disabled' : undefined}>
                                <ShipmentExpectedComponent Location={this.props} />
                            </Panel>
                            <Panel header={this.props.t('InboundDetails.5_Receiving_Dock_Management')} key="5" collapsible={INBID === undefined || INBID === null || ResponseCode === 0 ? 'disabled' : undefined}>
                                <ReceivingDockComponent inbID={inbID} Location={this.props} />
                            </Panel>
                            <Panel header={this.props.t('InboundDetails.6_Shipmen_Receiving_Details')} key="6" collapsible={INBID === undefined || INBID === null || ResponseCode === 0 ? 'disabled' : undefined}>
                                <ShipmentReceivedComponent inbID={inbID} Location={this.props} />
                            </Panel>
                            <Panel header={this.props.t('InboundDetails.7_GRN_Details')} key="8" collapsible={INBID === undefined || INBID === null || ResponseCode === 0 ? 'disabled' : undefined}>
                                <GRNDetailsComponent inbID={inbID} Location={this.props} />
                            </Panel>
                            {/* <Panel header={this.props.t('InboundDetails.8_Discrepancy')} key="9" collapsible={INBID === undefined || INBID === null || ResponseCode === 0 ? 'disabled' : undefined}>
                                <DiscrepancyComponent inbID={inbID} Location={this.props} />
                            </Panel> */}
                            <Panel header="8. Shipment Verification" key="10" collapsible={INBID === undefined || INBID === null || InboundStatusID === 1 || InboundStatusID === 2 || InboundStatusID === 3 || ResponseCode === 0 ? 'disabled' : undefined} >
                                <ShipmentVerificationComponent inbID={inbID} Location={this.props} />
                            </Panel>
                        </Collapse>
                    </div>
                </Content>
            </div>
        );
    }
}

export default withTranslation()(InboundDetails);
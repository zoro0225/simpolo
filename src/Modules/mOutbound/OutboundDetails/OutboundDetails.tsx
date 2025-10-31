import { Layout, Collapse, Row, Col, Button, Card } from 'antd';
import { observer } from 'mobx-react';
import React from 'react';
import { NavLink } from 'react-router-dom';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import DeliveryDetails from './DeliveryDetails';
import DeliveryDocumentLineItems from './DeliveryDocumentLineItems';
import DeliveryPackSlip from './DeliveryPackSlip';
import InitiateOutboundDelivery from './InitiateOutboundDelivery';
import { OutboundDetailsStoreCreation } from './OutboundDetailsStore.store';
import PickCheckandPGI from './Pick&CheckandPGI';
import { RollbackOutlined } from '@ant-design/icons';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { withTranslation } from 'react-i18next';
import DockManagement from './DockManagement';

const { Panel } = Collapse;
const { Content } = Layout;

export interface IOutboundDetails {
    DeliveryStatusID: number
    SOTYPEID: Number
}
@observer
class OutboundDetails extends React.Component<any, IOutboundDetails> {
    UserInfo: UserInfoEntity;
    InitiateOutboundDeliveryEntityObject: any = [];
    OutboundData: any;
    constructor(props: any) {
        super(props);
        const { OutboundData } = OutboundDetailsStoreCreation
        this.OutboundData = OutboundData;
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken)
        this.state = {
            DeliveryStatusID: 0,
            SOTYPEID: 0
        }
    }

    async componentDidMount() {

        document.title = "FalconWMS - Outbound Details";
        this.InitiateOutboundDeliveryEntityObject = {
            "accountID": this.UserInfo.AccountID,
            "outboundID": Number(this.props.match.params.ObId)
        }
        var GetData = await OutboundDetailsStoreCreation.getPageLoadOutboundDeliveryStore(this.InitiateOutboundDeliveryEntityObject)
        if (GetData.length) {
            this.setState({ ...GetData[0] });
        }
        else {
            LoginStoreCreation.ErrorURL(true)
        }

    }

    public render() {

        const { OutboundData, OutboundData2 } = OutboundDetailsStoreCreation;
        const ObId = Number(this.props.match.params.ObId);
        const { t } = this.props;
        //const INBID = this.props.match.params.inbID;
        return (
            <div>
                <Content>
                    <div className="site-layout-background layout_height" >
                        <Card>
                            <Row>
                                <Col span={21}>
                                    <h2>{OutboundData2?.length ? OutboundData2[0]?.S : ""}</h2>
                                </Col>
                                <Col span={3} className="gutter-row button-alignment">
                                    <NavLink className="nav-link" exact to='/Outbound/OutboundSearchNew'>
                                        <Button><RollbackOutlined /> {t('OutboundDetails.Back_To_List')}</Button>
                                    </NavLink>
                                </Col>
                            </Row>
                            <Collapse >
                                <Panel header={t('OutboundDetails.1_Initiate_Outbound_Delivery')} key="1" collapsible={ObId === undefined || ObId === null ? 'disabled' : undefined} >
                                    <InitiateOutboundDelivery ObId={ObId} />
                                </Panel>
                                <Panel header={t('OutboundDetails.2_Delivery_Document_Line_Items')} key="2" collapsible={ObId === undefined || ObId === null ? 'disabled' : undefined} >
                                    <DeliveryDocumentLineItems ObId={ObId} />
                                </Panel>
                                <Panel header={t('OutboundDetails.3_Dock_Management')} key="3" 
                                // collapsible={ObId === undefined || ObId === null || OutboundData[0]?.DeliveryStatusID === 1 ? 'disabled' : undefined} 
                                >
                                    <DockManagement ObId={ObId} />
                                </Panel>
                                <Panel header={"4. Pick & Check and PGI"} key="6" collapsible={ObId === undefined || ObId === null ? 'disabled' : undefined} >
                                    <PickCheckandPGI ObId={ObId} />
                                </Panel>
                                {/* <Panel header={t('OutboundDetails.5_3PL_Activity_Details')} key="5" collapsible={ObId === undefined || ObId === null ? 'disabled' : undefined} >
                                <TPLActivityDetails ObId={ObId} />
                            </Panel> */}
                                <Panel header={t('OutboundDetails.6_Delivery_Pack_Slip')} key="4" collapsible={ObId === undefined || ObId === null || (OutboundData[0]?.DeliveryStatusID < 6 && OutboundData[0]?.DeliveryStatusID !== 4) ? 'disabled' : undefined} >
                                    <DeliveryPackSlip ObId={ObId} DeliveryStatus={OutboundData2[0]?.S} />
                                </Panel>
                                <Panel header={t('OutboundDetails.7_Delivery_Details')} key="5" collapsible={ObId === undefined || ObId === null || (OutboundData[0]?.DeliveryStatusID < 6 && OutboundData[0]?.DeliveryStatusID !== 4) ? 'disabled' : undefined}>
                                    <DeliveryDetails ObId={ObId} />
                                </Panel>
                            </Collapse>
                        </Card>
                    </div>
                </Content>
            </div>
        )
    }
}
export default withTranslation()(OutboundDetails)
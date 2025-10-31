import { Layout, Collapse } from 'antd';
import React from 'react';
import { observer } from 'mobx-react';
// import ShipmentInTransit from './ShipmentInTransit';
import ShipmentExpected from './ShipmentExpected';
// import ShipmentInProcess from './ShipmentInProcess';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { Service } from '../../../common/axiosSetup';
import { InboundTrackingStoreCreation } from './InboundTrackingStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { withTranslation } from 'react-i18next';
// import ShipmentVerificationPending from './ShipmentVerificationPending';
import ShipmentReceived from './ShipmentReceived';
import QCPending from './QCPending';
import PutAwayPending from './PutAwayPending';
import GRNCompleted from './GRNCompleted';
const { Content } = Layout;
const { Panel } = Collapse;

interface IInbound {
    ShipmentInTransitCount: number;
    ShipmentsInProcessCount: number,
    ShipmentExpectedCount: number,
    ShipmentGRNcount: number,
    ShipmentReceivedcount: number,
    QCPendingcount: number,
    PutAwayPendingcount: number,
    GRNCompletedcount: number,
    ShipmentExpectedTodaysCount: number,
    ShipmentInTransitTodaysCount: number,
    ShipmentsInProcessTodaysCount: number,
    ShipmentsGRNTodaysCount: number,
    ShipmentReceivedTodayscount: number,
    QCPendingTodayscount: number,
    PutAwayPendingTodayscount: number,
    GRNCompletedTodayscount: number,
}

@observer
class InboundTracking extends React.Component<any, IInbound> {
    Service: Service;
    InboundTrackingCountEntityObject: any = [];
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            ShipmentInTransitCount: 0,
            ShipmentsInProcessCount: 0,
            ShipmentExpectedCount: 0,
            ShipmentGRNcount: 0,
            ShipmentReceivedcount: 0,
            QCPendingcount: 0,
            PutAwayPendingcount: 0,
            GRNCompletedcount: 0,
            ShipmentExpectedTodaysCount: 0,
            ShipmentInTransitTodaysCount: 0,
            ShipmentsInProcessTodaysCount: 0,
            ShipmentsGRNTodaysCount: 0,
            ShipmentReceivedTodayscount: 0,
            QCPendingTodayscount: 0,
            PutAwayPendingTodayscount: 0,
            GRNCompletedTodayscount: 0
        }
    }

    async componentDidMount() {         
        document.title = "FalconWMS - Inbound Tracking"
        let EntityObject = {
            "warehouseId": this.UserInfo.Warehouses,
            "storeRefNo": "",
            "tenant": "",
            "tenantID": 0,
            "accountID": this.UserInfo.AccountID,
            "INBPanelId": 0
        }
        // let l1: any = await InboundTrackingStoreCreation.getInTransitStore(EntityObject);
        let l2: any = await InboundTrackingStoreCreation.getExpectedListStore(EntityObject);
        // let l3: any = await InboundTrackingStoreCreation.getInProcessListStore(EntityObject);
        // let l4: any = await InboundTrackingStoreCreation.getShipmentVerificationPendingStore(EntityObject);
        this.setState({ /*ShipmentInTransitCount: l1.length,*/ 
            // ShipmentsInProcessCount: l3?.length, ShipmentGRNcount: l4?.length,
            // ShipmentsInProcessTodaysCount: l3[0]?.TodayCount, ShipmentsGRNTodaysCount: l4[0]?.TodayCount
            ShipmentExpectedCount: l2?.Table?.length, ShipmentExpectedTodaysCount: l2?.Table[0]?.TodayCount,
            ShipmentReceivedcount: l2?.Table1?.length, ShipmentReceivedTodayscount: l2?.Table1[0]?.TodayCount,
            QCPendingcount: l2?.Table3?.length, QCPendingTodayscount: l2?.Table3[0]?.TodayCount,
            PutAwayPendingcount: l2?.Table4?.length, PutAwayPendingTodayscount: l2?.Table4[0]?.TodayCount,
            GRNCompletedcount: l2?.Table2?.length, GRNCompletedTodayscount: l2?.Table2[0]?.TodayCount 
        })
    }
    public render() {
        return (
            <div>
                <Content>
                    <div className="site-layout-background layout_height" >
                        <Collapse className='Inboundtracking' >
                            {/* <Panel header={`${this.props.t('InboundTracking.Shipment_InTransit')} [${this.state.ShipmentInTransitCount}]`} key="1" >
                                <ShipmentInTransit />
                            </Panel> */}
                            <Panel header={`${this.props.t('InboundTracking.Shipment_Expected')}  [${this.state.ShipmentExpectedCount}]`} key="2" extra={<span className={!this.state.ShipmentExpectedTodaysCount ? '' : 'Notify'} style={{ display: 'initial' }}>{this.state.ShipmentExpectedTodaysCount}</span>}>
                                <ShipmentExpected />
                            </Panel>
                            {/* <Panel header={`${this.props.t('InboundTracking.Shipment_InProcess')}  [${this.state.ShipmentsInProcessCount}]`} key="3" extra={<span className={this.state.ShipmentsInProcessTodaysCount === 0 ? '' : 'Notify'} style={{ display: 'initial' }}>{this.state.ShipmentsInProcessTodaysCount}</span>} >
                                <ShipmentInProcess />
                            </Panel>
                            <Panel header={`${this.props.t('InboundTracking.Shipment_Verification_Pending')} [${this.state.ShipmentGRNcount}]`} key="4" extra={<span className={this.state.ShipmentsGRNTodaysCount === 0 ? '' : 'Notify'} style={{ display: 'initial' }}>{this.state.ShipmentsGRNTodaysCount}</span>} >
                                <ShipmentVerificationPending />
                            </Panel> */}
                            <Panel header={`${this.props.t('InboundTracking.ShipmentReceived')}  [${this.state.ShipmentReceivedcount}]`} key="5" extra={<span className={!this.state.ShipmentReceivedTodayscount ? '' : 'Notify'} style={{ display: 'initial' }}>{this.state.ShipmentReceivedTodayscount}</span>} >
                                <ShipmentReceived />
                            </Panel>
                            <Panel header={`${this.props.t('InboundTracking.QCPending')} [${this.state.QCPendingcount}]`} key="6" extra={<span className={!this.state.QCPendingTodayscount ? '' : 'Notify'} style={{ display: 'initial' }}>{this.state.QCPendingTodayscount}</span>} >
                                <QCPending />
                            </Panel>
                            <Panel header={`${this.props.t('InboundTracking.PutAwayPending')}  [${this.state.PutAwayPendingcount}]`} key="7" extra={<span className={!this.state.PutAwayPendingTodayscount ? '' : 'Notify'} style={{ display: 'initial' }}>{this.state.PutAwayPendingTodayscount}</span>} >
                                <PutAwayPending />
                            </Panel>
                            <Panel header={`${this.props.t('InboundTracking.GRNCompleted')} [${this.state.GRNCompletedcount}]`} key="8" extra={<span className={!this.state.GRNCompletedTodayscount ? '' : 'Notify'} style={{ display: 'initial' }}>{this.state.GRNCompletedTodayscount}</span>} >
                                <GRNCompleted />
                            </Panel>
                        </Collapse>
                    </div>
                </Content>
            </div>
        );
    }
}
export default withTranslation()(InboundTracking)
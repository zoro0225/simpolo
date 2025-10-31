import { Layout, Collapse } from 'antd';
import PendingOBDforVLPDCreation from './PendingOBDforVLPDCreation';
import PickAndCheckPending from './PickAndCheckPending';
import PGIPending from './PGIPending';
import DeliveriesPending from './DeliveriesPending';
import PODPending from './PODPending';
import { observer } from 'mobx-react';
import React from 'react';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { OutboundTrackingStoreCreation } from './OutboundTrackingStore.store';
import { Service } from '../../../common/axiosSetup';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { withTranslation } from 'react-i18next';

const { Panel } = Collapse;
const { Content } = Layout;

interface IOutbound {
    PickNCheck: string;
    PODPending: string;
    VLDPCount: string;
    PGIPending: string;
    DeliveryPending: string;
    VLDPTodayCount: number
    PickNCheckTodayCount: number,
    PGIPendingTodayCount: number,
    DeliveryPendingTodayCount: number,
    PODPendingTodayCount: number

}
@observer
class OutboundTracking extends React.Component<any, IOutbound> {
    Service: Service;
    OBDPEndingCountEntityObject: any = [];
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        this.handleChange = this.handleChange.bind(this);
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            PickNCheck: "",
            PODPending: "",
            VLDPCount: "",
            PGIPending: "",
            DeliveryPending: "",
            VLDPTodayCount: 0,
            PickNCheckTodayCount: 0,
            PGIPendingTodayCount: 0,
            DeliveryPendingTodayCount: 0,
            PODPendingTodayCount: 0
        }
    }
    async componentDidMount() {
        document.title = "FalconWMS - Outbound Tracking";
        let EntityObject = {
            "OBDNumber": "",
            "warehouseId": this.UserInfo.Warehouses,
            "Tenant": "",
            "TenantID": 0,
            "AccountID": this.UserInfo.AccountID,
            "UserID": this.UserInfo.UserID
        }
        const c1:any = await OutboundTrackingStoreCreation.getPendingOBDsVLPDCreationStore(EntityObject); // panel 1
        const c2:any = await OutboundTrackingStoreCreation.getPickNCheckPendingStore(EntityObject); // pnale 2
        const c3:any = await OutboundTrackingStoreCreation.getPGIPendingDataStore(EntityObject); // pnale 3
        const c4:any = await OutboundTrackingStoreCreation.getDeliveriesPendingDataStore(EntityObject); // pnale 4
        const c5: any = await OutboundTrackingStoreCreation.getPODPendingDataStore(EntityObject); // pnale 5  
        
        this.setState({
            VLDPCount: c1.length, PickNCheck: c2.length, PGIPending: c3.length, DeliveryPending: c4.length, PODPending: c5.length,
            VLDPTodayCount: c1[0]?.TodayCount, PickNCheckTodayCount: c2[0]?.TodayCount, PGIPendingTodayCount: c3[0]?.TodayCount, DeliveryPendingTodayCount: c4[0]?.TodayCount, PODPendingTodayCount: c5[0]?.TodayCount
        })
        this.forceUpdate()
    }
    public handleChange = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value })
    }
    public render() {
        const { t } = this.props;
        return (
            <div>
                <Content>
                    <div className="site-layout-background layout_height" >
                        <Collapse className='Outboundtracking'>
                            {/* <Panel header={`${t('OutboundTracking.Release_Pending_OBD')} [${this.state.VLDPCount}] - ${this.state.VLDPTodayCount}`} key="1" >
                                <PendingOBDforVLPDCreation />
                            </Panel> */}
                            <Panel header={`${t('OutboundTracking.Release_Pending_OBD')} [${this.state.VLDPCount}]`} key="1" extra={<span className={this.state.VLDPTodayCount === 0 ? '' : 'Notify'} style={{ display: 'initial' }}>{this.state.VLDPTodayCount}</span>}>
                                <PendingOBDforVLPDCreation />
                            </Panel>
                            <Panel header={`${t('OutboundTracking.Pick_And_Check_Pending')} [${this.state.PickNCheck}]`} key="2" extra={<span className={this.state.PickNCheckTodayCount === 0 ? '' : 'Notify'} style={{ display: 'initial' }}>{this.state.PickNCheckTodayCount}</span>}>
                                <PickAndCheckPending />
                            </Panel>
                            <Panel header={`${t('OutboundTracking.PGI_Pending')} [${this.state.PGIPending}]`} key="3" extra={<span className={this.state.PGIPendingTodayCount === 0 ? '' : 'Notify'} style={{ display: 'initial' }}>{this.state.PGIPendingTodayCount}</span>}>
                                <PGIPending />
                            </Panel>
                            <Panel header={`${t('OutboundTracking.Deliveries_Pending')} [${this.state.DeliveryPending}]`} key="4" extra={<span className={this.state.DeliveryPendingTodayCount === 0 ? '' : 'Notify'} style={{ display: 'initial' }}>{this.state.DeliveryPendingTodayCount}</span>}>
                                <DeliveriesPending />
                            </Panel>
                            <Panel header={`${t('OutboundTracking.Delivered')} [${this.state.PODPending}]`} key="5" extra={<span className={this.state.PODPendingTodayCount === 0 ? '' : 'Notify'} style={{ display: 'initial' }}>{this.state.PODPendingTodayCount}</span>}>
                                <PODPending />
                            </Panel>
                        </Collapse>
                    </div>
                </Content>
            </div>
        )
    }
}

export default withTranslation()(OutboundTracking)
import 'antd/dist/antd.css';
import { Layout, Collapse, Row, Col, Button } from 'antd';
import { RollbackOutlined} from '@ant-design/icons';
import { NavLink } from 'react-router-dom';
import { observer } from 'mobx-react';
import React from 'react';
import BasicMaterialDetailsComponent from './BasicMaterialDetailsComponent';
import AdditionalInformationComponent from './AdditionalInformationComponent';
import SupplierDetailsComponent from './SuuplierDetailsComponent';
import UnitofMeasurementConfiguration from './UnitofMeasurementConfiguration';
import InwardInspectionCheckPoint from './InwardInspectionCheckPoint';
import ReplenishmentComponent from './ReplenishmentComponent';
import MaterialPreference from './MaterialPreference';
import ExtendedAttributesComponent from './ExtendedAttributesComponent';
import ItemPicture from './ItemPicture';
import { withTranslation } from 'react-i18next';
import SupplierAttachmentsComponent from './SupplierAttachmentsComponent';

const { Panel } = Collapse;
const { Content } = Layout;

@observer
class ItemMasterRequest extends React.Component<any> {
    componentDidMount = async () => {
        document.title = "FalconWMS - Item Master Request";
        const inputs = document.querySelectorAll("input[type='text']");
        inputs.forEach((input) => (input as HTMLInputElement).disabled = true);
    }
    public render() {
        const { t } = this.props;
        const MMID = isNaN(Number(this.props.match.params.MMID)) ? 0 : Number(this.props.match.params.MMID);
        const copy = this.props.match.params.copy;
        return (
            <div>
                <Content>
                    <div className="site-layout-background layout_height" >
                        <Row>
                            <Col span={21}></Col>
                            <Col className="gutter-row button-alignment" span={3}>
                                <NavLink className="nav-link" exact to='/MasterData/MaterialMasterList'>
                                    <Button><RollbackOutlined />{t('EditItemMasterRequest.Back_To_List')}</Button>
                                </NavLink>
                            </Col>
                        </Row>
                        <Collapse defaultActiveKey={[1]} >
                            <Panel header={t('CreateItemMasterRequest.SKU_Basic_Details')} key="1" >
                                <BasicMaterialDetailsComponent MMID={MMID} copy={copy} Location={this.props} />
                            </Panel>
                            {/* <Panel header={t('EditItemMasterRequest.Extended_Attributes')} key="2" collapsible={(MMID === 0 || copy === 'copy') ? 'disabled' : undefined} >
                                <ExtendedAttributesComponent MMID={MMID} />
                            </Panel> */}
                            <Panel header={t('EditItemMasterRequest.Additional_Information')} key="3" collapsible={(MMID === 0 || copy === 'copy') ? 'disabled' : undefined}>
                                <AdditionalInformationComponent MMID={MMID} Location={this.props} />
                            </Panel>
                            <Panel header={t('EditItemMasterRequest.Supplier_Details')} key="4" collapsible={(MMID === 0 || copy === 'copy') ? 'disabled' : undefined}>
                                <SupplierDetailsComponent MMID={MMID} Location={this.props} />
                            </Panel>
                            <Panel header={t('EditItemMasterRequest.Unit_of_Measurement_UoM_Configuration')} key="6" collapsible={(MMID === 0 || copy === 'copy') ? 'disabled' : undefined}>
                                <UnitofMeasurementConfiguration MMID={MMID} Location={this.props} />
                            </Panel>
                            {/* <Panel header={t('EditItemMasterRequest.Inward_Inspection_Checkpoint')} key="7" collapsible={(MMID === 0 || copy === 'copy') ? 'disabled' : undefined}>
                                <InwardInspectionCheckPoint MMID={MMID} Location={this.props} />
                            </Panel> */}
                            <Panel header={t('EditItemMasterRequest.Replenishment')} key="8" collapsible={(MMID === 0 || copy === 'copy') ? 'disabled' : undefined}>
                                <ReplenishmentComponent MMID={MMID} Location={this.props} />
                            </Panel>
                            <Panel header={t('EditItemMasterRequest.Item_Picture')} key="9" collapsible={(MMID === 0 || copy === 'copy') ? 'disabled' : undefined}>
                                <ItemPicture MMID={MMID} Location={this.props} />
                            </Panel>
                            <Panel header="Supplier Attachments" key="10" collapsible={(MMID === 0 || copy === 'copy') ? 'disabled' : undefined}>
                                <SupplierAttachmentsComponent MMID={MMID} Location={this.props} />
                            </Panel>
                            {/* <Panel header={t('EditItemMasterRequest.Material_Preferences')} key="11" collapsible={(MMID === 0 || copy === 'copy') ? 'disabled' : undefined}>
                                <MaterialPreference MMID={MMID} Location={this.props} />
                            </Panel> */}
                        </Collapse>
                    </div>
                </Content>
            </div>
        );
    }
}
export default  withTranslation() (ItemMasterRequest)
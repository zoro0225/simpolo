import 'antd/dist/antd.css';
import { Layout, Row, Col, Button } from 'antd';
import { SaveOutlined, SearchOutlined } from '@ant-design/icons';
import { observer } from 'mobx-react';
import React from 'react';
import { ItemMasterRequestService } from './ItemMasterRequestService.service';
import { ItemMasterRequestStoreCreation } from './ItemMasterRequestStore.store';
import { IBasicMaterialDetails } from './IItemMasterUtils';
import StickyText from '../../../common/StickyText/StickyText';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
const { Content } = Layout;

@observer
class AdditionalInformationComponent extends React.Component<any, IBasicMaterialDetails> {
    ItemMasterRequestServiceObj: ItemMasterRequestService;
    CommonAutoCompleteServicesobj: CommonAutoCompleteServices;
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.ItemMasterRequestServiceObj = new ItemMasterRequestService();
        this.CommonAutoCompleteServicesobj = new CommonAutoCompleteServices();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            AccountDropdownData: [],
            TenantDropdownData: [],
            MaterialGroupDrownData: [],
            MaterialTypeDrownData: [],
            StorageConditionDrownData: [],
            CatagoryDrownData: [],
            selectedKey: 0,
            sticky_show: false,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',
            AccountID: 0,
            Account: '',
            WarehouseID:0,
            TenantID: 0,
            TenantName: '',
            MGroupID: 0,
            MaterialGroup: '',
            MTypeID: 0,
            MTypeDesc: '',
            MultiPackage: 0,
            StorageConditionID: 0,
            StorageCondition: '',
            ProductCategoryID: 0,
            ProductCategory: '',
            Tenant: 0,
            MCode: '',
            MDescription: '',
            MinShelfLifeinDays: 0,
            TotalShelfLifeinDays: 0,
            MLength: 0,
            MHeight: 0,
            MWidth: 0,
            MWeight: 0,
            CapacityPerBin: 0,
            OEMPartNo: "0",
            MCodeAlternative1: '',
            MCodeAlternative2: '',
            ProductCategoryID1:'',
            MDescriptionLong: '',
            MaterialMasterID: 0,
            ChechBoxDataValue: [],
            UserID: this.UserInfo.UserID,
            DrawType: "",
            SKUExistORNot: 0,
            Grossweight: 0,
            Unitofweight:"",
            Manufacturernumber:"",
            Plant:"",
            StorageLocation:"",
            Salesorganization:"",
            Distributionchannel:"",
            Taxcategory:"",
            Taxclassification: "",
            ZoneDropdownData: [],
            LocationZoneID: 0,
            LocationZoneCode: "",
            Size: "",
            Labor: ""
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
    async SaveAdditionalInformation() {
        // let SaveAdditionalInformationEntityObject = {
        //     Account: this.state.AccountID,
        //     Tenant: this.state.TenantID,
        //     MCode: this.state.MCode,
        //     MGroupID: this.state.MGroupID,
        //     MDescription: this.state.MDescription,
        //     MTypeID: this.state.MTypeID,
        //     StorageConditionID: this.state.StorageConditionID,
        //     MinShelfLifeinDays: this.state.MinShelfLifeinDays === null ? 0 : this.state.MinShelfLifeinDays,
        //     TotalShelfLifeinDays: this.state.TotalShelfLifeinDays === null ? 0 : this.state.TotalShelfLifeinDays,
        //     MLength: this.state.MLength === null ? 0 : this.state.MLength,
        //     MHeight: this.state.MHeight === null ? 0 : this.state.MHeight,
        //     MWidth: this.state.MWidth === null ? 0 : this.state.MWidth,
        //     MWeight: this.state.MWeight === null ? 0 : this.state.MWeight,
        //     CapacityPerBin: this.state.CapacityPerBin === null ? 0 : this.state.CapacityPerBin,
        //     ProductCategoryID: this.state.ProductCategoryID === null ? 0 : this.state.ProductCategoryID,
        //     OEMPartNo: this.state.OEMPartNo ,
        //     MCodeAlternative1: this.state.MCodeAlternative1 === null ? "" : this.state.MCodeAlternative1.trim(),
        //     MCodeAlternative2: this.state.MCodeAlternative2 === null ? "" : this.state.MCodeAlternative2.trim(),
        //     ProductCategoryID1: this.state.ProductCategoryID1 === null ? 0 : this.state.ProductCategoryID1,
        //     MDescriptionLong: this.state.MDescriptionLong === null ? "" : this.state.MDescriptionLong.trim(),
        //     MaterialMasterID: this.state.MaterialMasterID === null ? 0 : this.state.MaterialMasterID,
        //     MultiPackage: this.state.MultiPackage,
        //     TenantId: this.state.TenantID,
        //     AccountID: this.state.AccountID,
        //     LoggedInUserID: this.UserInfo.UserID,
        //     SearchText: "",
        //     LoginAccountId: this.UserInfo.AccountID,
        //     LoginUserId: this.UserInfo.UserID,
        //     LoginTanentId: this.UserInfo.TenantID,
        //     manufacturernumber: this.state.Manufacturernumber,
        //     plant: this.state.Plant,
        //     storageLocation: this.state.StorageCondition,
        //     salesorganization: this.state.Salesorganization,
        //     distributionchannel: this.state.Distributionchannel,
        //     taxcategory: this.state.Taxcategory,
        //     taxclassification: this.state.Taxclassification,
        //     zoneID: this.state.LocationZoneID
        // }
        let SaveUpdateBasicMaterialDetailsEntityObject = {
            xmlData: {
                accountID: this.state.AccountID,
                tenant: this.state.Tenant,
                mcode: this.state.MCode.trim(),
                mGroupID: this.state.MGroupID,
                mDescription: this.state.MDescription.trim(),
                mDrawType: this.state.DrawType,
                mop: "",
                mTypeID: this.state.MTypeID,
                storageConditionID: this.state.StorageConditionID === null ? 0 : this.state.StorageConditionID,
                minShelfLifeinDays: this.state.MinShelfLifeinDays === null ? 0 : this.state.MinShelfLifeinDays,
                totalShelfLifeinDays: this.state.TotalShelfLifeinDays === null ? 0 : this.state.TotalShelfLifeinDays,
                mLength: this.state.MLength === null ? 0 : this.state.MLength,
                mHeight: this.state.MHeight === null ? 0 : this.state.MHeight,
                mWidth: this.state.MWidth === null ? 0 : this.state.MWidth,
                mWeight: this.state.MWeight === null ? 0 : this.state.MWeight,
                GrossWeight: this.state.Grossweight === null ? 0 : this.state.Grossweight,
                UnitOfWeight: this.state.Unitofweight === null ? "" : this.state.Unitofweight,
                capacityPerBin: this.state.CapacityPerBin === null || this.state.CapacityPerBin === undefined ? 0 : this.state.CapacityPerBin,
                productCategoryID: this.state.ProductCategoryID === null ? 0 : this.state.ProductCategoryID,
                oemPartNo: this.state.OEMPartNo === null ? "0" : this.state.OEMPartNo,
                mCodeAlternative1: this.state.MCodeAlternative1 === null ? '' : this.state.MCodeAlternative1,
                mCodeAlternative2: this.state.MCodeAlternative2 === null ? '' : this.state.MCodeAlternative2,
                productCategoryID1: this.state.ProductCategoryID1 === null ? "" : this.state.ProductCategoryID1,
                mDescriptionLong: this.state.MDescriptionLong === null ? '' : this.state.MDescriptionLong,
                MaterialMasterID: this.state.MaterialMasterID === null ? 0 : this.state.MaterialMasterID,
                manufacturernumber: this.state.Manufacturernumber,
                plant: this.state.Plant,
                storageLocation: this.state.StorageLocation,
                salesorganization: this.state.Salesorganization,
                distributionchannel: this.state.Distributionchannel === "0" ? "" : this.state.Distributionchannel,
                taxcategory: this.state.Taxcategory,
                taxclassification: this.state.Taxclassification === "0" ? "" : this.state.Taxclassification,
                zoneID: this.state.LocationZoneID?.toString()
            },
            loggedInUserID: this.state.UserID,
            accountID: this.state.AccountID,
            tenantid: Number(this.props.Location.match.params.TenantID),
            MaterialMasterID: this.state.MaterialMasterID === null ? 0 : this.state.MaterialMasterID,
            mcode: this.state.MCode.trim(),
        }
        const res: any = await this.ItemMasterRequestServiceObj.SaveUpdateBasicMaterialDetailsService(SaveUpdateBasicMaterialDetailsEntityObject);
        if (res.status === 200) {
            this.stickyText(true, 'success', 'Success', this.props.t('EditItemMasterRequest_StickyMsg.Additional_Information_Saved_Successfully'));
            this.reloadMethod();
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        }
    }
    reloadMethod = async () => {
        let ItemMasterRequestEntityObject = {
          MaterialMasterID: this.props.MMID,
          AccountID_New: this.UserInfo.AccountID,
          LoginAccountId: this.UserInfo.AccountID,
          LoginUserId: this.UserInfo.UserID,
          LoginTanentId: this.UserInfo.TenantID
        };
        const AdditionalInformationData:any = await ItemMasterRequestStoreCreation.getPageLoadDataStore(ItemMasterRequestEntityObject);
        this.setState({ ...this.state, ...AdditionalInformationData });
    } 
    ZoneAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ LocationZoneID: 0, LocationZoneCode: "", sticky_show: false });
        }
        let ZonesListEntityObject = {
            tenantid: Number(this.props.Location.match.params.TenantID),
            "warehouseID": this.state.WarehouseID.toString(),
            "accountID": this.UserInfo.AccountID
        }
        const res: any = await this.CommonAutoCompleteServicesobj.GetZonesListLMService(ZonesListEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            if (getData.length) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].LocationZoneID, value: getData[i].LocationZoneCode })
                }
                this.setState({ ZoneDropdownData: tempData, sticky_show: false });
            }
            else {
                this.stickyText(true, 'error', 'error', `${this.props.t('Location_StickyMsg.No_data_found')}`);
                return false;
            }
        }
    }
    onSelectZone = (data: any) => {
        // this.clearDropdownData();
        this.setState({ LocationZoneID: data[0].key, LocationZoneCode: data[0].value, sticky_show: false })
    }
    componentDidMount = async () => {
        if (this.props.MMID !== 0) {
            let AdditionalInformationData: any = []
            AdditionalInformationData = await ItemMasterRequestStoreCreation.getAdditionalInformationStore();
            this.setState({ ...this.state, ...AdditionalInformationData });
        }
    }
    public handleChange = (e: any) => {
        var input = e.target.value.replace(/ +/g, ' ');
        if (input === ' ') {
            input = '';
        }
        this.setState({ ...this.state, [e.target.name]: input, sticky_show: false })
    }
    public render() {
        const { t } = this.props;
        return (
            <div>
                <Content>
                    <div >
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
                                    <input type="text" required autoComplete="off"
                                        name="OEMPartNo"
                                        onChange={this.handleChange}
                                        maxLength={40}
                                        value={Number(this.state.OEMPartNo) === 0 || this.state?.OEMPartNo?.toString() === "0" ? "" : this.state?.OEMPartNo}
                                    />
                                    <label>{t('EditItemMasterRequest.OEM_SKU')}</label>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <input type="text" required autoComplete="off"
                                        name="MCodeAlternative1"
                                        maxLength={40}
                                        onChange={this.handleChange}
                                        value={this.state.MCodeAlternative1 === '0' ? "" : this.state.MCodeAlternative1}
                                    />
                                    <label>{t('EditItemMasterRequest.Alternative_SKU_1')}</label>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <input type="text" required autoComplete="off"
                                        name="MCodeAlternative2"
                                        maxLength={40}
                                        onChange={this.handleChange}
                                        value={this.state.MCodeAlternative2 === '0' ? "" : this.state.MCodeAlternative2}
                                    />
                                    <label>{t('EditItemMasterRequest.Alternative_SKU_2')}</label>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <input type="text" required autoComplete="off"
                                        name="MDescriptionLong"
                                        maxLength={200}
                                        onChange={this.handleChange}
                                        value={this.state.MDescriptionLong}
                                    />
                                    <label>Item Description [Long]</label>
                                </div>
                            </Col>
                        </Row>
                        <Row gutter={16}>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <input type="text" required autoComplete="off"
                                        name="Manufacturernumber"
                                        onChange={this.handleChange}
                                        maxLength={40}
                                        value={this.state.Manufacturernumber}
                                    />
                                    <label>Manufacturer number</label>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <input type="text" required autoComplete="off"
                                        name="Plant"
                                        maxLength={40}
                                        onChange={this.handleChange}
                                        value={this.state.Plant}
                                    />
                                    <label>Plant</label>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <input type="text" required autoComplete="off"
                                        name="StorageLocation"
                                        maxLength={40}
                                        onChange={this.handleChange}
                                        value={this.state.StorageLocation}
                                    />
                                    <label>Storage Location</label>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <input type="text" required autoComplete="off"
                                        name="Salesorganization"
                                        maxLength={200}
                                        onChange={this.handleChange}
                                        value={this.state.Salesorganization}
                                    />
                                    <label>Sales organization</label>
                                </div>
                            </Col>
                        </Row>
                        <Row gutter={16}>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <input type="text" required autoComplete="off"
                                        name="Distributionchannel"
                                        onChange={this.handleChange}
                                        maxLength={40}
                                        value={this.state.Distributionchannel === "0" ? "" : this.state.Distributionchannel}
                                    />
                                    <label>Distribution channel</label>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <input type="text" required autoComplete="off"
                                        name="Taxcategory"
                                        maxLength={40}
                                        onChange={this.handleChange}
                                        value={this.state.Taxcategory}
                                    />
                                    <label>Tax category</label>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <input type="text" required autoComplete="off"
                                        name="Taxclassification"
                                        maxLength={40}
                                        onChange={this.handleChange}
                                        value={this.state.Taxclassification === "0" ? "" : this.state.Taxclassification}
                                    />
                                    <label>Tax classification material</label>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <Autocomplete
                                        options={this.state.ZoneDropdownData}
                                        onValueSelect={this.onSelectZone}
                                        AutocompleteOnChange={this.ZoneAutoComplete}
                                        defaultValue={this.state.LocationZoneCode}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        key={this.state.LocationZoneCode}
                                        label={t('LocationManger.Zone')}
                                    />
                                    <span className="required-label"></span>
                                    <SearchOutlined className="Icon_Align" />
                                </div>
                            </Col>
                            <Col className="button-alignment IsButtonRequired" span={24}>
                                <div className="btn__align">
                                    <Button onClick={() => this.SaveAdditionalInformation()}>{t('EditItemMasterRequest.Save')} <SaveOutlined /></Button>
                                </div>
                            </Col>
                        </Row>
                    </div>
                </Content>
            </div>
        );
    }
}
export default withTranslation()(AdditionalInformationComponent)
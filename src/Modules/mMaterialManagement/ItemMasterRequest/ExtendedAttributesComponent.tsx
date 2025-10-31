import 'antd/dist/antd.css';
import { Layout, Row, Col, Button, Select } from 'antd';
import { SaveOutlined, SearchOutlined } from '@ant-design/icons';
import { observer } from 'mobx-react';
import React from 'react';
import { ItemMasterRequestService } from './ItemMasterRequestService.service';
import { MaterialMasterService } from '../MaterialMasterList/MaterialMasterService.service';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { ItemMasterRequestStoreCreation } from './ItemMasterRequestStore.store';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import StickyText from '../../../common/StickyText/StickyText';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { withTranslation } from 'react-i18next';
import { AesEncryption } from '../../../common/EncryptionDecryption/EncDec';
const { Content } = Layout;
const { Option } = Select;
interface IKeyValueData {
    key: number,
    value: string
}

interface IAdditionalInformation {
    dropdownData: IKeyValueData[],
    IndustryID: number,
    IndustryName: string,
    AccountID: number,
    TenantId: number,
    DropdownList: any,
    DropdownListData: any,
    DropdownListDataTemp: any,
    UpdateExtendedAttributesArray: any,
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string,
    DropdownListDefaultValue: any
}
@observer
class ExtendedAttributesComponent extends React.Component<any, IAdditionalInformation> {
    MaterialMasterListObj: MaterialMasterService;
    ItemMasterRequestServiceObj: ItemMasterRequestService;
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.MaterialMasterListObj = new MaterialMasterService();
        this.ItemMasterRequestServiceObj = new ItemMasterRequestService();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            dropdownData: [],
            IndustryID: 0,
            IndustryName: '',
            AccountID: 0,
            TenantId: 0,
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            DropdownList: [],
            DropdownListData: [],
            DropdownListDataTemp: [],
            DropdownListDefaultValue: [],
            UpdateExtendedAttributesArray: []
        }
    }
    IndustriesAutoComplete = async (prefix: string) => {
        // 
        if (prefix === "") {
            this.setState({ IndustryID: 0, IndustryName: "", DropdownList: [], DropdownListData: [], DropdownListDataTemp: [], DropdownListDefaultValue: [], dropdownData: [] })
        }
        let IndustriesEntityObject = {
            prefix: prefix,
            LoginAccountId: this.UserInfo.AccountID,
            LoginUserId: this.UserInfo.UserID,
            LoginTanentId:this.UserInfo.TenantID
        }
        // const res: any = await this.MaterialMasterListObj.getIndustriesService(IndustriesEntityObject);
        // var getData = JSON.parse(res.data.entityObject.result);
        // var tempData = [];
        // if (res.status === 200) {
        //     for (var i = 0; i < getData.length; i++) {
        //         tempData.push({ key: getData[i].IndustryID, value: getData[i].IndustryName })
        //     }
        // }
        // this.setState({ dropdownData: tempData });
    }
    onSelectIndustries = async (data: IKeyValueData[]) => {
         
        var IndustryID = data[0].key;
        this.setState({ IndustryID: data[0].key, IndustryName: data[0].value })
        
        let GetExtendedAttributes = {
            MaterialMasterID: this.props.MMID,
            LanguageType: 'en',
            GEN_IndustryID: IndustryID,
            AccountID: this.state.AccountID,
            TenantId: this.state.TenantId,
            LoginAccountId: this.UserInfo.AccountID,
            LoginUserId: this.UserInfo.UserID,
            LoginTanentId: this.UserInfo.TenantID
        }
        const res: any = await this.ItemMasterRequestServiceObj.GetExtendedAttributesService(GetExtendedAttributes);
         
        var getData = JSON.parse(res.data.entityObject.result);
        this.setState({ DropdownList: getData.Table, DropdownListData: getData.Table1 });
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
    getDataFromSticky(val: boolean) {
        this.setState({ sticky_show: val })
    }
    DataFilter = async (mapData: any, lookUpdata: any) => {
        // 
        var FilterdData = lookUpdata.filter(function (data: any) {
            return data.MM_MST_Attribute_ID === mapData.MM_MST_Attribute_ID;
        });
        // 
        this.setState({ DropdownListDataTemp: FilterdData })
        this.forceUpdate();

    }
    SelectIndustry = (event: any, DropdownListDataTemp: any) => {
         
        var index = DropdownListDataTemp.findIndex((item: any) => item.KeyText === event);
        var array = DropdownListDataTemp[index];
        var tempArray = this.state.UpdateExtendedAttributesArray;
        if (tempArray.length === 0) {
            tempArray.push({
                "MM_MST_Material_ID": this.props.MMID,
                "MM_MST_AttributeLookup_ID": array.KeyValue,
                "MM_MST_Attribute_ID": array.MM_MST_Attribute_ID,
                "AttributeValue": array.KeyText
            })
            this.setState({ UpdateExtendedAttributesArray: tempArray })
        }
        else {
            var i = this.state.UpdateExtendedAttributesArray.findIndex((item: any) => item.MM_MST_Attribute_ID === array.MM_MST_Attribute_ID);
            if (i !== -1) {
                tempArray.splice(i, 1);
                tempArray.push({
                    "MM_MST_Material_ID": this.props.MMID,
                    "MM_MST_AttributeLookup_ID": array.KeyValue,
                    "MM_MST_Attribute_ID": array.MM_MST_Attribute_ID,
                    "AttributeValue": array.KeyText
                });
                this.setState({ UpdateExtendedAttributesArray: tempArray })
            }
            else {
                tempArray.push({
                    "MM_MST_Material_ID": this.props.MMID,
                    "MM_MST_AttributeLookup_ID": array.KeyValue,
                    "MM_MST_Attribute_ID": array.MM_MST_Attribute_ID,
                    "AttributeValue": array.KeyText
                });
                this.setState({ UpdateExtendedAttributesArray: tempArray })
            }
        }
    }
    UpdateExtendedAttributes = async () => {
         
        if (this.props.MMID === 0) {
            this.stickyText(true, 'error', 'Error', this.props.t('EditItemMasterRequest_StickyMsg.Please_Save_Basic_SKU_Details'));
            return false;
        }
        // encryption
        var encryptedText = AesEncryption.encrypt(this.state.UpdateExtendedAttributesArray);

        let UpdateExtendedAttributesEntityObject = {
            DataJson: encryptedText,
            MM_MST_Material_ID: this.props.MMID,
            IndustryID: this.state.IndustryID,
            UserID: this.UserInfo.UserID,
            TenantiD: this.state.TenantId,
            LoginAccountId: this.UserInfo.AccountID,
            LoginUserId: this.UserInfo.UserID,
            LoginTanentId: this.UserInfo.TenantID
        }
        // const res: any = await this.ItemMasterRequestServiceObj.UpdateExtendedAttributesServices(UpdateExtendedAttributesEntityObject);
        // if (res.status === 200) {
        //     var getData = JSON.parse(res.data.entityObject.result);
        //     var ID = getData.Table[0].N;
        //     if (ID === 1) {
        //         this.stickyText(true, 'error', 'error', this.props.t('EditItemMasterRequest_StickyMsg.Cant_update_as_PO_Mapped'));
        //         setTimeout(() => {
        //             this.componentDidMount();
        //         }, 3000);
        //     }
        //     else if (ID === 2) {
        //         this.stickyText(true, 'success', 'success', this.props.t('EditItemMasterRequest_StickyMsg.Saved_Successfully'));
        //         setTimeout(() => {
        //             this.componentDidMount();
        //         }, 3000);
        //     }
        //     else {
        //         this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        //     }
        // }
        // else {
        //     this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        // }
    }
    componentDidMount = async () => {
        // if (!isNaN(this.props.MMID)) {
        //     const res: any = await ItemMasterRequestStoreCreation.getBasicMaterialStore();
        //     this.setState({ AccountID: res[0].AccountID, TenantId: res[0].TenantID, sticky_show: false })
        //     let UpdateExtendedAttributesEntityObject = {
        //         MaterialMasterID: this.props.MMID,
        //         AccountID: this.state.AccountID,
        //         TenantId: this.state.TenantId,
        //         LoginAccountId: this.UserInfo.AccountID,
        //         LoginUserId: this.UserInfo.UserID,
        //         LoginTanentId: this.UserInfo.TenantID
        //     }
        //     const res1: any = await this.ItemMasterRequestServiceObj.GetExtendedAttributesOnLoadService(UpdateExtendedAttributesEntityObject);
        //     if (res1.status === 200) {
        //         var AttributesData = JSON.parse(res1.data.entityObject.result);
        //         AttributesData = AttributesData ? AttributesData : 0
        //         if (AttributesData) {
        //             var AttributesType = AttributesData.Table
        //             this.setState({
        //                 IndustryID: AttributesType[0].IndustryID,
        //                 IndustryName: AttributesType[0].IndustryName,
        //                 DropdownList: AttributesData.Table1,
        //                 DropdownListData: AttributesData.Table2,
        //                 DropdownListDefaultValue: AttributesData.Table3,
        //                 sticky_show: false
        //             })
        //         }
        //         else {
        //             this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.No_Data_Found'));
        //         }
        //     }
        //     else {
        //         this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        //     }
        // }
    }
    public render() {
        // 
        const { DropdownList, DropdownListData, DropdownListDataTemp, DropdownListDefaultValue}  = this.state;
        const { t } = this.props;
        ////console.log(this.state.UpdateExtendedAttributesArray);
        return (
            <div>
                <Content>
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
                    <div >
                        <Row gutter={16}>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <Autocomplete
                                        options={this.state.dropdownData}
                                        defaultValue={this.state.IndustryName}
                                        onValueSelect={this.onSelectIndustries}
                                        AutocompleteOnChange={this.IndustriesAutoComplete}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        key={this.state.IndustryName}
                                        label={t('EditItemMasterRequest.Industry')}
                                    />
                                    <SearchOutlined className="Icon_Align" />
                                </div>
                            </Col>
                            {
                                DropdownList.length ? DropdownList.map((DL: any) =>
                                    <>
                                        {
                                            DropdownListDefaultValue.length ? DropdownListDefaultValue.map((DDV: any) => {
                                                if (DL.MM_MST_Attribute_ID === DDV.MM_MST_Attribute_ID) {
                                                    return (
                                                        <>
                                                            <Col className="gutter-row" span={6}>
                                                                <div className="divFlex">
                                                                    <Select defaultValue={DDV.keyText} style={{ width: 120 }} placeholder={DL.UILabelText} onClick={() => this.DataFilter(DL, DropdownListData)} onChange={(event: any) => this.SelectIndustry(event, DropdownListDataTemp)}>
                                                                        {DropdownListDataTemp.map((DLD: any) =>
                                                                            <Option key={DLD.KeyText} value={DLD.KeyText} >{DLD.KeyText}</Option>
                                                                        )}
                                                                    </Select>
                                                                    <SearchOutlined className="Icon_Align" />
                                                                    <label className="required-label-dropdown-label">{DL.UILabelText}</label>
                                                                </div>
                                                            </Col>
                                                        </>
                                                    )
                                                }
                                                else {
                                                    return (<></>)
                                                }
                                            }
                                            )
                                                :
                                                <>
                                                    <Col className="gutter-row" span={6}>
                                                        <div className="divFlex">
                                                            <Select style={{ width: 120 }} placeholder={DL.UILabelText} onClick={() => this.DataFilter(DL, DropdownListData)} onChange={(event: any) => this.SelectIndustry(event, DropdownListDataTemp)}>
                                                                {DropdownListDataTemp.map((DLD: any) =>
                                                                    <Option key={DLD.KeyText} value={DLD.KeyText} >{DLD.KeyText}</Option>
                                                                )}
                                                            </Select>
                                                            <SearchOutlined className="Icon_Align" />
                                                            <label className="required-label-dropdown-label">{DL.UILabelText}</label>
                                                        </div>
                                                    </Col>
                                                </>
                                        }
                                    </>
                                )
                                    :
                                    null
                            }
                            <Col className="gutter-row " span={3}>
                                <div className="btn__align">
                                    <Button onClick={() => this.UpdateExtendedAttributes()}>{t('EditItemMasterRequest.Save')} <SaveOutlined /></Button>
                                </div>
                            </Col>
                        </Row>
                    </div>
                </Content>
            </div>
        );
    }
}
export default withTranslation()(ExtendedAttributesComponent)
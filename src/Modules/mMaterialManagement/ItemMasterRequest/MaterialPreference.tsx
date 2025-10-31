import 'antd/dist/antd.css';
import { Layout, Row, Col, Button } from 'antd';
import { SaveOutlined } from '@ant-design/icons';
import { observer } from 'mobx-react';
import React from 'react';
import { ItemMasterRequestService } from './ItemMasterRequestService.service';
import { AesEncryption } from '../../../common/EncryptionDecryption/EncDec';
import { LoginStoreCreation } from './../../General/Login/LoginStore.store';
import StickyText from '../../../common/StickyText/StickyText';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { withTranslation } from 'react-i18next';
const { Content } = Layout;

interface IKeyValueData {
    key: number,
    value: string
}
interface IState {
    dropdownData: IKeyValueData[],
    PreferenceData: any;
    UserID: number,
    TenantID: number,
    TenantName: string,
    MTypeID: number,
    MTypeDesc: string,
    SLED: string,
    FEFO: string,
    FIFO: string,
    LIFO: string,
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string,
    FIFO_d: boolean,
    LIFO_d: boolean
}

@observer
 class MaterialPreference extends React.Component<any, IState> {
    ItemMasterRequestServiceObj: ItemMasterRequestService;
    DataJSON: any = [];
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.ItemMasterRequestServiceObj = new ItemMasterRequestService();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            UserID: 0,
            dropdownData: [],
            PreferenceData: [],
            TenantID: 0,
            TenantName: '',
            MTypeID: 0,
            MTypeDesc: '',
            SLED: '',
            FEFO: '',
            FIFO: '',
            LIFO: '',
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            FIFO_d: false,
            LIFO_d: false
        }
    }

    async SaveMaterialPreference() {
         
        var SLED = this.state.SLED;
        var FEFO = this.state.FEFO;
        var FIFO = this.state.FIFO;
        var LIFO = this.state.LIFO;
        if (SLED === "" && FEFO === "" && FIFO === "" && LIFO === "") {
            this.stickyText(true,'warning','Warning',this.props.t('EditItemMasterRequest_StickyMsg.Please_Enter_Picking_Strategy_Sequence_Numbers'));
            return false;
        }
        if ((SLED === FEFO) && (SLED !== "" && FEFO !== "")) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.Sequence_No_should_be_unique'));
            return false;
        }
        if ((SLED === FIFO) && (SLED !== "" && FIFO !== "")) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.Sequence_No_should_be_unique'));
            return false;
        }
        if ((SLED === LIFO) && (SLED !== "" && LIFO !== "")) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.Sequence_No_should_be_unique'));
            return false;
        }
        if ((FEFO === FIFO) && (FEFO !== "" && FIFO !== "")) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.Sequence_No_should_be_unique'));
            return false;
        }
        if ((FEFO === LIFO) && (FEFO !== "" && LIFO !== "")) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.Sequence_No_should_be_unique'));
            return false;
        }
        if (SLED) {
            var SLEDNo = parseInt(SLED)
            if (SLEDNo < 1) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.Please_enter_valid_SLED_No'));
                return false;
            }
        }
        if (FEFO) {
            var FEFONo = parseInt(FEFO)
            if (FEFONo < 1) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.Please_enter_valid_FEFO_No'));
                return false;
            }
        }
        if (FIFO) {
            var FIFONo = parseInt(FIFO)
            if (FIFONo < 1) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.Please_enter_valid_FIFO_No'));
                return false;
            }
        }
        if (LIFO) {
            var LIFONo = parseInt(LIFO)
            if (LIFONo < 1) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.Please_enter_valid_LIFO_No'));
                return false;
            }
        }
        //return false;
        this.DataJSON = [
            {
                "Value": this.state.SLED,
                "GEN_MST_OrgEntity_ID": "3",
                "EntityID": this.props.MMID,
                "GEN_MST_PreferenceGroup_ID": "1",
                "GEN_MST_Preference_ID": "1",
                "GEN_MST_PreferenceOption_ID": "2",
                "GEN_TRN_Preference_ID": "0"
            },
            {
                "Value": this.state.FEFO,
                "GEN_MST_OrgEntity_ID": "3",
                "EntityID": this.props.MMID,
                "GEN_MST_PreferenceGroup_ID": "1",
                "GEN_MST_Preference_ID": "1",
                "GEN_MST_PreferenceOption_ID": "3",
                "GEN_TRN_Preference_ID": "0"
            },
            {
                "Value": this.state.FIFO === '' ? "0" : this.state.FIFO,
                "GEN_MST_OrgEntity_ID": "3",
                "EntityID": this.props.MMID,
                "GEN_MST_PreferenceGroup_ID": "1",
                "GEN_MST_Preference_ID": "1",
                "GEN_MST_PreferenceOption_ID": "4",
                "GEN_TRN_Preference_ID": "0"
            },
            {
                "Value": this.state.LIFO === '' ? "0" : this.state.LIFO,
                "GEN_MST_OrgEntity_ID": "3",
                "EntityID": this.props.MMID,
                "GEN_MST_PreferenceGroup_ID": "1",
                "GEN_MST_Preference_ID": "1",
                "GEN_MST_PreferenceOption_ID": "5",
                "GEN_TRN_Preference_ID": "0"
            }
        ]

        // encryption
        // var encryptedText = AesEncryption.encrypt(this.DataJSON);

        // let SaveMaterialPreferenceEntityObject = {
        //     DataJSON: encryptedText,
        //     LoggedInUserID: this.UserInfo.UserID,
        //     LoginAccountId: this.UserInfo.AccountID,
        //     LoginUserId: this.UserInfo.UserID,
        //     LoginTanentId: this.UserInfo.TenantID
        // }

        // const res: any = await this.ItemMasterRequestServiceObj.SaveUpdateMaterialPreferencesService(SaveMaterialPreferenceEntityObject);
        // if (res.status === 200) {
             
        //     var result = res.data.entityObject.result;
        //     if (result === 'success') {
        //         this.stickyText(true, 'success', 'Success', this.props.t('EditItemMasterRequest_StickyMsg.SKU_Preferences_are_saved_successfully'));
        //         return false;
        //     }
        // }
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
    public handleChange = (e: any) => {
         
        if (e.target.value === '0') {
            this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.Preference_cannot_be_Zero'));
            this.setState({ ...this.state, [e.target.name]: '', sticky_show: false })
            return false
        }
        const re = /^[0-9]*$/;
        if (!re.test(e.target.value)) {
            return false;
        }
        var isnum = parseInt(e.target.value);
        if (e.target.value !== "") {
            if (isNaN(isnum)) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.Please_Enter_Number'));
                return false
            }
        }
        this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false })
        if (e.target.name === 'FIFO' && e.target.value !== "") {
            this.setState({ LIFO_d: true, LIFO: '' })
        }
        if (e.target.name === 'FIFO' && e.target.value === "") {
            this.setState({ LIFO_d: false, LIFO: '' })
        }
        if (e.target.name === 'LIFO' && e.target.value !== "") {
            this.setState({ FIFO_d: true, FIFO: '' })
        }
        if (e.target.name === 'LIFO' && e.target.value === "") {
            this.setState({ FIFO_d: false, FIFO: '' })
        }
    }
    async componentDidMount() {
        let GetMaterialPreferenceEntityObject = {
            MaterialMasterID: this.props.MMID,
            LoginAccountId: this.UserInfo.AccountID,
            LoginUserId: this.UserInfo.UserID,
            LoginTanentId: this.UserInfo.TenantID
        }
        // const res: any = await this.ItemMasterRequestServiceObj.GetMaterialPreferenceService(GetMaterialPreferenceEntityObject);
         
        // if (res.status === 200) {
        //     var tempData = JSON.parse(res.data.entityObject.result);
        //     var PreferenceData = tempData.Table3;
        //     if (PreferenceData.length) {
        //         var SLED, FEFO, FIFO, LIFO = ''
        //         var SLEDIndex = PreferenceData.findIndex((obj: any) => obj.OptionLabel === "SLED");
        //         var FEFOIndex = PreferenceData.findIndex((obj: any) => obj.OptionLabel === "FEFO");
        //         var FIFOIndex = PreferenceData.findIndex((obj: any) => obj.OptionLabel === "FIFO");
        //         var LIFOIndex = PreferenceData.findIndex((obj: any) => obj.OptionLabel === "LIFO");
        //         if (SLEDIndex >= 0) {
        //             SLED = PreferenceData[SLEDIndex].Value
        //         }
        //         else {
        //             SLED = '';
        //         }
        //         if (FEFOIndex >= 0) {
        //             FEFO = PreferenceData[FEFOIndex].Value
        //         }
        //         else {
        //             FEFO = '';
        //         }
        //         if (FIFOIndex >= 0) {
        //             FIFO = PreferenceData[FIFOIndex].Value
        //         }
        //         else {
        //             FIFO = '';
        //         }
        //         if (LIFOIndex >= 0) {
        //             LIFO = PreferenceData[LIFOIndex].Value
        //         }
        //         else {
        //             LIFO = '';
        //         }
        //         this.setState({
        //             SLED: SLED,
        //             FEFO: FEFO,
        //             FIFO: FIFO,
        //             LIFO: LIFO
        //         })
        //     }
        // }
    }
    public render() {
         
        const { t } = this.props;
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
                            <Col className="gutter-row" >
                                <label>{t('EditItemMasterRequest.Picking_Strategy')}</label>
                            </Col>
                        </Row>
                        <Row gutter={16}>

                            <Col className="gutter-row" span={5}>
                                <div className="divFlex">
                                    <input type="text" required autoComplete="off"
                                        name="SLED"
                                        onChange={this.handleChange}
                                        maxLength={3}
                                        value={this.state.SLED === '0' ? '' : this.state.SLED}
                                    />
                                    <label>{t('EditItemMasterRequest.SLED')}</label>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={5}>
                                <div className="divFlex">
                                    <input type="text" required autoComplete="off"
                                        name="FEFO"
                                        onChange={this.handleChange}
                                        maxLength={3}
                                        value={this.state.FEFO === '0' ? '' : this.state.FEFO}
                                    />
                                    <label>{t('EditItemMasterRequest.FEFO')}</label>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={5}>
                                <div className="divFlex">
                                    <input type="text" required autoComplete="off"
                                        name="FIFO"
                                        onChange={this.handleChange}
                                        maxLength={3}
                                        value={this.state.FIFO === '0' ? '' : this.state.FIFO}
                                        disabled={this.state.FIFO_d}
                                    />
                                    <label>{t('EditItemMasterRequest.FIFO')}</label>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={5}>
                                <div className="divFlex">
                                    <input type="text" required autoComplete="off"
                                        name="LIFO"
                                        onChange={this.handleChange}
                                        maxLength={3}
                                        value={this.state.LIFO === '0' ? '' : this.state.LIFO}
                                        disabled={this.state.LIFO_d}
                                    />
                                    <label>{t('EditItemMasterRequest.LIFO')}</label>
                                </div>
                            </Col>
                            <Col className="button-alignment" span={2}></Col>
                            <Col className="button-alignment" span={2}>
                                <div className="btn__align">
                                    <Button onClick={() => this.SaveMaterialPreference()}>{t('EditItemMasterRequest.Save')} <SaveOutlined /></Button>
                                </div>
                            </Col>
                        </Row>
                    </div>
                </Content>
            </div>
        );
    }
}
export default  withTranslation()(MaterialPreference) 
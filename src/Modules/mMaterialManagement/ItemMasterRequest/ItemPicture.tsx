import 'antd/dist/antd.css';
import { Layout, Row, Col, Button } from 'antd';
import { SaveOutlined } from '@ant-design/icons';
import { observer } from 'mobx-react';
import React from 'react';
import { ItemMasterRequestService } from './ItemMasterRequestService.service';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import StickyText from '../../../common/StickyText/StickyText';
import { withTranslation } from 'react-i18next';
import { ItemMasterRequestStoreCreation } from './ItemMasterRequestStore.store';
const { Content } = Layout;

export interface IItemPicture {
    ItemPicture: string,
    FileName: string,
    filename: string,
    file: any,
    filepath: string,
    base64URL: string
    baseURL: string
    StatebaseURL: string
    bitecode: string,
    spin_loading: boolean,
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string
    filetype: string,
    ItemPicturePath:string
}

@observer
class ItemPicture extends React.Component<any, IItemPicture> {
    ItemMasterRequestServiceObj: ItemMasterRequestService;
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.ItemMasterRequestServiceObj = new ItemMasterRequestService();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            ItemPicture: "",
            FileName: "",
            filename: "",
            file: [],
            base64URL: "",
            baseURL: "",
            filepath: "",
            StatebaseURL: "",
            bitecode: '',
            spin_loading: false,
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            filetype: '',
            ItemPicturePath:''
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
    getDataFromSticky(val: boolean) {
        this.setState({ sticky_show: val })
    }
    getBase64 = (file: any) => {
         
        return new Promise(resolve => {
            let reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => {
                var imgCode: any = "";
                imgCode = reader.result;
                var img_bin = imgCode.split(",")
                this.setState({ bitecode: img_bin[1], })
                resolve(this.state.StatebaseURL);
                var time = new Date();
                var date = time.getDate();
                var time1 = time.getHours();
                var sec = time.getSeconds();
                var datetime = date + '_' + time1 + '_' + sec;
                var imgName = file.name.split(".")
                var name = this.state.filename + "_" + datetime + "." + imgName[imgName.length - 1];
                this.setState({ FileName: name })
                return this.state.ItemPicture
            };
            return this.state.bitecode;
        });
    };

    handleFileInputChange = (e: any) => {
         
        let dataSize = e.target.files[0].size
        const myArray = e.target.files[0].name.split(".");
        var ErrorMessage = myArray[myArray.length - 1];
        if (dataSize < 5242880) {
            if (ErrorMessage !== "png" && ErrorMessage !== "jpg" && ErrorMessage !== "jpeg" && ErrorMessage !== "PNG" && ErrorMessage !== "JPEG" && ErrorMessage !== "JPG") {
                this.setState({ bitecode: "", FileName: "" })
                this.stickyText(true, 'error', 'Error', this.props.t('EditItemMasterRequest_StickyMsg.Please_Upload_Valid_Format_Image'));
                const file: any = document.querySelector('.file');
                if (file !== null) {
                    file.value = '';
                }
                this.forceUpdate();
                return false
            }
            this.setState({ filepath: e.target.files[0].name, filetype: ErrorMessage })
            this.setState({ ...this.state, [e.target.files[0]]: e.target.value, sticky_show: false })
            let { file } = this.state;
             
            file = e.target.files[0];
            // let fsize=file.size
            this.getBase64(file)
                .then(result => {
                    file["base64"] = result;
                })
                .catch(err => {
                });
            this.setState({
                file: e.target.files[0],
                filetype: ErrorMessage
            });
        }
        else {
            this.stickyText(true, 'error', 'Error', this.props.t('EditItemMasterRequest_StickyMsg.ImgUpload_File'));
            this.setState({
                file: "",
                filetype: ErrorMessage
            });
             
            const file: any = document.querySelector('.file');
            if (file !== null) {
                file.value = '';
            }
            this.forceUpdate();
        }
    };


    public ItemPicture = async () => {
         
        if (this.state.FileName === null || this.state.FileName === undefined || this.state.FileName === '') {
            if (this.state.filename === null || this.state.filename === undefined || this.state.filename === '') {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.Please_Select_Image'));
                return false;
            }
        }
        let ItemPictureEntityobject = {
            'materialMasterID': this.props.MMID,
            'fileName': this.state.bitecode === "" ? this.state.filename : this.state.FileName,
            'imageurl': this.state.bitecode,
            'type': this.state.filetype
        }
        const res: any = await this.ItemMasterRequestServiceObj.SaveItemPictureService(ItemPictureEntityobject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var ID = Number(getData);
            if (ID === 1) {
                setTimeout(() => {
                    this.stickyText(true, 'success', 'Success', this.props.t('EditItemMasterRequest_StickyMsg.Item_Picture_Saved_Successfully'));
                }, 1000)
                let ItemMasterRequestEntityObject = {
                    MaterialMasterID: this.props.MMID,
                    AccountID_New: this.UserInfo.AccountID,
                    LoginAccountId: this.UserInfo.AccountID,
                    LoginUserId: this.UserInfo.UserID,
                    LoginTanentId: this.UserInfo.TenantID
                };
                await ItemMasterRequestStoreCreation.getPageLoadDataStore(ItemMasterRequestEntityObject);
                await this.componentDidMount();
            }
            else {
                this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
            }
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        }
    }
    componentDidMount = async () => {
        let ItemMasterRequestEntityObject = {
            "materialMasterID": this.props.MMID
        }
        const getData: any = await this.ItemMasterRequestServiceObj.GetItemPictureService(ItemMasterRequestEntityObject);
        var temp = JSON.parse(getData.data?.result?.userInfo)
        if (getData.data.result === null || getData.data.result === undefined) {
            return false
        }
        else {
            this.setState({ filepath: temp, ItemPicturePath: getData.data.result.base64Image, sticky_show: false })
        }
    }
    public render() {         
        const { t } = this.props;
        return (
            <div>
                <Content>
                    <div >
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
                        <Row gutter={16}>
                            <Col span={8}>
                                <input
                                    type="file"
                                    name="file"
                                    className='file'
                                    defaultValue={this.state.filename}
                                    onChange={this.handleFileInputChange}
                                    accept="image/jpg, image/png"
                                    disabled
                                />
                                <br />
                                <span className='txt-clr' style={{ fontSize: "9px", fontWeight: 600, }}> {t('EditItemMasterRequest.Item_Picture')}</span>
                                {
                                    this.state.FileName === "" ?
                                        <span className="account_img_path">{this.state.filename} </span>
                                        :
                                        <></>
                                }
                            </Col>
                            <Col>
                                {
                                    (this.state.filepath === undefined || this.state.filepath === null || this.state.filepath === "") ? ''
                                        :
                                        <img src={"data:image/png;base64," + this.state.ItemPicturePath} alt="Item Pic" style={{ 'height': '40px', 'width': '200px' }} />
                                }
                            </Col>
                        </Row>
                        <Row gutter={16}>
                            <Col className="gutter-row" span={21}></Col>
                            <Col className="gutter-row IsButtonRequired" span={3}>
                                <div className="btn__align">
                                    <Button onClick={this.ItemPicture}>{t('EditItemMasterRequest.Save')} <SaveOutlined /></Button>
                                </div>
                            </Col>
                        </Row>
                    </div>
                </Content>
            </div>
        );
    }
}
export default withTranslation()(ItemPicture)
import 'antd/dist/antd.css';
import { Layout, Row, Col, Button, Table } from 'antd';
import { SaveOutlined, SearchOutlined } from '@ant-design/icons';
import { observer } from 'mobx-react';
import React from 'react';
import { ItemMasterRequestService } from './ItemMasterRequestService.service';
import { DropdownService } from '../../../common/Services/MasterDataAutoComplete/DropdownService.service';
import { MaterialMasterService } from '../MaterialMasterList/MaterialMasterService.service';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { ItemMasterRequestStoreCreation } from './ItemMasterRequestStore.store';
// import { t } from 'i18next';
import StickyText from '../../../common/StickyText/StickyText';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
const { Content } = Layout;

interface IKeyValueData {
    key: number,
    value: string
}
interface ISupplierAttachments {
    dropdownData: IKeyValueData[],
    selectedKey: number,
    SupplierID: number,
    SupplierName: string,
    FileTypeID: number,
    FileType: string,
    FileName: string,
    filename: string,
    file: any,
    filepath: string,
    base64URL: string
    baseURL: string
    StatebaseURL: string
    bitecode: string,
    SupplierAttachment: string,
    spin_loading: boolean,
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string

}
@observer
class SupplierAttachmentsComponent extends React.Component<any, ISupplierAttachments> {
    DropdownServiceobj: DropdownService;
    MaterialMasterListObj: MaterialMasterService;
    ItemMasterRequestServiceObj: ItemMasterRequestService;
    CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
    SupplierAttachmentsColumns: any = [];
    UserInfo: UserInfoEntity;
    BasicMaterailListTemp: any;
    constructor(props: any) {
        super(props);
        this.DropdownServiceobj = new DropdownService();
        this.MaterialMasterListObj = new MaterialMasterService();
        this.ItemMasterRequestServiceObj = new ItemMasterRequestService();
        this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            dropdownData: [],
            selectedKey: 0,
            SupplierID: 0,
            SupplierName: '',
            FileTypeID: 0,
            FileType: '',
            FileName: "",
            filename: "",
            file: [],
            base64URL: "",
            baseURL: "",
            filepath: "",
            StatebaseURL: "",
            bitecode: '',
            SupplierAttachment: "",
            spin_loading: false,
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
        };

        this.SupplierAttachmentsColumns = [
            { title: `${this.props.t('EditItemMasterRequest.Supplier')}`, dataIndex: "suppliername" },
            {
                title:  `${this.props.t('EditItemMasterRequest.File')}`, dataIndex: "filename",
                // render: (text: any, record: any, index: any) => (
                //     record.filepath ? <a href={END_POINT_S3_Bucket + '' + record.filepath} target="_blank" rel="noreferrer">{text}</a> : ''
                //     // <a href={record.ResourcePath1} target="blank">{text}</a>
                // ),
            }
        ]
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
                // var time = new Date();
                // var date = time.getDate();
                // var time1 = time.getHours();
                // var datetime = date + '_' + time1
                // var imgName = file.name.split(".")
                 
                var name = file.name //+ "_" + datetime + "." + imgName[imgName.length - 1];
                this.setState({ FileName: name })
                return this.state.SupplierAttachment
            };
            return this.state.bitecode;
        });
    };

    handleFileInputChange = (e: any) => {
         
        let dataSize = e.target.files[0].size
        if (dataSize < 5242880) {
            const myArray = e.target.files[0].name.split(".");
            var ErrorMessage = myArray[myArray.length - 1];
            if (ErrorMessage !== "png" && ErrorMessage !== "jpg" && ErrorMessage !== "jpeg" && ErrorMessage !== "PNG" && ErrorMessage !== "JPEG" && ErrorMessage !== "JPG" && ErrorMessage !== "doc" && ErrorMessage !== "pdf") {
                this.setState({ bitecode: "", FileName: "", })
                this.stickyText(true, 'error', 'Error', this.props.t('EditItemMasterRequest_StickyMsg.Valid_File'));
                const file: any = document.querySelector('.file');
                if (file !== null) {
                    file.value = '';
                }
                this.forceUpdate();
                return false
            }
            this.setState({ filepath: e.target.files[0].name })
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
                file: e.target.files[0]
            });
        }
        else {
            this.stickyText(true, 'error', 'Error', this.props.t('EditItemMasterRequest_StickyMsg.ImgUpload_File'));
            this.setState({
                file: ""
            });
             
            const file: any = document.querySelector('.file');
            if (file !== null) {
                file.value = '';
            }
            this.forceUpdate();
        }
    };

    SuppliersAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ SupplierID: 0, SupplierName: "", dropdownData: [], sticky_show: false })
        }
        let SuppliersEntityObject = {
            materialMasterID: this.props.MMID,
        }
        const res: any = await this.CommonAutoCompleteServicesObj.getMaterialParameterAutoCompleteService(SuppliersEntityObject);
        var getData = JSON.parse(res.data.result);
         
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].SupplierID, value: getData[i].SupplierName })
            }
            this.setState({ dropdownData: tempData, sticky_show: false });
        }
    }
    onSelectSuppliers = (data: IKeyValueData[]) => {
        this.setState({ SupplierID: data[0].key, SupplierName: data[0].value, dropdownData: [] })
    }
    AttachmentTypesAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ FileTypeID: 0, FileType: "", dropdownData: [], sticky_show: false })
        }
        let AttachmentTypesEntityObject = {
            accountID: this.UserInfo.AccountID,
            tenantID: this.UserInfo.TenantID
        }
        const res: any = await this.ItemMasterRequestServiceObj.getMaterialParameterAutoCompleteService(AttachmentTypesEntityObject);
        var getData = JSON.parse(res.data.result);
        //  
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.Table4.length; i++) {
                tempData.push({ key: getData.Table4[i].FileTypeID, value: getData.Table4[i].FileType })
            }
            this.setState({ dropdownData: tempData, sticky_show: false });
        }
    }
    onSelectAttachmentTypes = (data: IKeyValueData[]) => {
        this.setState({ FileTypeID: data[0].key, FileType: data[0].value, dropdownData: [] })
    }

    public SupplierAttachment = async () => {
         
        if (this.state.SupplierID === null || this.state.SupplierID === undefined || this.state.SupplierID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest.Please_select_Supplier'));
            return false;
        }
        if (this.state.FileTypeID === null || this.state.FileTypeID === undefined || this.state.FileTypeID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest.Please_select_Attachment_Type'));
            return false;
        }
        if (this.state.FileName === null || this.state.FileName === undefined || this.state.FileName === '') {
            if (this.state.filename === null || this.state.filename === undefined || this.state.filename === '') {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest.Please_select_Image_file'));
                return false;
            }
        }
        let SupplierAttachmentEntityobject = {
            SupplierId: this.state.SupplierID,
            AttachmentType: this.state.FileTypeID,
            MaterialMasterID: this.props.MMID,
            AppSSOAccountID: this.UserInfo.AppSSoAccountID,
            fileName: this.state.bitecode === "" ? this.state.filename : this.state.FileName,
            LoginUserId: this.UserInfo.UserID,
            bitecode: this.state.bitecode
        }
        // const res: any = await this.ItemMasterRequestServiceObj.SupplierAttachmentService(SupplierAttachmentEntityobject);
        // if (res.status === 200) {
        //     var getData = JSON.parse(res.data.entityObject.result);
        //     getData = JSON.parse(res.data.entityObject.result);
        //     var ID = getData.Table[0].N;
        //     if (ID === 1) {
        //         this.stickyText(true, 'success', 'Success', this.props.t('EditItemMasterRequest.Image_File_Successfully_Saved'));
        //         //return false;
        //     }
        //     else {
        //         this.stickyText(true, 'error', 'Error', this.props.t('EditItemMasterRequest.Error_While_uploading'));
        //     }
        //     setTimeout(() => {
        //         this.componentDidMount();
        //     }, 3000)
        // }
    }
    componentDidMount = async () => {
         
        const file: any = document.querySelector('.file');
        if (file !== null) {
            file.value = '';
        }
        this.setState({
            FileTypeID: 0, FileType: '', SupplierID: 0, SupplierName: ''
        })
        // if (!isNaN(this.props.MMID)) {
        //     const BasicMaterailListTemp1: any = await ItemMasterRequestStoreCreation.getSupplierDetailsStore();
             
        //     this.BasicMaterailListTemp = BasicMaterailListTemp1[0]
        //     // this.setState({ sticky_show: false });
        // }
        // let GetSupplierAttachmentEntityObject = {
        //     MaterialMasterID: this.props.MMID,
        //     AppSSOAccountID: this.UserInfo.AppSSoAccountID
        // }
        // const GetData: any = await ItemMasterRequestStoreCreation.GetSupplierAttachmentStore(GetSupplierAttachmentEntityObject)
        // if (GetData.length === 0) {
        //     // this.stickyText(true, 'error', 'Error', "No data found");
        // }
    }
    public render() {
        //  const { t } = this.props;
        const { SupplierAttachments } = ItemMasterRequestStoreCreation;
        //  let SupplierAttachmentPath = END_POINT_S3_Bucket + ''+this.state.filepath;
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
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <Autocomplete
                                        options={this.state.dropdownData}
                                        defaultValue={this.state.SupplierName}
                                        onValueSelect={this.onSelectSuppliers}
                                        AutocompleteOnChange={this.SuppliersAutoComplete}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        key={this.state.SupplierName}
                                        label={this.props.t('EditItemMasterRequest.Supplier')}
                                        disabled
                                    />
                                    <SearchOutlined className="Icon_Align" />
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <Autocomplete
                                        options={this.state.dropdownData}
                                        defaultValue={this.state.FileType}
                                        onValueSelect={this.onSelectAttachmentTypes}
                                        AutocompleteOnChange={this.AttachmentTypesAutoComplete}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        key={this.state.FileType}
                                        label={this.props.t('EditItemMasterRequest.Attachment_Type')}
                                        disabled
                                    />
                                    <SearchOutlined className="Icon_Align" />
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            <Col span={6}>
                                <input
                                    type="file"
                                    name="file"
                                    className='file'
                                    defaultValue={this.state.filename}
                                    onChange={this.handleFileInputChange}
                                    accept="image/jpg, image/png,application/pdf,.docx,.doc"
                                    disabled
                                />
                            </Col>
                            <Col className="gutter-row IsButtonRequired" span={6}>
                                <div className="btn__align">
                                    <Button onClick={this.SupplierAttachment}>{this.props.t('EditItemMasterRequest.Save')} <SaveOutlined /></Button>
                                </div>
                            </Col>
                        </Row>
                        {/* <Row gutter={16}>
                            <Col className="gutter-row" span={21}>
                            </Col>
                            <Col className="gutter-row " span={3}>
                                <div className="btn__align">
                                    <Button onClick={this.SupplierAttachment}>Save <SaveOutlined /></Button>
                                </div>
                            </Col>
                        </Row> */}
                        <Row gutter={16}>
                            <Col span={24}>
                                <Table
                                    rowKey=""
                                    columns={this.SupplierAttachmentsColumns}
                                    dataSource={SupplierAttachments}
                                    pagination={{
                                        pageSizeOptions: pageSizeOptions,
                                        showSizeChanger: true,
                                        defaultPageSize: 25,
                                        hideOnSinglePage: SupplierAttachments !== undefined ? SupplierAttachments.length <= 25 ? true : false : true
                                    }}
                                />
                            </Col>
                        </Row>
                    </div>
                </Content>
            </div>
        );
    }
}

export default  withTranslation()(SupplierAttachmentsComponent)
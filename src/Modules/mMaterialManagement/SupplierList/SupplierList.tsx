import { Component } from 'react';
import { observer } from 'mobx-react';
import 'antd/dist/antd.css';
import { Layout, Row, Col, Button, Tooltip, Table, Card } from 'antd';
import { SearchOutlined, FileExcelOutlined, PlusOutlined, EyeOutlined, DeleteOutlined } from '@ant-design/icons';
import { NavLink, Link } from 'react-router-dom';

import { SupplierListStoreCreation } from './SupplierListStore.store';
import { Service } from '../../../common/axiosSetup';
import { DropdownService } from '../../../common/Services/MasterDataAutoComplete/DropdownService.service';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import StickyText from '../../../common/StickyText/StickyText';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import XLSX from 'xlsx-color';
import { Excel, pageSizeOptions } from './../../../Auth/Api/Env'
import { SupplierListService } from './SupplierListService.service';
import { AesEncryption } from '../../../common/EncryptionDecryption/EncDec';
import ImportExcel from '../../../common/ImportExcel/ImportExcel';
import { SupplierExcelSampleTemplate } from '../../../common/SampleTemplates/SupplierExcelSampleTemplate';
import {
    IDetailsProps,
    SupplierListEntityObject,
    TenantDropdownEntityObject,
    SupplierDropdownEntityObject,
    AccountDropdownEntityObject,
    ImportSupplierDataEntityObject,
    DeleteSupplierEntityObject
} from "./SupplierListUtils";
import { withTranslation } from 'react-i18next';
import { UserInfoEntity } from './../../General/Login/LoginUtils';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import DeleteConfirmationComponent from '../../../common/DeleteConfirmationComponent/DeleteConfirmationComponent';

const { Content } = Layout;


interface IKeyValueData {
    key: number,
    value: string
}
interface IState {
    dropdownData: IKeyValueData[],
    selectedKey: number
}

@observer
class SupplierList extends Component<any, IDetailsProps, IState> {

    Service: Service;
    DropdownServiceobj: DropdownService;
    SupplierListServiceobj: SupplierListService;
    CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
    columns: any = [];
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        this.DropdownServiceobj = new DropdownService();
        this.SupplierListServiceobj = new SupplierListService();
        this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            SupplierList: [],
            AccountDropdownData: [],
            TenantDropdownData: [],
            SupplierDropdownData: [],
            SupplierIDArray: [],
            SupplierIDs: "",
            sticky_show: false,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',
            TenantID: 0,
            TenantName: '',
            AccountID: 0,
            Account: '',
            SupplierID: 0,
            SupplierName: '',
            SupplierCode: '',
            AccountID_New: this.UserInfo.AccountID,
            UserTypeID: this.UserInfo.UserTypeID,
            TenantID_New: this.UserInfo.TenantID,
            textDisable: false,
            DeleteConfirmationShow: false,
            DeleteMessage: "",
            DeleteMessageTitle: '',
        }

        this.columns = [
            { title: `${this.props.t('SupplierList.Account')}`, dataIndex: 'Account' },
            { title: `${this.props.t('SupplierList.SupplierName')}`, dataIndex: 'SupplierName' },
            { title: `${this.props.t('SupplierList.Supplier_Code')}`, dataIndex: 'SupplierCode' },
            // { title: `${this.props.t('SupplierList.Account')}`, dataIndex: 'Account'},
            { title: `${this.props.t('SupplierList.Tenant')}`, dataIndex: 'TenantName'},
            // { title: `${this.props.t('SupplierList.Tenant_Code')}`, dataIndex: 'TenantCode' },
            // { title: `${this.props.t('SupplierList.Status')}`, dataIndex: 'Supplierstatus' },
            {
                title: `${this.props.t('SupplierList.View')}`,
                dataIndex: '',
                key: 'x',
                align: 'center',
                render: (text: any, record: any, index: any) =>
                    <Link to={`${`./EditSupplierRequest`}/${record.SupplierID}`}>
                        <span><Tooltip placement="left" title={this.props.t('SupplierList.View')}>
                            <EyeOutlined />
                        </Tooltip>
                        </span>
                    </Link>,
            },
            // {
            //     title: `${this.props.t('SupplierList.Delete')}`,
            //     dataIndex: "",
            //     align: 'center',
            //     render: (text: any, record: any, index: any) => (
            //         <span onClick={() => this.DeletesupplierShow(record)}>
            //             <Tooltip placement="left" title={this.props.t('SupplierList.Delete')}>
            //                 <DeleteOutlined />
            //             </Tooltip>
            //         </span>
            //     ),
            // },
        ];
    }
    ClearDropdownData = () => {
        this.setState({
            AccountDropdownData: [],
            TenantDropdownData: [],
            SupplierDropdownData: [],
            sticky_show: false
        })
    }
    async DeletesupplierShow(record: any) {
        this.setState({
            SupplierID: record.SupplierID,
            // UpdatedBy: this.UserInfo.UserID,
            DeleteConfirmationShow: true,
            DeleteMessage: `${this.props.t('SupplierList_StickyMsg.Are_you_sure_you_want_to_delete_supplier')}`
        })
    }
    DeletesupplierData = async (deleteconfirmation: boolean) => {
        this.setState({ DeleteConfirmationShow: false })
        if (deleteconfirmation) {
            let DeleteSupplierEntityObject: DeleteSupplierEntityObject = {
                SupplierID: this.state.SupplierID,
                UpdatedBy: this.UserInfo.UserID,
                LoginAccountId: this.UserInfo.AccountID,
                LoginUserId: this.UserInfo.UserID,
                LoginTanentId: this.UserInfo.TenantID
            }
            const res: any = await this.SupplierListServiceobj.DeleteSupplierService(DeleteSupplierEntityObject);
            if (res.status === 200) {
                var getData = [];
                getData = JSON.parse(res.data.result)
                if (getData === 1) {
                    this.stickyText(true, 'success', 'Success', `${this.props.t('SupplierList_StickyMsg.Successfully_Deleted')}`);
                    setTimeout(() => {
                        this.componentDidMount();
                    }, 2000)
                }
                else if (getData === -1) {
                    this.stickyText(true, 'warning', 'Warning', `${this.props.t('SupplierList_StickyMsg.Supplier_Mapped')}`)
                }
                else {
                    this.stickyText(true, 'error', 'Error', "Error while Deletion")
                }
            }
        }
    }

    AccountAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ AccountID: 0, Account: '', TenantID: 0, TenantName: '', SupplierID: 0, SupplierName: '', sticky_show: false });
        }
        this.ClearDropdownData();
        let AccountDropdownEntityObject: AccountDropdownEntityObject = {
            AccountID: this.UserInfo.AccountID
        }
        const res: any = await this.CommonAutoCompleteServicesObj.getAccountDropdownService(AccountDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].AccountID, value: getData[i].Account })
            }
        }
        this.setState({ AccountDropdownData: tempData });
    }
    onSelectAccount = (data: IKeyValueData[]) => {
        this.setState({ AccountID: data[0].key, Account: data[0].value })
        this.ClearDropdownData();
    }

    TenantAutoComplete = async (prefix: string) => {
        var prefixA = prefix.split("-");
        prefix = prefixA[0];
        if (prefix === '') {
            this.setState({ TenantID: 0, TenantName: '', SupplierID: 0, SupplierName: '' });
        }
        this.ClearDropdownData();
        if (this.state.Account === '') {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('SupplierList_StickyMsg.Please_Select_Account')}`);
            return false;
        }
        let TenantDropdownEntityObject: TenantDropdownEntityObject = {
            AccountID: this.state.AccountID,
            prefix: prefix,
        }
        const res: any = await this.CommonAutoCompleteServicesObj.getTenantDropdown_Account_TenantService(TenantDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].TenantID, value: getData[i].TenantName })
            }
        }
        this.setState({ TenantDropdownData: tempData });
    }
    onSelectTenant = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantName: data[0].value })
        this.ClearDropdownData();
    }
    SupplierAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ SupplierID: 0, SupplierName: '' });
        }
        this.ClearDropdownData();
        if (this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('SupplierList_StickyMsg.Please_Select_Tenant')}`);
            return false;
        }
        let SupplierDropdownEntityObject: any = {
            prefix: prefix,
            AccountID: this.state.AccountID,
            TenantID: this.state.TenantID
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetSupplierDropdown_TenantService(SupplierDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].SupplierID, value: getData[i].SupplierName })
            }
        }
        this.setState({ SupplierDropdownData: tempData });
    }
    onSelectSupplier = (data: IKeyValueData[]) => {
        this.setState({ SupplierID: data[0].key, SupplierName: data[0].value })
        this.ClearDropdownData();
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
    export = async () => {
        var nameArr = [];
        var TenantName = "";
        var SupplierName = ""
        if (this.state.TenantName !== "") {
            nameArr = this.state.TenantName.split('-');
            TenantName = nameArr[0];
        }
        if (this.state.SupplierName !== "") {
            nameArr = this.state.SupplierName.split('-');
            SupplierName = nameArr[0];
        }
        let SupplierListEntityObject: SupplierListEntityObject = {
            SupplierCode: "",
            TenantName: TenantName,
            SupplierName: SupplierName,
            TenantID: this.state.TenantID,
            AccountID_New: this.UserInfo.AccountID,
            UserTypeID: this.UserInfo.UserTypeID,
            TenantID_New: this.UserInfo.TenantID,
            LoginAccountId: this.UserInfo.AccountID,
            LoginUserId: this.UserInfo.UserID,
            LoginTanentId: this.UserInfo.TenantID
        };
        const res: any = await SupplierListStoreCreation.SupplierListExportStore(SupplierListEntityObject);
        if (res.length) {
            const workSheet = XLSX.utils.json_to_sheet(res);
            const workBook = XLSX.utils.book_new();
            var len = Object.keys(res[0]).length + 65;
            for (let i = 65; i < len; i++) {
                workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            }
            workSheet['!cols'] = [{ width: 30 }, { width: 30 }, { width: 30 }];
            XLSX.utils.book_append_sheet(workBook, workSheet, "SupplierList");
            XLSX.write(workBook, { bookType: "xlsx", type: "binary" });
            XLSX.writeFile(workBook, "SupplierListExcel.xlsx");
        }
        else {
            this.stickyText(true, 'error', 'Error', `${this.props.t('SupplierList_StickyMsg.No_data_to_export')}`)
            this.componentDidMount();
        }
    }
    getListBySearch = async () => {
        var TenantName = "";
        var SupplierName = ""
        var nameArr = [];
        this.setState({ sticky_show: false })
        if (this.state.TenantName !== "") {
            nameArr = this.state.TenantName.split('-');
            TenantName = nameArr[0];
        }
        if (this.state.SupplierName !== "") {
            nameArr = this.state.SupplierName.split('-');
            SupplierName = nameArr[0];
        }
        if (this.state.TenantID === 0 || this.state.TenantID === undefined || this.state.TenantID === null) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('SupplierList_StickyMsg.Please_Select_Tenant')}`);
            return false;
        }
        let SupplierListEntityObject: SupplierListEntityObject =
        {
            SupplierCode: this.state.SupplierCode,
            TenantName: TenantName,
            SupplierName: SupplierName,
            TenantID: this.state.TenantID,
            AccountID_New: this.state.AccountID,
            UserTypeID: this.UserInfo.UserTypeID,
            TenantID_New: this.UserInfo.TenantID,
            LoginAccountId: this.UserInfo.AccountID,
            LoginUserId: this.UserInfo.UserID,
            LoginTanentId: this.UserInfo.TenantID
        };
        SupplierListStoreCreation.SupplierListStore(SupplierListEntityObject);
    }
    getExcelData = async (data: any, sheetName: any) => {
        this.setState({ textDisable: false })
        this.forceUpdate()
        if (sheetName !== "Supplier") {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('SupplierList_StickyMsg.Please_Enter_Valid_Excel')}`);
            setTimeout(() => {
                this.setState({ textDisable: true })
                this.componentDidMount()
            }, 3000)
            return false;
        }
        if (data.length === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('SupplierList_StickyMsg.Please_Enter_Valid_Data')}`);
            setTimeout(() => {
                this.setState({ textDisable: true })
                this.componentDidMount()
            }, 3000)
            return false;
        }
        var index = 0;
        for (const element of data) {
            index = index + 1;
            if (element.AccountCode === undefined) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('SupplierList_StickyMsg.Please_Enter_Account_Code_at_row_no')}` + index);
                setTimeout(() => {
                    this.setState({ textDisable: true })
                    this.componentDidMount()
                }, 3000)
                return false;
            }
            if (element.TenantCode === undefined) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('SupplierList_StickyMsg.Please_Enter_Tenant_Code_at_row_no')}` + index);
                setTimeout(() => {
                    this.setState({ textDisable: true })
                    this.componentDidMount()
                }, 3000)
                return false;
            }
            if (element.SupplierName === undefined) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('SupplierList_StickyMsg.Please_Enter_Supplier_Code_at_row_no')}` + index);
                setTimeout(() => {
                    this.setState({ textDisable: true })
                    this.componentDidMount()
                }, 3000)
                return false;
            }
            if (element.SupplierCode === undefined) {
                this.stickyText(true, 'warning', 'Warning', "Please Enter Supplier Code at row no" + index);
                setTimeout(() => {
                    this.setState({ textDisable: true })
                    this.componentDidMount()
                }, 3000)
                return false;
            }
            else {
                if (element.SupplierName.length > 255) {
                    this.stickyText(true, 'warning', 'Warning', `${this.props.t('SupplierList_StickyMsg.Supplier_Name_Length')}` + index);
                    setTimeout(() => {
                        this.setState({ textDisable: true })
                        this.componentDidMount()
                    }, 3000)
                    return false;
                }
            }
            if (element.SupplierCode === undefined) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('SupplierList_StickyMsg.Please_Enter_Supplier_Code_at_row_no')}` + index);
                setTimeout(() => {
                    this.setState({ textDisable: true })
                    this.componentDidMount()
                }, 3000)
                return false;
            }
            if (element.SupplierCode.length <= 2 || element.SupplierCode.length >= 17) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('SupplierRequest_StickyMsg.Supplier_Code_should_3_char_at_row')}` + index);
                return false;
            }
            if (element.Phone1 === undefined) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('SupplierList_StickyMsg.Please_Enter_Phone1_at_row_no')}` + index);
                setTimeout(() => {
                    this.setState({ textDisable: true })
                    this.componentDidMount()
                }, 3000)
                return false;
            }

            else {
                var dataaa = element.Phone1;
                if (dataaa.length < 5 || dataaa.length > 16) {
                    this.stickyText(true, 'warning', 'Warning', 'Please Enter Valid Phone1 at row no. ' + index);
                    setTimeout(() => {
                        window.location.reload();
                    }, 3000)
                    return false;
                }
            }
            if (element.Address1 === undefined) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('SupplierList_StickyMsg.Please_Enter_Address1_at_row_no')}` + index);
                setTimeout(() => {
                    this.setState({ textDisable: true })
                    this.componentDidMount()
                }, 3000)
                return false;
            }
            if (element.CountryName === undefined) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('SupplierList_StickyMsg.Please_Enter_Country_Name_at_row_no')}` + index);
                setTimeout(() => {
                    this.setState({ textDisable: true })
                    this.componentDidMount()
                }, 3000)
                return false;
            }
            if (element.EmailAddress === undefined) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('SupplierList_StickyMsg.Please_Enter_Email_Address_at_row_no')}` + index);
                setTimeout(() => {
                    this.setState({ textDisable: true })
                    this.componentDidMount()
                }, 3000)
                return false;
            }
            const EmailAddressRE = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            if (!EmailAddressRE.test(element.EmailAddress)) {
                this.stickyText(true, 'warning', 'Warning', "Please Enter valid Email Address at row no" + index);
                setTimeout(() => {
                    this.setState({ textDisable: true })
                    this.componentDidMount()
                }, 3000)
                return false;
            }
            if (element.PCPName === undefined) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('SupplierList_StickyMsg.Please_Enter_PCP_Name_at_row_no')}` + index);
                setTimeout(() => {
                    this.setState({ textDisable: true })
                    this.componentDidMount()
                }, 3000)
                return false;
            }
            if (element.PCPTitle === undefined) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('SupplierList_StickyMsg.Please_Enter_PCP_Title_at_row_no')}` + index);
                setTimeout(() => {
                    this.setState({ textDisable: true })
                    this.componentDidMount()
                }, 3000)
                return false;
            }
            if (element.PCPContactNumber === undefined) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('SupplierList_StickyMsg.Please_Enter_PCP_Contact_Number_at_row_no')}` + index);
                setTimeout(() => {
                    this.setState({ textDisable: true })
                    this.componentDidMount()
                }, 3000)
                return false;
            }
            // else {
            //     var numb1 = element.PCPContactNumber;
            //     if (numb1.length !== 10 || isNaN(numb1)) {
            //         this.stickyText(true, "warning", "Warning", "Please Enter Valid PCP Contact Number at row no. " + index);
            //         setTimeout(() => {
            //             window.location.reload();
            //         }, 3000)
            //         return false;
            //     }
            // }
            if (element.PCPEmail === undefined) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('SupplierList_StickyMsg.Please_Enter_PCP_Email_at_row_no')}` + index);
                setTimeout(() => {
                    this.setState({ textDisable: true })
                    this.componentDidMount()
                }, 3000)
                return false;
            }
            const PCPEmailRE = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            if (!PCPEmailRE.test(element.PCPEmail)) {
                this.stickyText(true, 'warning', 'Warning', "Please Enter valid PCP Email at row no" + index);
                setTimeout(() => {
                    this.setState({ textDisable: true })
                    this.componentDidMount()
                }, 3000)
                return false;
            }
        }
        // encryption
        var encryptedText = AesEncryption.encrypt(data);

        let ImportSupplierDataEntityObject: ImportSupplierDataEntityObject = {
            DataJson: encryptedText,
            UpdatedBy: this.UserInfo.UserID,
            LoginAccountId: this.UserInfo.AccountID,
            LoginUserId: this.UserInfo.UserID,
            LoginTanentId: this.UserInfo.TenantID
        }
        const res: any = await this.SupplierListServiceobj.ImportSupplierService(ImportSupplierDataEntityObject);
        var ExcelRes = JSON.parse(res.data.result);
        if (res.status === 200) {
            if (ExcelRes === 1) {
                this.stickyText(true, 'success', 'Success', `${this.props.t('SupplierList_StickyMsg.Successfully_Imported')}`);
                setTimeout(() => {
                    this.setState({ textDisable: true })
                    this.componentDidMount()
                }, 3000)
            }
            else if (ExcelRes === -1) {
                this.stickyText(true, 'error', 'Error', "Supplier already exists with this Data");
                setTimeout(() => {
                    this.setState({ textDisable: true })
                    this.componentDidMount()
                }, 3000)
            }
            else if (ExcelRes?.Error) {
                this.stickyText(true, 'error', 'Error', ExcelRes?.Error);
                setTimeout(() => {
                    this.setState({ textDisable: true })
                    this.componentDidMount()
                }, 3000)
            }
            else {
                if (ExcelRes?.AccountCodeFail !== null && ExcelRes?.AccountCodeFail !== "") {
                    this.stickyText(true, 'error', 'Error', ExcelRes?.AccountCodeFail);
                    setTimeout(() => {
                        this.setState({ textDisable: true })
                        this.componentDidMount()
                    }, 3000)
                }
                else if (ExcelRes?.TenantFail !== null && ExcelRes?.TenantFail !== "") {
                    this.stickyText(true, 'error', 'Error', ExcelRes?.TenantFail);
                    setTimeout(() => {
                        this.setState({ textDisable: true })
                        this.componentDidMount()
                    }, 3000)
                }
                else if (ExcelRes?.SupplierNameFail !== null && ExcelRes?.SupplierNameFail !== "") {
                    this.stickyText(true, 'error', 'Error', ExcelRes?.SupplierNameFail);
                    setTimeout(() => {
                        this.setState({ textDisable: true })
                        this.componentDidMount()
                    }, 3000)
                }
                else if (ExcelRes?.SupplierCodeFail !== null && ExcelRes?.SupplierCodeFail !== "") {
                    this.stickyText(true, 'error', 'Error', ExcelRes?.SupplierCodeFail);
                    setTimeout(() => {
                        this.setState({ textDisable: true })
                        this.componentDidMount()
                    }, 3000)
                }
                else if (ExcelRes?.Phone1Fail !== null) {
                    this.stickyText(true, 'error', 'Error', ExcelRes?.Phone1Fail);
                    setTimeout(() => {
                        this.setState({ textDisable: true })
                        this.componentDidMount()
                    }, 3000)
                }
                else if (ExcelRes?.Address1Fail !== null) {
                    this.stickyText(true, 'error', 'Error', ExcelRes?.Address1Fail);
                    setTimeout(() => {
                        this.setState({ textDisable: true })
                        this.componentDidMount()
                    }, 3000)
                }
                else if (ExcelRes?.CountryMasterFail !== null) {
                    this.stickyText(true, 'error', 'Error', ExcelRes?.CountryMasterFail);
                    setTimeout(() => {
                        this.setState({ textDisable: true })
                        this.componentDidMount()
                    }, 3000)
                }
                else if (ExcelRes?.EmailFail !== null) {
                    this.stickyText(true, 'error', 'Error', ExcelRes?.EmailFail);
                    setTimeout(() => {
                        this.setState({ textDisable: true })
                        this.componentDidMount()
                    }, 3000)
                }
                else if (ExcelRes?.PCPFail !== null) {
                    this.stickyText(true, 'error', 'Error', ExcelRes?.PCPFail);
                    setTimeout(() => {
                        this.setState({ textDisable: true })
                        this.componentDidMount()
                    }, 3000)
                }
                else if (ExcelRes?.TitleFail !== null) {
                    this.stickyText(true, 'error', 'Error', ExcelRes?.TitleFail);
                    setTimeout(() => {
                        this.setState({ textDisable: true })
                        this.componentDidMount()
                    }, 3000)
                }
                else if (ExcelRes?.PCPContactNoFail !== null) {
                    this.stickyText(true, 'error', 'Error', ExcelRes?.PCPContactNoFail);
                    setTimeout(() => {
                        this.setState({ textDisable: true })
                        this.componentDidMount()
                    }, 3000)
                }
                else if (ExcelRes?.PCPEmailFail !== null) {
                    this.stickyText(true, 'error', 'Error', ExcelRes?.PCPEmailFail);
                    setTimeout(() => {
                        this.setState({ textDisable: true })
                        this.componentDidMount()
                    }, 3000)
                }
                else {
                    this.stickyText(true, 'success', 'Success', `${this.props.t('SupplierList_StickyMsg.Successfully_Imported')}`);
                    setTimeout(() => {
                        this.setState({ textDisable: true })
                        this.componentDidMount()
                    }, 2000)
                }
            }
        }
    }
    async componentDidMount() {
        document.title = "FalconWMS - Supplier List";
        let SupplierListEntityObject: any =
        {
            supplierCode: "",
            supplierName: "",
            tenantName: this.UserInfo.TenantName,
            accountID_New: this.UserInfo.AccountID,
            userTypeID: this.UserInfo.UserTypeID,
            tenantID_New: this.UserInfo.TenantID
        };
        this.setState({ sticky_show: false })
        // const res: any =
        await SupplierListStoreCreation.SupplierListStore(SupplierListEntityObject);
        // if (res.status === 200) {
        // var getData = JSON.parse(res.data.result);
        // this.setState({...this.state,getData})
        // }
    }

    public render() {
        const { t } = this.props;
        const { SupplierListData } = SupplierListStoreCreation;
        return (
            <div>
                <Content>
                    <div className="site-layout-background layout_height">
                        <>
                            {
                                this.state.DeleteConfirmationShow ?
                                    <DeleteConfirmationComponent
                                        display={this.state.DeleteConfirmationShow}
                                        DeleteMessageTitle={this.state.DeleteMessageTitle}
                                        DeleteMessage={this.state.DeleteMessage}
                                        sendData={this.DeletesupplierData}
                                    />
                                    :
                                    <></>
                            }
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
                        <Card>
                            <Row gutter={16}>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.AccountDropdownData}
                                            onValueSelect={this.onSelectAccount}
                                            defaultValue={this.state.Account}
                                            AutocompleteOnChange={this.AccountAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.Account}
                                            label={t('SupplierList.Account')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.TenantDropdownData}
                                            onValueSelect={this.onSelectTenant}
                                            defaultValue={this.state.TenantName}
                                            AutocompleteOnChange={this.TenantAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.TenantName}
                                            label={t('SupplierList.Tenant')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.SupplierDropdownData}
                                            onValueSelect={this.onSelectSupplier}
                                            defaultValue={this.state.SupplierName}
                                            AutocompleteOnChange={this.SupplierAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.SupplierName}
                                            label={t('SupplierList.Supplier')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row button-alignment" span={6}>
                                    <Button onClick={() => this.getListBySearch()}>{t('SupplierList.Search')}<SearchOutlined /></Button>
                                    <Button onClick={() => this.export()} >{t('SupplierList.Export')}<FileExcelOutlined /></Button>
                                    <NavLink className="nav-link IsButtonRequired" exact to='/MasterData/NewSupplierRequest'>
                                        <Button>{t('SupplierList.Add')}<PlusOutlined /></Button>
                                    </NavLink>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col className="gutter-row" span={6}>
                                </Col>
                                <Col className="gutter-row button-alignment IsButtonRequired" span={18}>
                                    <ImportExcel textDisable={this.state.textDisable} sendData={this.getExcelData} btnText={t('SupplierList.Import')} />
                                    <SupplierExcelSampleTemplate text={t('SupplierList.Sample_Template')} />
                                    
                                </Col>
                            </Row>
                            <Row>
                                <Col span={24}>
                                    <Table
                                        className="table-striped-rows"
                                        rowKey="UniqueID"
                                        columns={this.columns}
                                        dataSource={SupplierListData}
                                        pagination={{
                                            pageSizeOptions: pageSizeOptions,
                                            showSizeChanger: true,
                                            defaultPageSize: 25,
                                            hideOnSinglePage: SupplierListData !== undefined ? SupplierListData.length <= 25 ? true : false : true
                                        }}
                                    />
                                </Col>
                            </Row>
                        </Card>
                    </div>
                </Content>
            </div>
        );
    }
}
export default withTranslation()(SupplierList)
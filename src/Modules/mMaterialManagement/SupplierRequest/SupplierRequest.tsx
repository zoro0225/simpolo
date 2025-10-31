import * as React from 'react';
import { Layout, Row, Col, Button, Checkbox, Card } from 'antd';
import { RollbackOutlined, SaveOutlined, SearchOutlined } from '@ant-design/icons';
import { NavLink } from 'react-router-dom';
import { observer } from 'mobx-react';
import { IDetailsProps, AccountDropdownEntityObject } from "./SupplierRequestUtils";
import { SupplierRequestStoreCreation } from './SupplierRequestStore.store'
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { DropdownService } from '../../../common/Services/MasterDataAutoComplete/DropdownService.service';
import StickyText from '../../../common/StickyText/StickyText';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { UserInfoEntity } from './../../General/Login/LoginUtils';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
const { Content } = Layout;

interface IKeyValueData {
    key: number,
    value: string
}
interface IState {
    TenantDropdown: IKeyValueData[],
    AccountDropdownData:IKeyValueData[],
    selectedKey: number
}
@observer
class SupplierRequest extends React.Component<any, IDetailsProps, IState> {
    SR_EntityObject: any;
    TenantId: any;
    DropdownServiceobj: DropdownService;
    CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.DropdownServiceobj = new DropdownService();
        this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
        this.handleChange = this.handleChange.bind(this);
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            TenantDropdown: [],
            CountriesDropdown: [],
            AccountDropdownData:[],
            SupplierName: '',
            SearchTerm: '',
            SupplierCode: '',
            Address1: '',
            Address2: '',
            CountryMasterID: 0,
            CountryName: '',
            Phone1: '',
            Phone2: '',
            Mobile: '',
            Fax: '',
            EmailAddress: '',
            PCP: '',
            PCPTitle: '',
            PCPContactNumber: '',
            PCPEmail: '',
            BankName: '',
            BankAddress: '',
            BankCountryID: '',
            BankCountry: '',
            AccountNo: '',
            SortCodeORBLZCode: '',
            IBANNo: '',
            SwiftCode: '',
            CurrencyID: 0,
            Currency: '',
            RequestedBy: 0,
            IsApproved: 0,
            IsFirstEdit: 0,
            LastEditedByID: 0,
            ModifiedOn: '',
            SupplierCodeAprEditCount: 0,
            CreatedBy: this.UserInfo.UserID,
            CreatedOn: '',
            IsActive: true,
            IsDeleted: false,
            AccountID: 0,
            Account: '',
            Isconfigured: 0,
            TenantName: '',
            TenantID: 0,
            SupplierID: Number(this.props.match.params.SID),
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            SAPCreatedOn: '',
            CompanyCode: '',
            Incoterms: '',
            PurchaseGroup: '',
            GSTNumber: '',
            PostalCode: '',
            City: '',
            Region:''
        }
    }
    public handleChange = (e: any) => {

        var input = e.target.value.replace(/ +/g, ' ');
        if (input === ' ') {
            input = '';
        }
        if (e.target.name === "Phone1" || e.target.name === "Phone2" || e.target.name === "Mobile") {
            const re = /^[+0-9]*$/;
            if (input === "" || re.test(input)) {
                this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
            }
        } else if (e.target.name === "PCPContactNumber") {
            const re = /^[+0-9]*$/;
            if (input === "" || re.test(input)) {
                this.setState({ PCPContactNumber: input, sticky_show: false });
            }
        }
        else if (e.target.name === "EmailAddress" || e.target.name === "PCPEmail") {
            const re = /^[A-Za-z0-9-!@#$%*?.]+$/;
            if (input === "" || (re.test(input))) {
                this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
            }
        } else if (e.target.name === "SupplierCode") {
            const re = /^[A-Za-z0-9]+$/;
            if (input === "" || re.test(input)) {
                this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
            }
        }
        else if (e.target.name === "PCP" || e.target.name === "PCPTitle") {
            const re = /^[A-Za-z0-9][ A-Za-z0-9]*$/;
            if (input === "" || (re.test(input))) {
                this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
            }
        }
        else {
            this.setState({ ...this.state, [e.target.name]: input, sticky_show: false })
        }
    }
    ClearDropdownData = () => {
        this.setState({
            AccountDropdownData: [],
            TenantDropdown: [],
            sticky_show: false
        })
    }
    AccountAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ AccountID: 0, Account: '', TenantID: 0, TenantName: '' });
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
        if (prefix === "") {
            this.setState({ TenantID: 0, TenantName: "", TenantDropdown: [], CountriesDropdown: [], sticky_show: false });
        }
        let TenantDropdownEntityObject: any = {
            prefix: prefix,
            accountID: this.UserInfo.AccountID,
            tenantID: this.UserInfo.TenantID,
        }
        const res: any = await this.CommonAutoCompleteServicesObj.getTenantDropdown_Account_TenantService(TenantDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].TenantID, value: getData[i].TenantName })
            }
        }
        this.setState({ TenantDropdown: tempData });
    }
    onSelectTenant = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantName: data[0].value, TenantDropdown: [], CountriesDropdown: [], sticky_show: false })
    }
    CountriesAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ CountryMasterID: 0, CountryName: "", CountriesDropdown: [], TenantDropdown: [], sticky_show: false });
        }
        let CountriesDropdownEntityObject: any = {}
        const res: any = await this.CommonAutoCompleteServicesObj.GetCountriesService(CountriesDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].CountryMasterID, value: getData[i].CountryName })
            }
        }
        this.setState({ CountriesDropdown: tempData });

    }
    onSelectCountry = (data: IKeyValueData[]) => {
        this.setState({ CountryMasterID: data[0].key, CountryName: data[0].value, CountriesDropdown: [], TenantDropdown: [], sticky_show: false })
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
    async SaveSupplier() {
        if (this.state.Account === null || this.state.Account === undefined || this.state.Account === '') {
            this.stickyText(true, 'error', 'Error', `${this.props.t('SupplierRequest_StickyMsg.Please_Select_Account')}`);
            return false;
        }
        if (this.state.TenantName === null || this.state.TenantName === undefined || this.state.TenantName === "") {
            this.stickyText(true, 'error', 'Error', `${this.props.t('SupplierRequest_StickyMsg.Please_Select_Tenant')}`);
            return false;
        }
        if (this.state.SupplierName === null || this.state.SupplierName === undefined || this.state.SupplierName === '') {
            this.stickyText(true, 'error', 'Error', `${this.props.t('SupplierRequest_StickyMsg.Please_Enter_Supplier_Name')}`);
            return false;
        }
        if (this.state.SupplierCode === null || this.state.SupplierCode === undefined || this.state.SupplierCode === '') {
            this.stickyText(true, 'error', 'Error', `${this.props.t('SupplierRequest_StickyMsg.Please_Enter_Supplier_Code')}`);
            return false;
        }
        else {
            if (this.state.SupplierCode.length <= 2) {
                this.stickyText(true, 'error', 'Error', `${this.props.t('SupplierRequest_StickyMsg.Supplier_Code_should_3_char')}`);
                return false;
            }
        }
        if (this.state.Phone1 === null || this.state.Phone1 === undefined || this.state.Phone1 === "") {
            this.stickyText(true, 'error', 'Error', `${this.props.t('SupplierRequest_StickyMsg.Please_Enter_Phone_no')}`);
            return false;
        }
        if (this.state.Phone1?.length < 5) {
            this.stickyText(true, "error", "Error", `${this.props.t('SupplierRequest_StickyMsg.Please_Enter_valid_Phone_Number_1')}`);
            return false;
        }
        if (this.state.Phone2?.length) {
            if (this.state.Phone2.length > 0 && this.state.Phone2.length < 5) {
                this.stickyText(true, "error", "Error", `${this.props.t('SupplierRequest_StickyMsg.Please_Enter_valid_Phone_Number_2')}`);
                return false;
            }
        }
        if (this.state.Mobile?.length) {
            if (this.state.Mobile.length > 0 && this.state.Mobile.length < 5) {
                this.stickyText(true, "error", "Error", `${this.props.t('SupplierRequest_StickyMsg.Please_Enter_valid_Mobile_Number')}`);
                return false;
            }
        }
        if (this.state.Address1 === null || this.state.Address1 === undefined || this.state.Address1 === '') {
            this.stickyText(true, 'error', 'Error', `${this.props.t('SupplierRequest_StickyMsg.Please_Enter_Address')}`);
            return false;
        }
        if (this.state.CountryName === null || this.state.CountryName === undefined || this.state.CountryName === '') {
            this.stickyText(true, 'error', 'Error', `${this.props.t('SupplierRequest_StickyMsg.Please_Select_Country')}`);
            return false;
        }
        if (this.state.EmailAddress === null || this.state.EmailAddress === undefined || this.state.EmailAddress === "") {
            this.stickyText(true, "error", "Error", `${this.props.t('SupplierRequest_StickyMsg.Please_Enter_supplier_Email')}`);
            return false;
        }
        if (this.state.EmailAddress !== "") {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!re.test(this.state.EmailAddress)) {
                this.stickyText(true, "error", "Error", `${this.props.t('SupplierRequest_StickyMsg.Please_Enter_Valid_contact_Person_Email')}`);
                return false;
            }
        }
        // let PCPTrim = this.state.PCP.trim();
        if (this.state.PCP === null || this.state.PCP === undefined || this.state.PCP === '') {
            this.stickyText(true, 'error', 'Error', `${this.props.t('SupplierRequest_StickyMsg.Please_Enter_Name')}`);
            return false;
        }
        // if (this.state.PCP !== "") {
        //     const re = /^([1-9][0-9]*)$/;
        //     if (re.test(this.state.PCP)) {
        //         this.stickyText(true, "error", "Error", `${this.props.t('SupplierRequest_StickyMsg.Please_Enter_Name')}`);
        //         return false;
        //     }
        // }
        // let PCPTitleTrim = this.state.PCPTitle.trim();
        if (this.state.PCPTitle === null || this.state.PCPTitle === undefined || this.state.PCPTitle === '') {
            this.stickyText(true, 'error', 'Error', `${this.props.t('SupplierRequest_StickyMsg.Please_Enter_Title')}`);
            return false;
        }
        // let PCPContactNumberTrim = this.state.PCPContactNumber.trim();
        if (this.state.PCPContactNumber === null || this.state.PCPContactNumber === undefined || this.state.PCPContactNumber === "") {
            this.stickyText(true, 'error', 'Error', `${this.props.t('SupplierRequest_StickyMsg.Please_Enter_Contact_Number')}`);
            return false;
        }
        if (this.state.PCPContactNumber.length) {
            if (this.state.PCPContactNumber.length > 0 && this.state.PCPContactNumber.length < 5) {
                this.stickyText(true, "error", "Error", `${this.props.t('SupplierRequest_StickyMsg.Please_Enter_valid_Contact_Number')}`);
                return false;
            }
        }
        if (this.state.PCPEmail === null || this.state.PCPEmail === undefined || this.state.PCPEmail === "") {
            this.stickyText(true, "error", "Error", `${this.props.t('SupplierRequest_StickyMsg.Please_Enter_Valid_contact_Person_Email')}`);
            return false;
        }
        if (this.state.PCPEmail !== "") {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!re.test(this.state.PCPEmail)) {
                this.stickyText(true, "error", "Error", `${this.props.t('SupplierRequest_StickyMsg.Please_Enter_Valid_contact_Person_Email')}`);
                return false;
            }
        }
        if (this.state.EmailAddress === null || this.state.EmailAddress === undefined || this.state.EmailAddress === "") {
            this.stickyText(true, 'error', 'Error', `${this.props.t('SupplierRequest_StickyMsg.Please_Enter_Email')}`);
            return false;
        }

        let SaveUpdateSupplierDetailsEntityObject: any =
        {
            // SupplierTypeID: 1, ////// need to verify from backend due key constraint
            supplierName: this.state.SupplierName.trim(),
            address1: this.state.Address1.trim(),
            address2: this.state.Address2 === null ? '' : this.state.Address2.trim(),
            countryMasterID: this.state.CountryMasterID,
            phone1: this.state.Phone1,
            phone2: this.state.Phone2 === null ? '' : this.state.Phone2,
            mobile: this.state.Mobile === null ? '' : this.state.Mobile,
            fax: this.state.Fax === null ? '' : this.state.Fax.trim(),
            emailAddress: this.state.EmailAddress.trim(),
            pcp: this.state.PCP.trim(),
            pcpTitle: this.state.PCPTitle.trim(),
            pcpContactNumber: this.state.PCPContactNumber,
            pcpEmail: this.state.PCPEmail.trim(),
            bankName: "",
            bankAddress: "",
            bankCountryID: 0,
            accountNo: this.state.Account,
            sortCodeORBLZCode: "0",
            ibanNo: "0",
            swiftCode: "0",
            currencyID: 1, ////// need to verify from backend due key constraint
            supplierCode: this.state.SupplierCode.trim(),
            createdBy: this.state.CreatedBy,
            tenantID: this.state.TenantID,
            accountId: this.state.AccountID,
            supplierID: this.props.match.params.SID === undefined ? 0 : this.props.match.params.SID,
            requestedBy: this.state.RequestedBy === null ? 0 : this.state.RequestedBy,
            searchTerm: "",
            isApproved: 1,// this.state.IsApproved,
            isActive: this.state.IsActive === true ? 1 : 0,
            isFirstEdit: 0,// this.state.IsFirstEdit,
            lastEditedByID: this.state.LastEditedByID === null ? 0 : this.state.LastEditedByID,
            supplierCodeAprEditCount: this.state.SupplierCodeAprEditCount === null ? 0 : this.state.SupplierCodeAprEditCount,
        };
        const res: any = await SupplierRequestStoreCreation.getSaveUpdateSupplierDetailsStore(SaveUpdateSupplierDetailsEntityObject);
        if (res.status === 200) {
            var getData = [];
            getData = JSON.parse(res.data.result);
            //var supplier = getData[0].SupplierID
            if (getData === 2) {
                this.stickyText(true, 'error', 'Error', `${this.props.t('SupplierRequest_StickyMsg.Supplier_Code_Already_Exists')}`);
                return false
            }
            else if (getData === 1) {
                this.stickyText(true, 'success', 'Success', `${this.props.t('SupplierRequest_StickyMsg.Supplier_Successfully_saved')}`);
                setTimeout(() => {
                    this.props.history.push(
                        `${`/MasterData/SupplierList`}`
                    );
                }, 2000);
                return false
            }
            if (getData === 3) {
                this.stickyText(true, 'error', 'Error', `${this.props.t('SupplierRequest_StickyMsg.Supplier_code_already_exists_under_this_Tenant')}`);
                return false
            }
            if (getData === 4) {
                this.stickyText(true, 'error', 'Error', `${this.props.t('SupplierRequest_StickyMsg.Error_while_submitting_the_data')}`);
                return false
            }
        }
        else {
            this.stickyText(true, 'error', 'Error', `${this.props.t('SupplierRequest_StickyMsg.Internal_Server_Error')}`);
        }
        this.componentDidMount();
    }
    async componentDidMount() {
        document.title = "FalconWMS - Supplier Registration";
        const inputs = document.querySelectorAll("input[type='text']");
        inputs.forEach((input) => (input as HTMLInputElement).disabled = true);
        if (isNaN(this.state.SupplierID)) {
            return false
        }
        this.SR_EntityObject =
        {
            "supplierID": this.state.SupplierID,
            "accountID_New": this.UserInfo.AccountID,
            "tenantID_New": this.UserInfo.TenantID,
            "tenantID": this.UserInfo.TenantID
        };
        var getData1 = await SupplierRequestStoreCreation.getSupplierRequestStore(this.SR_EntityObject);
        if (getData1) {
            this.setState({ ...this.state, ...getData1[0], IsActive: getData1[0].IsActive === 1 ? true : false })
        }
        else {
            LoginStoreCreation.ErrorURL(true)
        }
    }
    handleChange1 = (e: any) => {

        this.setState({ IsActive: e.target.checked })
    }
    onChangeCheckBox = (e: any) => {
        var check = e.target.checked === true ? 1 : 0;
        this.setState({
            ...this.state,
            [e.target.name]: check,
            sticky_show: false,
        });
    };
    // RevertBack = () => {
    //     this.props.history.push("/MasterData/SupplierList");
    // };
    public render() {
        const { t } = this.props;
        const SupplierData = this.state;
        const idURL = this.props.match.params.SID;
        return (
            <div>
                <Content>
                    <div className="site-layout-background layout_height" >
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
                        <Row>
                            <Col className="" span={21}>
                            </Col>
                            <Col className="button-alignment" span={3}>
                                <NavLink className="nav-link" exact to='/MasterData/SupplierList'>
                                    <Button ><RollbackOutlined />{t('SupplierRequest.Back_To_List')}</Button>
                                </NavLink>
                            </Col>
                        </Row>
                        <Card className='p_10'>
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
                                            disabled
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.TenantDropdown}
                                            onValueSelect={this.onSelectTenant}
                                            defaultValue={SupplierData.TenantName}
                                            AutocompleteOnChange={this.TenantAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={SupplierData.TenantName}
                                            label={t('SupplierRequest.Tenant')}
                                            disabled
                                        />
                                        <span className="required-label"></span>
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="text" required autoComplete='off'
                                            name="SupplierName"
                                            maxLength={150}
                                            value={SupplierData.SupplierName}
                                            onChange={this.handleChange}
                                        />
                                        <label>{t('SupplierRequest.Supplier_Name')}</label>
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="text" required autoComplete='off'
                                            name="SupplierCode"
                                            maxLength={16}
                                            value={SupplierData.SupplierCode}
                                            onChange={this.handleChange}
                                        />
                                        <label>{t('SupplierRequest.Supplier_Code')}</label>
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="text" required autoComplete='off'
                                            name="Phone1"
                                            value={this.state.Phone1}
                                            onChange={this.handleChange}
                                            maxLength={16}
                                        />
                                        <label>{t('SupplierRequest.Telephone_No_1')}</label>
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="text" required autoComplete='off'
                                            name="Phone2"
                                            value={this.state.Phone2}
                                            onChange={this.handleChange}
                                            maxLength={16}
                                        />
                                        <label>{t('SupplierRequest.Telephone_No_2')}</label>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="text" required autoComplete='off'
                                            name="Mobile"
                                            value={this.state.Mobile}
                                            onChange={this.handleChange}
                                            maxLength={16}
                                        />
                                        <label>{t('SupplierRequest.Mobile')}</label>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="text"
                                            required
                                            autoComplete='off'
                                            name="Address1"
                                            maxLength={300}
                                            value={this.state.Address1}
                                            onChange={this.handleChange}
                                        />
                                        <label>{t('SupplierRequest.Address_1')}</label>
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="text" required autoComplete='off'
                                            name="Address2"
                                            maxLength={300}
                                            value={SupplierData.Address2}
                                            onChange={this.handleChange}
                                        />
                                        <label>{t('SupplierRequest.Address_2')}</label>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.CountriesDropdown}
                                            onValueSelect={this.onSelectCountry}
                                            defaultValue={SupplierData.CountryName}
                                            AutocompleteOnChange={this.CountriesAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={SupplierData.CountryName}
                                            label={t('SupplierRequest.Country')}
                                            disabled
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="text" required autoComplete='off'
                                            name="Fax"
                                            maxLength={20}
                                            value={SupplierData.Fax}
                                            onChange={this.handleChange}
                                        />
                                        <label>{t('SupplierRequest.Fax_No')}</label>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="text" required autoComplete='off'
                                            name="EmailAddress"
                                            maxLength={40}
                                            value={SupplierData.EmailAddress}
                                            onChange={this.handleChange}
                                        />
                                        <label>{t('SupplierRequest.Email')}</label>
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="text" required autoComplete='off'
                                            name="Region"
                                            maxLength={150}
                                            value={SupplierData.Region}
                                            onChange={this.handleChange}
                                        />
                                        <label>Region</label>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="text" required autoComplete='off'
                                            name="City"
                                            maxLength={150}
                                            value={SupplierData.City}
                                            onChange={this.handleChange}
                                        />
                                        <label>City</label>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="text" required autoComplete='off'
                                            name="PostalCode"
                                            maxLength={150}
                                            value={SupplierData.PostalCode}
                                            onChange={this.handleChange}
                                        />
                                        <label>Postal Code</label>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="text" required autoComplete='off'
                                            name="GSTNumber"
                                            maxLength={150}
                                            value={SupplierData.GSTNumber}
                                            onChange={this.handleChange}
                                        />
                                        <label>GST Number</label>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="text" required autoComplete='off'
                                            name="PurchaseGroup"
                                            maxLength={150}
                                            value={SupplierData.PurchaseGroup}
                                            onChange={this.handleChange}
                                        />
                                        <label>Purchase Group</label>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="text" required autoComplete='off'
                                            name="Incoterms"
                                            maxLength={150}
                                            value={SupplierData.Incoterms}
                                            onChange={this.handleChange}
                                        />
                                        <label>Incoterms</label>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="text" required autoComplete='off'
                                            name="CompanyCode"
                                            maxLength={150}
                                            value={SupplierData.CompanyCode}
                                            onChange={this.handleChange}
                                        />
                                        <label>Company Code</label>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="text" required autoComplete='off'
                                            name="SAPCreatedOn"
                                            maxLength={150}
                                            value={SupplierData.SAPCreatedOn}
                                            onChange={this.handleChange}
                                        />
                                        <label>SAP Created On</label>
                                    </div>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <fieldset className="field">
                                    <legend className="legend_style">
                                        {t('SupplierRequest.Contact_Person_Details')}
                                    </legend>
                                    <Row gutter={16}>

                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <input type="text" required autoComplete='off'
                                                    name="PCP"
                                                    maxLength={150}
                                                    value={SupplierData.PCP}
                                                    onChange={this.handleChange}
                                                />
                                                <label>{t('SupplierRequest.Name')}</label>
                                                <span className="required-label"></span>
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <input type="text" required autoComplete='off'
                                                    name="PCPTitle"
                                                    maxLength={20}
                                                    value={SupplierData.PCPTitle}
                                                    onChange={this.handleChange}
                                                />
                                                <label>{t('SupplierRequest.Title')}</label>
                                                <span className="required-label"></span>
                                            </div>
                                        </Col>

                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <input type="text" required autoComplete='off'
                                                    name="PCPContactNumber"
                                                    value={this.state.PCPContactNumber}
                                                    onChange={this.handleChange}
                                                    maxLength={16}
                                                />
                                                <label>{t('SupplierRequest.Contact_No')}</label>
                                                <span className="required-label"></span>
                                            </div>
                                        </Col>

                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <input type="text" required autoComplete='off'
                                                    maxLength={40}
                                                    name="PCPEmail"
                                                    value={SupplierData.PCPEmail}
                                                    onChange={this.handleChange}
                                                />
                                                <label>{t('SupplierRequest.Email')}</label>
                                                <span className="required-label"></span>
                                            </div>
                                        </Col>

                                    </Row>
                                </fieldset>
                            </Row>

                            <Row className='pt_10'>
                                <Col className="gutter-row" span={2}>
                                    <Checkbox
                                        name="IsActive"
                                        onChange={this.onChangeCheckBox}
                                        checked={this.state.IsActive}>
                                        {t('SupplierRequest.Active')}
                                    </Checkbox>
                                </Col>
                                <Col className="gutter-row button-alignment" span={22}>
                                    <div className="btn__align IsButtonRequired">
                                        {/* <Button onClick={() => this.RevertBack()}>{t('SupplierRequest.Cancel')} <CloseOutlined /></Button> */}
                                        <Button onClick={() => this.SaveSupplier()}>{t('SupplierRequest.Save')} <SaveOutlined /></Button>
                                    </div>
                                </Col>
                            </Row>
                        </Card>
                    </div>
                </Content>
            </div>
        )
    }
}

export default withTranslation()(SupplierRequest)
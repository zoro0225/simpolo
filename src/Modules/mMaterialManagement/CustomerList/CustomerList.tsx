import React from 'react';
import { observer } from 'mobx-react';
import 'antd/dist/antd.css';
import { Layout, Row, Col, Button, Table, Tooltip, Card } from 'antd';
import { FileExcelOutlined, PlusOutlined, EyeOutlined, DeleteOutlined, SearchOutlined } from '@ant-design/icons';
import { Link, NavLink } from 'react-router-dom';
import { ICustomerList, IDetailsProps, IKeyValueData, TenantDropdownEntityObject, ImportCustomerDataEntityObject, DeleteCustomerInfoEntityObject, CustomerListEntityObject } from './CustomerListUtils';
import { CustomerListStoreCreation } from './CustomerListStore.store';
import { Service } from '../../../common/axiosSetup';
import { DropdownService } from '../../../common/Services/MasterDataAutoComplete/DropdownService.service';
import { CustomerListService } from './CustomerListService.service';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import StickyText from '../../../common/StickyText/StickyText';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import XLSX from 'xlsx-color';
import { Excel, pageSizeOptions } from './../../../Auth/Api/Env'
import ImportExcel from '../../../common/ImportExcel/ImportExcel';
import { CustomerExcelSampleTemplate } from '../../../common/SampleTemplates/CustomerExcelSampleTemplate';
import { UserInfoEntity } from './../../General/Login/LoginUtils';
import DeleteConfirmationComponent from '../../../common/DeleteConfirmationComponent/DeleteConfirmationComponent';
import { withTranslation } from 'react-i18next';
import { AesEncryption } from '../../../common/EncryptionDecryption/EncDec';

const { Content } = Layout;

// function onChange(pagination: any, filters: any, sorter: any, extra: any) {
//   //console.log('params', pagination, filters, sorter, extra);
// }

@observer
class CustomerList extends React.Component<any, IDetailsProps, ICustomerList> {
  columns: any = [];
  DropdownServiceobj: DropdownService;
  Service: Service;
  CustomerListServiceObj: CustomerListService;
  CustomerListData: any = [];
  TotalCount: any = 1;
  ImpoerCustomerDataJson: any = [];
  UserInfo: UserInfoEntity;
  constructor(props: any) {
    super(props);
    this.Service = new Service();
    this.DropdownServiceobj = new DropdownService();
    this.CustomerListServiceObj = new CustomerListService();
    const { jwtToken } = LoginStoreCreation;
    this.UserInfo = JSON.parse(jwtToken);
    this.state = {
      TenantID: 0,
      TenantName: '',
      CustomerID: 0,
      searchText: '',
      dropdownData: [],
      sticky_show: false,
      sticky_message: '',
      sticky_type: '',
      sticky_title: '',
      spin_loading: false,
      textDisable: false,
      DeleteConfirmationShow: false,
      DeleteMessage: "",
      DeleteMessageTitle: '',
    }
    this.columns = [
      { title: `${this.props.t('CustomerList.Customer_Name')}`, dataIndex: 'CustomerName' },
      { title: `${this.props.t('CustomerList.Customer_Code')}`, dataIndex: 'CustomerCode' },
      // { title: `${this.props.t('CustomerList.Tenant_Code')}`, dataIndex: 'TenantCode' },
      { title: `${this.props.t('CustomerList.Email')}`, dataIndex: 'EmailAddress' },
      { title: `${this.props.t('CustomerList.Mobile')}`, dataIndex: 'Mobile' },
      {
        title: `${this.props.t('CustomerList.View')}`,
        dataIndex: '',
        align: 'center',
        render: (text: any, record: any, index: any) =>
          <Link to={`${`./EditCustomer`}/${record.CustomerID}`}>
            <span><Tooltip placement="left" title={this.props.t('CustomerList.View')}>
              <EyeOutlined />
            </Tooltip>
            </span>
          </Link>,
      },
      // {
      //   title: `${this.props.t('CustomerList.Delete')}`,
      //   dataIndex: '',
      //   align: 'center',
      //   render: (text: any, record: any, index: any) =>
      //     <span onClick={(event) => this.DeleteCustomerShow(record)}>
      //       <Tooltip placement="left" title={this.props.t('CustomerList.Delete')}>
      //         <DeleteOutlined />
      //       </Tooltip>
      //     </span>
      // },
    ];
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
  getExcelData = async (data: any, sheetName: any) => {

    if (sheetName !== "Customer") {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('CustomerList_Stickymsg.Please_Enter_Valid_Excel')}`);
      this.setState({ textDisable: true })
      setTimeout(() => {
        this.componentDidMount()
      }, 3000)
      return false;
    }
    if (data.length === 0) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('CustomerList_Stickymsg.Please_Enter_Valid_Excel')}`);
      this.setState({ textDisable: true })
      setTimeout(() => {
        this.componentDidMount()
      }, 3000)
      return false;
    }
    var index = 0;
    for (const element of data) {
      index = index + 1;
      if (element.AccountCode === undefined) {
        this.stickyText(true, 'warning', 'Warning', `${this.props.t('CustomerList_Stickymsg.Please_Enter_Account_Code_at_row_no')}` + index);
        this.setState({ textDisable: true })
        setTimeout(() => {
          this.componentDidMount()
        }, 3000)
        return false;
      }
      if (element.TenantCode === undefined) {
        this.stickyText(true, 'warning', 'Warning', `${this.props.t('CustomerList_Stickymsg.Please_Enter_Tenant_Code_at_row_no')}` + index);
        this.setState({ textDisable: true })
        setTimeout(() => {
          this.componentDidMount()
        }, 3000)
        return false;
      }
      if (element.CustomerName === undefined) {
        this.stickyText(true, 'warning', 'Warning', `${this.props.t('CustomerList_Stickymsg.Please_Enter_Customer_Name_at_row_no')}` + index);
        this.setState({ textDisable: true })
        setTimeout(() => {
          this.componentDidMount()
        }, 3000)
        return false;
      }
      else {
        if (element.CustomerName.length > 255) {
          this.stickyText(true, 'warning', 'Warning', `${this.props.t('CustomerList_Stickymsg.Customer_Name_length_at_row_no')}` + index);
          this.setState({ textDisable: true })
          setTimeout(() => {
            this.componentDidMount()
          }, 3000)
          return false;
        }
      }
      if (element.CustomerCode === undefined) {
        this.stickyText(true, 'warning', 'Warning', `${this.props.t('CustomerList_Stickymsg.Please_Enter_Customer_Code_at_row_no')}` + index);
        setTimeout(() => {
          this.setState({ textDisable: true })
          this.componentDidMount()
        }, 3000)
        return false;
      }
      if (element.CustomerCode.length <= 2 || element.CustomerCode.length >= 17) {
        this.stickyText(true, 'warning', 'Warning', `${this.props.t('CustomerList_Stickymsg.Customer_Code_length_2_char_at_row_no')}` + index);
        this.setState({ textDisable: true })
        setTimeout(() => {
          this.componentDidMount()
        }, 3000)
        return false;
      }
    }

    // encryption
    var encryptedText = AesEncryption.encrypt(data);


    let ImportCustomerDataEntityObject: ImportCustomerDataEntityObject = {
      DataJson: encryptedText,
      UpdatedBy: this.UserInfo.UserID,
      LoginAccountId: this.UserInfo.AccountID,
      LoginUserId: this.UserInfo.UserID,
      LoginTanentId: this.UserInfo.TenantID
    }
    const res: any = await this.CustomerListServiceObj.ImportCustomerService(ImportCustomerDataEntityObject);
    var ExcelRes = JSON.parse(res.data.result);
    if (res.status === 200) {
      if (ExcelRes === 1) {
        this.stickyText(true, 'success', 'Success', `${this.props.t('CustomerList_Stickymsg.Successfully_Imported')}`);
        this.setState({ textDisable: true })
        setTimeout(() => {
          this.componentDidMount()
        }, 2000)
      }
      else if (ExcelRes=== 0) {
        this.stickyText(true, 'error', 'Error', "Customer data already exists");
        setTimeout(() => {
          this.setState({ textDisable: true })
          this.componentDidMount()
        }, 3000)
      }
      else {
        if (ExcelRes[0].AccountCodeFail !== null && ExcelRes[0].AccountCodeFail !== "") {
          this.stickyText(true, 'error', 'Error', ExcelRes[0].AccountCodeFail);
        }
        else if (ExcelRes[0].TenantCodeFail !== null && ExcelRes[0].TenantCodeFail !== "") {
          this.stickyText(true, 'error', 'Error', ExcelRes[0].TenantCodeFail);
        }
        else if (ExcelRes[0].CustomerNameFail !== null && ExcelRes[0].CustomerNameFail !== "") {
          this.stickyText(true, 'error', 'Error', ExcelRes[0].CustomerNameFail);
        }
        else if (ExcelRes[0].CustomerCodeFail !== null || ExcelRes[0].CustomerCodeFail !== "") {
          this.stickyText(true, 'error', 'Error', ExcelRes[0].CustomerCodeFail);
        }
        else {
          this.stickyText(true, 'error', 'Error', "Error while Import");
        }
      }
    }
  }

  export = async () => {

    let CustomerListEntityObject: CustomerListEntityObject =
    {
      AccountID: this.UserInfo.AccountID,
      UserTypeID: this.UserInfo.UserTypeID,
      TenantID: this.state.TenantID,// this.UserInfo.TenantID,
      UserID: this.UserInfo.UserID,
      SearchText: this.state.searchText,
      LoginAccountId: this.UserInfo.AccountID,
      LoginUserId: this.UserInfo.UserID,
      LoginTanentId: this.UserInfo.TenantID
    };
    const res: any = await CustomerListStoreCreation.getCustomerListExportStore(CustomerListEntityObject);
    if (res.length) {
      const workSheet = XLSX.utils.json_to_sheet(res);
      const workBook = XLSX.utils.book_new()
      var len = Object.keys(res[0]).length + 65;
      for (let i = 65; i < len; i++) {
        workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
      }
      workSheet['!cols'] = [{ width: 30 }, { width: 35 }, { width: 35 }, { width: 35 }, { width: 15 }];
      XLSX.utils.book_append_sheet(workBook, workSheet, "CustomerList")
      XLSX.write(workBook, { bookType: "xlsx", type: "binary" })
      XLSX.writeFile(workBook, "CustomerListExcel.xlsx")
    }
    else {
      this.stickyText(true, 'error', 'Error', `${this.props.t('CustomerList_Stickymsg.No_Data')}`)
      this.componentDidMount();
    }
  }
  GetListBySearch() {
    this.setState({ sticky_show: false });
    let CustomerListEntityObject: CustomerListEntityObject =
    {
      AccountID: this.UserInfo.AccountID,
      UserTypeID: this.UserInfo.UserTypeID,
      TenantID: this.state.TenantID,
      UserID: this.UserInfo.UserID,
      SearchText: this.state.searchText,
      LoginAccountId: this.UserInfo.AccountID,
      LoginUserId: this.UserInfo.UserID,
      LoginTanentId: this.UserInfo.TenantID
    };
    CustomerListStoreCreation.getCustomerListStore(CustomerListEntityObject);
  }
  public handleChange = (e: any) => {
    this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false })
  }
  async DeleteCustomerShow(record: any) {
    this.setState({
      CustomerID: record.CustomerID,
      DeleteConfirmationShow: true,
      DeleteMessage: `${this.props.t('CustomerList_Stickymsg.Are_you_sure_you_want_to_delete_customer')}`
    })
  }
  DeleteCustomerInfo = async (deleteconfirmation: boolean) => {
    this.setState({ DeleteConfirmationShow: false })
    if (deleteconfirmation) {
      let DeleteCustomerInfoEntityObject: DeleteCustomerInfoEntityObject = {
        CustomerID: this.state.CustomerID,
        LoginAccountId: this.UserInfo.AccountID,
        LoginUserId: this.UserInfo.UserID,
        LoginTanentId: this.UserInfo.TenantID

      }
      const res: any = await this.CustomerListServiceObj.DeleteCustomerInfoService(DeleteCustomerInfoEntityObject);
      if (res.status === 200) {
        var getData = JSON.parse(res.data?.result);
        if (getData === 1) {
          this.stickyText(true, 'success', 'Success', `${this.props.t('CustomerList_Stickymsg.Customer_Delete_Successfully')}`);
          setTimeout(() => {
            this.componentDidMount();
          }, 2000)
        }
        else if (getData === -1) {
          this.stickyText(true, 'error', 'Error', `${this.props.t('CustomerList_Stickymsg.Customer_Not_Deleted_this_customer')}`);
        }
        else {
          this.stickyText(true, 'error', 'Error', `${this.props.t('CustomerList_Stickymsg.Error_While_Uploading')}`);
        }
      }
    }
  }
  componentDidMount() {
    document.title = "FalconWMS - Customer List"
    this.setState({ sticky_show: false });
    let CustomerListEntityObject: any = {
      accountID_New: this.UserInfo.AccountID,
      userTypeID_New: this.UserInfo.UserTypeID,
      tenantID_New: this.UserInfo.TenantID,
      userID_New: this.UserInfo.UserID,
      SearchText: this.state.searchText,
      nofRecordsPerPage: 1,
      pageIndex: 0,
    };
    CustomerListStoreCreation.getCustomerListStore(CustomerListEntityObject);
  }
  public render() {
    const { t } = this.props;
    const { CustomerList } = CustomerListStoreCreation;
    return (
      <div>
        <Content>
          <div className="site-layout-background layout_height" >
            <>
              {
                this.state.DeleteConfirmationShow ?
                  <DeleteConfirmationComponent
                    display={this.state.DeleteConfirmationShow}
                    DeleteMessageTitle={this.state.DeleteMessageTitle}
                    DeleteMessage={this.state.DeleteMessage}
                    sendData={this.DeleteCustomerInfo}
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
                    <input type="text" required
                      name="searchText"
                      onChange={this.handleChange}
                      value={this.state.searchText}
                      autoComplete="off"
                    />
                    <label>{t('CustomerList.Customer')}</label>
                  </div>
                </Col>
                <Col className="gutter-row button-alignment" span={18}>
                  <Button onClick={() => this.GetListBySearch()}>{t('CustomerList.Search')} <SearchOutlined /></Button>
                  <Button onClick={() => this.export()} >{t('CustomerList.Export')} <FileExcelOutlined /></Button>
                  <NavLink className="nav-link IsButtonRequired" exact to='/MasterData/NewCustomer'>
                    <Button>{t('CustomerList.Add')}<PlusOutlined /></Button>
                  </NavLink>
                </Col>
              </Row>
              <Row gutter={16}>
                <Col className="gutter-row button-alignment IsButtonRequired" span={24}>
                  <ImportExcel textDisable={this.state.textDisable} sendData={this.getExcelData} btnText={t('CustomerList.Import')} />
                  <CustomerExcelSampleTemplate text={t('CustomerList.Sample_Template')} />
                </Col>
              </Row>
              <Row>
                <Col span={24}>
                  <Table
                    rowKey="UniqueID"
                    className="table-striped-rows"
                    columns={this.columns}
                    dataSource={CustomerList}
                    pagination={{
                      pageSizeOptions: pageSizeOptions,
                      showSizeChanger: true,
                      defaultPageSize: 25,
                      hideOnSinglePage: CustomerList !== undefined ? CustomerList.length <= 25 ? true : false : true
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
export default withTranslation()(CustomerList)
import { observer } from 'mobx-react';
import { Row, Col, Button, Layout, Table, Card, Modal } from 'antd'
import { SearchOutlined, PlusOutlined, CloseOutlined, ClearOutlined, FileExcelOutlined, SaveOutlined } from '@ant-design/icons';
import { IDetailsProps } from "./EmployeeListUtils";
import { EmployeeListStoreCreation } from './EmployeeListStore.store'
import React, { MouseEventHandler } from 'react';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import { Service } from '../../../common/axiosSetup';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import StickyText from '../../../common/StickyText/StickyText';
import { Excel, pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import XLSX from "xlsx-color";
import { EmployeeListService } from "./EmployeeListService.service";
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
class EmployeeList extends React.Component<any, IDetailsProps, IState> {
    columns: any = [];
    DropdownServiceobj: CommonAutoCompleteServices;
    Service: Service;
    EmployeeListServiceObj: EmployeeListService;
    UserInfo: UserInfoEntity;
    handleOk: () => void;
    handleCancel: MouseEventHandler<HTMLElement> | undefined;
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        this.DropdownServiceobj = new CommonAutoCompleteServices();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.EmployeeListServiceObj = new EmployeeListService();
        this.state = {
            EmployeeID: 0,
            EmpDropdownData: [],
            KitDropdownData: [],
            AccountID: 0,
            EmployeeName: '',
            visible: false,
            Employee: "",
            EmployeeCode: "",
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
        }

        this.columns = [
            { key: "1", title: `${this.props.t('EmployeeList.S_No')}`, dataIndex: 'Sno', render: (text: any, record: any, index: any) => index + 1 },
            { title: `${this.props.t('EmployeeList.Account')}`, dataIndex: 'AccountCode' },
            { title: `${this.props.t('EmployeeList.Employee')}`, dataIndex: 'EmployeeName' },
            { title: `${this.props.t('EmployeeList.Employee_Code')}`, dataIndex: 'EmployeeCode' }
        ];
        this.handleOk = () => {
            setTimeout(() => {
                this.setState({
                    Employee: "",
                    EmployeeCode: "",
                    visible: false,
                    sticky_show: false
                });
            }, 3000);
        };
        this.handleCancel = () => {
            // 
            this.setState({
                Employee: "",
                EmployeeCode: "",
                visible: false,
                sticky_show: false
            });
        };
    }
    clearpop = () => {
        this.setState({
            Employee: "",
            EmployeeCode: "",
            visible: true,
            sticky_show: false
        })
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
    EmployeeListComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ EmployeeID: 0, EmployeeName: '' });
        }
        let EmployeeListDropdownEntityObject: any = {
            prefix: prefix
        }
        const res: any = await this.DropdownServiceobj.getEmployeeListDropdownService(EmployeeListDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            if (getData.length === 0) {
                this.stickyText(true, 'error', 'Error', `${this.props.t('KitPlannerList_StickyMsg.No_Data_found')}`);
                return false;
            }
            else {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].EmployeeID, value: getData[i].Employee })
                }
            }
        }
        this.setState({ EmpDropdownData: tempData, sticky_show: false });
    }
    onSelectEmployeeList = (data: IKeyValueData[]) => {
        this.setState({ EmployeeID: data[0].key, Employee: data[0].value })
    }
    showModal = (record: any) => {
        if (record.ClearanceCompanyID) {
            this.setState({
                ...record,
                visible: true,
                sticky_show: false
            })
        } else {
            this.setState({
                EmployeeName: '',
                EmployeeCode: '',
                visible: true,
                sticky_show: false
            })
        }
    };
    getListBySearch = async () => {
        // if (this.state.EmployeeID === null || this.state.EmployeeID === undefined || this.state.EmployeeID === 0) {
        //     this.stickyText(true, "error", "Error", `${this.props.t('EmployeeCode_StickyMsg.Please_Select_Employee')}`);
        //     return false;
        // }
        let EmployeeListEntityObject: any = {
            isExcel: 0,
            empID: this.state.EmployeeID,
            rownumber: 1,
            nofRecordsPerPage: 1000
        };
        var res = await EmployeeListStoreCreation.getEmployeeListStore(EmployeeListEntityObject);

        if (res === 0) {
            this.stickyText(true, 'error', 'Error', `${this.props.t('KitPlannerList_StickyMsg.No_Data_found')}`);
            return false;
        }
    }
    export = async () => {

        let EmployeeListEntityObject: any = {
            isExcel: 0,
            empID: this.state.EmployeeID,
            rownumber: 1,
            nofRecordsPerPage: 1000
        };
        var res: any = await EmployeeListStoreCreation.getEmployeeListStore(EmployeeListEntityObject);
        const temp = []
        for (let i = 0; i < res.length; i++) {
            temp.push({
                "Account Code": res[i].AccountCode,
                "Employee Code": res[i].EmployeeCode,
                "Employee Name": res[i].EmployeeName
            })
        }
        if (res.length) {
            const workSheet = XLSX.utils.json_to_sheet(temp);
            const workBook = XLSX.utils.book_new()
            var len = Object.keys(temp[0]).length + 65;
            for (let j = 65; j < len; j++) {
                workSheet[`${String.fromCharCode(j)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            }
            workSheet['!cols'] = [{ width: 20 }, { width: 20 }, { width: 20 }];
            XLSX.utils.book_append_sheet(workBook, workSheet, "columns")
            //Buffer
            //   1---   let buf=XLSX.write(workBook,{bookType:"xlsx",type:"buffer"})
            //Binary string
            XLSX.write(workBook, { bookType: "xlsx", type: "binary" })
            //Download
            XLSX.writeFile(workBook, "EmployeeList.xlsx")
        }
        else {
            this.stickyText(true, 'error', 'Error', this.props.t('GRNPending_StickyMsg.No_data_to_export'))
            this.componentDidMount();
        }
    }
    InsertClearanceCompany = async () => {
        if (this.state.EmployeeName === undefined || this.state.EmployeeName === null || this.state.EmployeeName === "") {
            this.stickyText(true, 'warning', 'Warning', this.props.t('EmployeeCode_StickyMsg.Please_Enter_Employee'));
            return false;
        }
        if (this.state.EmployeeCode === undefined || this.state.EmployeeCode === null || this.state.EmployeeCode === '') {
            this.stickyText(true, 'warning', 'Warning', this.props.t('EmployeeCode_StickyMsg.Please_Enter_Employee_code'));
            return false;
        }
        let SaveCustomerInputModelEntityObject: any = {
            supplierName: this.state.EmployeeName,
            supplierCode: this.state.EmployeeCode,
            supplierID: 0
        };
        const res: any = await this.EmployeeListServiceObj.UpsertEmployeeService(SaveCustomerInputModelEntityObject);
        if (res.status === 200) {
            var getData = [];
            getData = JSON.parse(res.data.result);
            var ID = Number(getData);
            if (ID === 1) {
                this.stickyText(true, "success", "Success", `${this.props.t('EmployeeCode_StickyMsg.Employee_Details_Updated_Succesfully')}`);
                this.setState({ visible: false });
                setTimeout(() => {
                    this.componentDidMount();
                },2000)
            }
            else if (ID === 2) {
                this.stickyText(true, "error", "Error", `${this.props.t('EmployeeCode_StickyMsg.Employee_Name_already_exist')}`);
                // this.componentDidMount();
                // return false;
            }
            else if (ID === 3) {
                this.stickyText(true, "error", "Error", `${this.props.t('EmployeeCode_StickyMsg.Employee_Code_already_exist')}`);
                // this.componentDidMount();
                // return false;
            }
            else {
                this.stickyText(true, "error", "Error", `${this.props.t('EmployeeCode_StickyMsg.Internal_server_error')}`);
            }
            //this.componentDidMount();
        }
    }
    componentDidMount = async () => {
        document.title = "FalconWMS - Employee List";
        let EmployeeListEntityObject: any = {
            isExcel: 0,
            empID: this.state.EmployeeID,
            rownumber: 1,
            nofRecordsPerPage: 1000
        };
        await EmployeeListStoreCreation.getEmployeeListStore(EmployeeListEntityObject);
    }
    public handleChange = (e: any) => {
        var input = e.target.value.replace(/  +/g, ' ');
        if (input === ' ') {
            input = '';
        }
        this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
    }
    public render() {
        const { t } = this.props;
        const { EmployeeList } = EmployeeListStoreCreation;
        return (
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
                    <Card>
                        <Row gutter={16}>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <Autocomplete
                                        options={this.state.EmpDropdownData}
                                        onValueSelect={this.onSelectEmployeeList}
                                        AutocompleteOnChange={this.EmployeeListComplete}
                                        defaultValue={this.state.Employee}
                                        key={this.state.Employee}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        label={t('EmployeeList.Employee')}
                                    />
                                    <SearchOutlined className="Icon_Align" />
                                    {/* <span className="required-label"></span> */}
                                </div>
                            </Col>
                            <Col className="gutter-row button-alignment" span={18}>
                                <Button onClick={this.getListBySearch}>{t('EmployeeList.Search')} <SearchOutlined /></Button>
                                <Button onClick={() => this.export()}>{t('EmployeeList.Export')} <FileExcelOutlined /></Button>
                                <Button onClick={() => this.showModal(0)}>{t('EmployeeList.Add')}<PlusOutlined /></Button>
                            </Col>
                        </Row>
                        <Row>
                            <Col span={24}>
                                <Table
                                    className="table-striped-rows"
                                    rowKey="UniqueID"
                                    columns={this.columns}
                                    dataSource={EmployeeList}
                                    pagination={{
                                        pageSizeOptions: pageSizeOptions,
                                        showSizeChanger: true,
                                        defaultPageSize: 25,
                                        hideOnSinglePage: EmployeeList !== undefined ? EmployeeList.length <= 25 ? true : false : true
                                    }}
                                />
                            </Col>
                        </Row>
                    </Card>
                </div>
                <Modal
                    visible={this.state.visible}
                    title={this.props.t('EmployeeList.Employee_Details')}
                    onOk={this.handleOk}
                    onCancel={this.handleCancel}
                    footer={[
                        <Button key="Close" onClick={this.handleCancel}>
                            {this.props.t('CreateClearanceCompany.Close')}<CloseOutlined />
                        </Button>,
                        <Button key="Clear" onClick={this.clearpop}>
                            {this.props.t('CreateClearanceCompany.Clear')} <ClearOutlined />
                        </Button>,
                        <Button onClick={() => this.InsertClearanceCompany()}>
                            {this.props.t('CreateClearanceCompany.Save')} <SaveOutlined />
                        </Button>
                    ]}
                >
                    <Row gutter={24}>
                        <Col className="gutter-row" span={24} >
                            <div className="divFlex">
                                <input type="text" required autoComplete="off"
                                    name="EmployeeName"
                                    onChange={this.handleChange}
                                    value={this.state.EmployeeName}
                                />
                                <label>{this.props.t('EmployeeList.Employee')}</label>
                                <span className="required-label"></span>
                            </div>
                        </Col>
                        <Col className="gutter-row" span={24} >
                            <div className="divFlex">
                                <input type="text" required autoComplete="off"
                                    name="EmployeeCode"
                                    onChange={this.handleChange}
                                    value={this.state.EmployeeCode}
                                />
                                <label>{this.props.t('EmployeeList.Employee_Code')}</label>
                                <span className="required-label"></span>
                            </div>
                        </Col>
                    </Row>
                </Modal>
            </Content>
        )
    }
}
export default withTranslation()(EmployeeList)
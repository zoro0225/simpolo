import { MouseEventHandler } from 'react'
import { Table, Row, Col, Button, Tooltip, Modal, Input } from 'antd';
import { EditOutlined, PlusOutlined, ClearOutlined, CloseOutlined, SaveOutlined, SearchOutlined } from '@ant-design/icons';
import { observer } from 'mobx-react';
import React from 'react';
import { NewWarehouseService } from './NewWarehouseService.service';
import { Service } from '../../../common/axiosSetup';
import StickyText from '../../../common/StickyText/StickyText';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { IQRComponent, IKeyValueData } from './QRComponentUtils'
import { UserInfoEntity } from '../../General/Login/LoginUtils'
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
// import { TenantRegistrationService } from '../TenantRegistration/TenantRegistrationService.service';
import { NewWarehouseStoreCreation } from './NewWarehouseStore.store';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
const { TextArea } = Input;
function onChange(pagination: any, filters: any, sorter: any, extra: any) {
    //console.log('params', pagination, filters, sorter, extra);
}


@observer
class QRComponent extends React.Component<any, IQRComponent> {
    Service: Service;
    DropdownServiceobj: CommonAutoCompleteServices;
    WarehouseServiceObj: NewWarehouseService;
    //TenantRegistrationServiceObj: TenantRegistrationService;
    QR_Creation_Columns: any = [];
    RackTypeDropdownEntityObject: any = [];
    columns: any = [];
    UserInfo: UserInfoEntity;
    BarCodeDropdownEntityObject: any = [];
    LabelDropdownEntityObject: any = [];
    PrintDensityDropdownEntityObject: any = [];
    SaveUpdateQRCodeDataEntityObject: any = [];
    QRCodeListEntityObject: any = [];
    handleOk: () => void;
    handleCancel: MouseEventHandler<HTMLElement> | undefined;
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        this.DropdownServiceobj = new CommonAutoCompleteServices();
        this.WarehouseServiceObj = new NewWarehouseService();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
       // this.TenantRegistrationServiceObj = new TenantRegistrationService();
        this.state = {

            visibleQR: false,
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            LocationZoneID: 0,
            LabelType: '',
            DensityID: 0,
            DensityValue: '',
            PrintDesc: "",
            BarcodeTypeID: 0,
            BarcodeType: '',
            LabelTypeID: 0,
            LabelType1: '',
            Width: 0,
            Length: 0,
            ZPLScript: '',
            BarCodeDropdownData: [],
            LBDropdownData: [],
            PrintDensityDropdownData: [],
            TenantBarcodeTypeID: 0
            // WarehouseID: Number(this.props.match.params.WID),
        }
        this.RackTypeDropdownEntityObject =
        {

        }

        this.QR_Creation_Columns = [
            { title: `${this.props.t('TenantRegistration.Print_Desc')}`, dataIndex: "printdesc" },
            { title: `${this.props.t('TenantRegistration.Length_mm')}`, dataIndex: "length", align: 'right' },
            { title: `${this.props.t('TenantRegistration.Width_mm')}`, dataIndex: "width", align: 'right' },
            { title: `${this.props.t('TenantRegistration.BarCode_Type')}`, dataIndex: "barcodetype" },
            { title: `${this.props.t('TenantRegistration.Label_Type')}`, dataIndex: "labeltype" },
            { title: `${this.props.t('TenantRegistration.Print_Density')}`, dataIndex: "densityvalue" },
            {
                title: `${this.props.t('TenantRegistration.Edit')}`,
                dataIndex: "",
                textAlign: "center",
                render: (text: any, record: any, index: any) => (
                    <span onClick={(event) => this.OpenQRCodeModal(record)}>
                        <Tooltip placement="left" title={this.props.t('TenantRegistration.Edit')}>
                            <EditOutlined />
                        </Tooltip>
                    </span>
                ),
            },

        ];
        this.handleOk = () => {
            this.setState({
                BarcodeType: "",
                BarcodeTypeID: 0,
                Length: 0,
                Width: 0,
                LabelTypeID: 0,
                LabelType1: "",
                ZPLScript: "",
                DensityValue: "",
                PrintDesc: '',
                DensityID: 0,
                visibleQR: false,
                sticky_show: false
            })
        }
        this.handleCancel = () => {
            this.setState({
                BarcodeType: "",
                BarcodeTypeID: 0,
                Length: 0,
                Width: 0,
                LabelTypeID: 0,
                LabelType1: "",
                ZPLScript: "",
                DensityValue: "",
                PrintDesc: '',
                DensityID: 0,
                visibleQR: false,
                sticky_show: false
            })
        }


    }
    Clear_popup1 = () => {

        this.setState({
            BarcodeType: "",
            BarcodeTypeID: 0,
            Length: 0,
            Width: 0,
            LabelTypeID: 0,
            LabelType1: "",
            ZPLScript: "",
            DensityValue: "",
            PrintDesc: '',
            DensityID: 0,
            visibleQR: true,
            sticky_show: false,
        });
    };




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

    async componentDidMount() {
        this.QRCodeListEntityObject = {
            "WarehouseID": this.props.WarehouseID,
            "flag": 0
        }
        NewWarehouseStoreCreation.getQRCodeStore(this.QRCodeListEntityObject);
    }
    claerDropdownsData = () => {
        this.setState({
            BarCodeDropdownData: [],
            LBDropdownData: [],
            PrintDensityDropdownData: [],
            sticky_show: false
        });
    }
    BarCodeAutoComplete = async (prefix: string) => {

        if (prefix === "") {
            this.setState({
                BarcodeTypeID: 0,
                BarcodeType: ""
            });
        }
        this.claerDropdownsData();
        this.BarCodeDropdownEntityObject = {
            "ActionType": 1
        };
        const res: any = await this.DropdownServiceobj.getBarCodeLabelDropdownService(
            this.BarCodeDropdownEntityObject
        );
        var getData = JSON.parse(res.data.entityObject.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({
                    key: getData[i].BarcodeTypeID,
                    value: getData[i].BarcodeType,
                });
            }
        }
        this.setState({ BarCodeDropdownData: tempData });
    };
    onSelectBarCode = (data: IKeyValueData[]) => {
        this.setState({ BarcodeTypeID: data[0].key, BarcodeType: data[0].value });
        this.claerDropdownsData();
    };
    LBAutoComplete = async (prefix: string) => {

        if (prefix === "") {
            this.setState({
                LabelTypeID: 0,
                LabelType1: ""
            });
        }
        this.claerDropdownsData();
        this.LabelDropdownEntityObject = {
            "ActionType": 5
        };
        const res: any = await this.DropdownServiceobj.getBarCodeLabelDropdownService(
            this.LabelDropdownEntityObject
        );
        var getData = JSON.parse(res.data.entityObject.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({
                    key: getData[i].LabelType,
                    value: getData[i].Labelvalue,
                });
            }
        }
        this.setState({ LBDropdownData: tempData });
    };
    onSelectLabel = (data: IKeyValueData[]) => {
        this.setState({ LabelTypeID: data[0].key, LabelType1: data[0].value });
        this.claerDropdownsData();
    };
    PrintDensityAutoComplete = async (prefix: string) => {
        if (prefix === "") {

            this.setState({
                DensityID: 0,
                DensityValue: ""
            });
        }
        this.claerDropdownsData();
        this.PrintDensityDropdownEntityObject = {
            "ActionType": 3
        };
        const res: any = await this.DropdownServiceobj.getBarCodeLabelDropdownService(
            this.PrintDensityDropdownEntityObject
        );
        var getData = JSON.parse(res.data.entityObject.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({
                    key: getData[i].DpiValue,
                    value: getData[i].DensityValue,
                });
            }
        }
        this.setState({ PrintDensityDropdownData: tempData });
    };
    onSelectPrintDensity = (data: IKeyValueData[]) => {
        this.setState({ DensityID: data[0].key, DensityValue: data[0].value });
        this.claerDropdownsData();
    };
    public handleChange = (e: any) => {
         
        var input = e.target.value.replace(/ +/g, ' ');
        if (input === ' ') {
            input = '';
        }
        if (e.target.name === "Z_LocationZoneCode") {
            const re = /^[A-Za-z0-9-._]+$/;
            if (input === "" || (re.test(input))) {
                this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
            }
        }
        else if (e.target.name === "Z_LocationZoneCode") {
            const re = /^[A-Za-z0-9]+$/;
            if (input === "" || re.test(input)) {
                this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
            }
        }
        else if (e.target.name === "Length" || e.target.name === "Width") {
            const re = /^[+0-9]*$/;
            if (input === "" || re.test(input)) {
                this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
            }
        }
        else {
            this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
        }
    }
    OpenQRCodeModal = (record: any) => {
        ;
        if (record.barcodetype) {
            this.setState({
                // QR_TenantValue: record.TenantName,
                // QR_TenantID:record.TenantID,
                BarcodeType: record.barcodetype,
                BarcodeTypeID: record.barcodetypeid,
                Length: record.length,
                Width: record.width,
                LabelTypeID: record.LabelTypeID,
                LabelType1: record.labeltype,
                DensityID: record.dpi,
                DensityValue: record.densityvalue,
                PrintDesc: record.printdesc,
                TenantBarcodeTypeID: record.tenantbarcodetypeid,
                ZPLScript: record.zplscript,
                visibleQR: true,
                sticky_show: false,
            });
        }
        else {
            this.setState({
                BarcodeType: "",
                BarcodeTypeID: 0,
                Length: 0,
                Width: 0,
                LabelTypeID: 0,
                LabelType1: "",
                ZPLScript: "",
                DensityValue: "",
                PrintDesc: '',
                DensityID: 0,
                visibleQR: true,
                sticky_show: false,
            });
        }
    };
    async SaveUpdateQRCodeData() {
         
        if (this.state.PrintDesc === undefined || this.state.PrintDesc === null || this.state.PrintDesc === "") {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Enter_Print_Description')}`);
            return false;
        }

        if (this.state.Length === undefined || this.state.Length === null || this.state.Length === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Enter_Length')}`);
            return false;
        }
        if (this.state.Width === undefined || this.state.Width === null || this.state.Width === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Enter_Width')}`);
            return false;
        }
        if (this.state.BarcodeTypeID === undefined || this.state.BarcodeTypeID === null || this.state.BarcodeTypeID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Select_Barcode_Type')}`);
            return false;
        }
        if (this.state.LabelType1 === undefined || this.state.LabelType1 === null || this.state.LabelType1 === "") {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Select_Label_Type')}`);
            return false;
        }
        if (this.state.DensityID === undefined || this.state.DensityID === null || this.state.DensityID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Select_Density')}`);
            return false;
        }
        if (this.state.ZPLScript === undefined || this.state.ZPLScript === null || this.state.ZPLScript === "") {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Enter_ZPL_Script')}`);
            return false;
        }
        this.SaveUpdateQRCodeDataEntityObject = {
            "TenantID": 0,
            "BarcodeTypeID": this.state.BarcodeTypeID,
            "Length": this.state.Length,
            "Width": this.state.Width,
            "LableType": this.state.LabelType1,
            "DPI": this.state.DensityID,
            "ZPLScript": this.state.ZPLScript.trim(),
            "CreatedBy": this.UserInfo.UserID,
            "ActionType": 0,
            "TenantBarcodeTypeID": this.state.TenantBarcodeTypeID,
            "PrintDesc": this.state.PrintDesc.trim(),
            "WarehouseID": this.props.WarehouseID,
            //////////////////
        };
        const res: any = await (this.SaveUpdateQRCodeDataEntityObject);
        ;
        this.setState({ visibleQR: false });
        var getData = JSON.parse(res.data.entityObject.result);
        var ID = Number(getData[0].N);

        if (res.status === 200) {

            if (ID === 1) {
                this.setState({ visibleQR: false });
                this.stickyText(true, 'success', 'Success', `${this.props.t('TenantRegistration_StickyMsg.QR_Code_Added_Successfully')}`);
                this.componentDidMount();
            }
            if (ID === 2) {
                this.setState({ visibleQR: false });
                this.stickyText(true, 'success', 'Success', `${this.props.t('TenantRegistration_StickyMsg.QR_Code_Update_Successfully')}`);
                this.componentDidMount();
            }
            window.location.reload();
        }
    }
    public render() {
        const { t } = this.props;
        const { visibleQR } = this.state;
        const { QR_Code_Data } = NewWarehouseStoreCreation;
        return (
            <div>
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
                    <Col span={21}>
                        <h5>{t('Warehouse_Creation.Generate_ZPL_Script')} <a target="blank" href="http://labelary.com/viewer.html">{t('TenantRegistration.Click_Here')} </a></h5>
                    </Col>
                    <Col span={3} className="gutter-row button-alignment">
                        <Button onClick={this.OpenQRCodeModal}>{t('Warehouse_Creation.Add')} <PlusOutlined /></Button>
                    </Col>
                </Row>
                <Row gutter={16}>
                    <Col span={24}>
                        <Table
                            className="table-striped-rows"
                            rowKey="LocationZoneID"
                            columns={this.QR_Creation_Columns}
                            dataSource={QR_Code_Data}
                            onChange={onChange}
                            pagination={{
                                pageSizeOptions: pageSizeOptions,
                                showSizeChanger: true,
                                defaultPageSize: 25,
                                hideOnSinglePage: QR_Code_Data !== undefined ? QR_Code_Data.length <= 25 ? true : false : true
                            }}
                        />
                    </Col>
                </Row>
                <Modal
                    visible={visibleQR}
                    title={t('TenantRegistration.Add_QR_Code_Labels')}
                    // onOk={this.handleOk}
                    onCancel={this.handleCancel}
                    footer={[
                        <Button key="back" onClick={this.handleCancel}>
                            {t('TenantRegistration.Close')}<CloseOutlined />
                        </Button>,
                        <Button key="clear" onClick={this.Clear_popup1}>
                            {t('TenantRegistration.Clear')} <ClearOutlined />
                        </Button>,
                        <Button
                            key="save"
                            onClick={() => this.SaveUpdateQRCodeData()}
                        >
                            {t('TenantRegistration.Save')}<SaveOutlined />
                        </Button>,
                    ]}
                >
                    <Row gutter={16}>
                        <Col className="gutter-row" span={8}>
                            <div className="divFlex">
                                <input
                                    type="text"
                                    required
                                    autoComplete="off"
                                    name="PrintDesc"
                                    maxLength={40}
                                    value={this.state.PrintDesc}
                                    onChange={this.handleChange}
                                />
                                <label>{t('TenantRegistration.Print_Description')}</label>
                                <span className="required-label"></span>
                            </div>
                        </Col>

                        <Col className="gutter-row" span={8}>
                            <div className="divFlex">
                                <input
                                    type="text"
                                    required
                                    autoComplete="off"
                                    name="Length"
                                    maxLength={4}
                                    value={this.state.Length !== 0 ? this.state.Length : ''}
                                    onChange={this.handleChange}
                                />
                                <label>{t('TenantRegistration.Length_mm')}</label>
                                <span className="required-label"></span>
                            </div>
                        </Col>
                        <Col className="gutter-row" span={8}>
                            <div className="divFlex">
                                <input
                                    type="text"
                                    required
                                    autoComplete="off"
                                    name="Width"
                                    maxLength={4}
                                    value={this.state.Width !== 0 ? this.state.Width : ''}
                                    onChange={this.handleChange}
                                />
                                <label>{t('TenantRegistration.Width_mm')}</label>
                                <span className="required-label"></span>
                            </div>
                        </Col>
                    </Row>
                    <Row gutter={16}>
                        <Col className="gutter-row" span={8}>
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.BarCodeDropdownData}
                                    onValueSelect={this.onSelectBarCode}
                                    defaultValue={this.state.BarcodeType}
                                    AutocompleteOnChange={this.BarCodeAutoComplete}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.BarcodeType}
                                    label={t('TenantRegistration.BarCode_Type')}
                                />
                                <span className="required-label"></span>
                                <SearchOutlined className="Icon_Align" />

                            </div>
                        </Col>
                        <Col className="gutter-row" span={8}>
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.LBDropdownData}
                                    onValueSelect={this.onSelectLabel}
                                    defaultValue={this.state.LabelType1}
                                    AutocompleteOnChange={this.LBAutoComplete}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.LabelType1}
                                    label={t('TenantRegistration.Label_Type')}
                                />
                                <SearchOutlined className="Icon_Align" />
                                <span className="required-label"></span>
                            </div>
                        </Col>
                        <Col className="gutter-row" span={8}>
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.PrintDensityDropdownData}
                                    onValueSelect={this.onSelectPrintDensity}
                                    defaultValue={this.state.DensityValue}
                                    AutocompleteOnChange={this.PrintDensityAutoComplete}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.DensityValue}
                                    label={t('TenantRegistration.Print_Density')}
                                />
                                <SearchOutlined className="Icon_Align" />
                                <span className="required-label"></span>
                            </div>
                        </Col>

                    </Row>
                    <Row gutter={16}>
                        <Col className="gutter-row" span={24} >
                            <div className="divFlex">

                                <TextArea required style={{ height: 190 }}
                                    name="ZPLScript"
                                    value={this.state.ZPLScript}
                                    maxLength={15000}
                                    autoComplete="off"
                                    onChange={this.handleChange}
                                    rows={4}
                                    placeholder={t('TenantRegistration.ZPL_Script')}
                                />
                                <span className="required-label"></span>
                            </div>
                        </Col>
                    </Row>
                </Modal>
            </div>
        )
    }
}
export default withTranslation()(QRComponent)
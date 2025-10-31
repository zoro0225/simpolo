import { Row, Col, Layout, Button, Table, Select, Card } from 'antd'
import { FileExcelOutlined } from "@ant-design/icons";
import React from 'react';
import { Service } from '../../../common/axiosSetup';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import XLSX from "xlsx-color";
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { Excel, pageSizeOptions } from '../../../Auth/Api/Env';
import { observer } from 'mobx-react';
import { withTranslation } from 'react-i18next';
import { IDocListService } from './IDocListService.service';
import StickyText from '../../../common/StickyText/StickyText';
const { Content } = Layout;
const { Option } = Select
export interface IDocListEntityObject {
    IDockData: any,
    sticky_show: boolean,
    sticky_type: string,
    sticky_message: string,
    sticky_title: string
}
@observer
class IDocList extends React.Component<any, IDocListEntityObject> {
    columns: any = [];
    data: any = [];
    TenantListEntityObject: any = [];
    LoadMaterialsEntityObject: any = [];
    SkipLogServiceEntityObj: any = [];
    IDocListServiceobj: IDocListService;
    Service: Service;
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.IDocListServiceobj = new IDocListService();
        this.Service = new Service();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            IDockData: [],
            sticky_show: false,
            sticky_type: "",
            sticky_message: "",
            sticky_title: ""
        }
        this.columns = [
            { title: "HOURS", dataIndex: 'HOURS' },
            { title: "IDocXchange", dataIndex: 'IDocXchange' },
            { title: "FWMS-Temp", dataIndex: 'FWMS-Temp' },
            { title: "FWMS", dataIndex: 'FWMS' },
            // { title: `${this.props.t('IDocFailedList.RefNo')}`, dataIndex: 'RefNumber' }
        ];
    }
    export = async () => {
        let IDocListReportServiceEntityObj = {}
        const res: any = await this.IDocListServiceobj.getIDocListReportService(IDocListReportServiceEntityObj);
        var tempData: any = JSON.parse(res.data.result).Table
        if (tempData.length) {
            const workSheet = XLSX.utils.json_to_sheet(tempData);
            const workBook = XLSX.utils.book_new()
            var len = Object.keys(tempData[0]).length + 65;
            for (let i = 65; i < len; i++) {
                workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            }
            workSheet['!cols'] = [{ width: 15 }, { width: 15 }, { width: 13 }, { width: 8 }, { width: 8 }, { width: 8 }, { width: 8 }];
            XLSX.utils.book_append_sheet(workBook, workSheet, "columns")
            //Buffer
            //    let buf=XLSX.write(workBook,{bookType:"xlsx",type:"buffer"})
            //Binary string
            XLSX.write(workBook, { bookType: "xlsx", type: "binary" })
            //Download
            XLSX.writeFile(workBook, "IDocList.xlsx")
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SkipLog_StickyMsg.No_data_to_export'));
            this.componentDidMount();
        }
    }
    
    stickyText(show: boolean, type: string, title: string, message: string) {
        this.setState({
            sticky_show: show,
            sticky_type: type,
            sticky_message: message,
            sticky_title: title,
        })
        return false;
    }
    
    async componentDidMount() {
        document.title = "FalconWMS - IDoc List";
        const res: any = await this.IDocListServiceobj.getIDocListReportService("");
        var tempData: any = JSON.parse(res.data.result).Table
        this.setState({ IDockData: tempData })
    }
    getDataFromSticky(val: boolean) {
        this.setState({ sticky_show: val });
    }
    render() {
        const { IDockData } = this.state;
        return (
            <div>
                <Content>
                    <div className="site-layout-background layout_height" >
                        <>
                            {this.state.sticky_show ? (
                                <StickyText
                                    display={this.state.sticky_show}
                                    sticky_type={this.state.sticky_type}
                                    sticky_title={this.state.sticky_title}
                                    sticky_message={this.state.sticky_message}
                                    sendData={this.getDataFromSticky}
                                    key={this.state.sticky_title}
                                />
                            ) : (
                                <></>
                            )}
                        </>
                        <Card>
                            <Row gutter={16}>
                                <Col className="gutter-row" span={18}></Col>
                                <Col className="gutter-row button-alignment" span={6}>
                                    <Button onClick={() => this.export()}>Export<FileExcelOutlined /></Button>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col span={24}>
                                    <Table
                                        rowKey="UniqueID"
                                        columns={this.columns}
                                        className="Table_Scroll table-striped-rows"
                                        dataSource={IDockData}
                                        pagination={{
                                            pageSizeOptions: pageSizeOptions,
                                            showSizeChanger: true,
                                            defaultPageSize: 25,
                                            hideOnSinglePage: IDockData !== undefined ? IDockData.length <= 25 ? true : false : true
                                        }}
                                    />
                                </Col>
                            </Row>
                        </Card>
                    </div>
                </Content>
            </div>
        )
    }
}

export default withTranslation()(IDocList);
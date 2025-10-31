import { Row, Col, Layout, Button, Tooltip, Table, Card } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { Link, NavLink } from 'react-router-dom';
import { ICycleCountList } from './CycleCountListUtils';
import React from 'react';
import { CycleCountListStoreCreation } from './CycleCountListStore.store';
import { observer } from 'mobx-react';
import { CycleCountListService } from './CycleCountListService.service';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import StickyText from '../../../common/StickyText/StickyText';
import DeleteConfirmationComponent from '../../../common/DeleteConfirmationComponent/DeleteConfirmationComponent';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
const { Content } = Layout;


@observer
class CycleCountList extends React.Component<any, ICycleCountList>{
    columns: any = [];
    CycleCountListServiceobj: CycleCountListService;
    CycleCountListEntityObject: any = [];
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.CycleCountListServiceobj = new CycleCountListService();
        this.state = {
            searchText: '',
            sticky_show: false,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',
            DeleteConfirmationShow: false,
            DeleteMessage: "",
            DeleteMessageTitle: '',
            CCM_CNF_AccountCycleCount_ID: 0,
            CycleCountListdata: [],
            FilterData: [],
            searchInput: ""
        }
        this.columns = [
            { title: `${this.props.t('CycleCountList.S_No')}`, dataIndex: 'SNO',  render: (text: any, record: any, index: any) => (index + 1) },
            { title: `${this.props.t('CycleCountList.Warehouse_Code')}`, dataIndex: 'WHCode' },
            { title: `${this.props.t('CycleCountList.Cycle_Count_Type')}`, dataIndex: 'CycleCountName' },
            { title: `${this.props.t('CycleCountList.Cycle_Count_Name')}`, dataIndex: 'AccountCycleCountName' },
            { title: `${this.props.t('CycleCountList.User')}`, dataIndex: 'UserName' },
            { title: `${this.props.t('CycleCountList.Valid_Form')}`, dataIndex: 'ValidFrom' },
            { title: `${this.props.t('CycleCountList.Valid_To')}`, dataIndex: 'ValidThru' },
            { title: `${this.props.t('CycleCountList.Frequency')}`, dataIndex: 'FreequencyName' },
            { title: 'CCM_CNF_AccountCycleCount_ID', dataIndex: 'CCM_CNF_AccountCycleCount_ID', className: "display_none" },
            { title: `${this.props.t('CycleCountList.Active')}`, dataIndex: 'IsActive' },
            {
                title:`${this.props.t('CycleCountList.Edit')}`,
                dataIndex: '',
                textAlign: 'center',
                render: (text: any, record: any, index: any) =>
                    <Link to={`${`/Orders/HouseKeeping/CycleCountDetails`}/${record.CCM_CNF_AccountCycleCount_ID}`}>
                        <span><Tooltip placement="left" title={this.props.t('CycleCountList.Edit')}>
                            <EditOutlined />
                        </Tooltip>
                        </span>
                    </Link>,
            },
            {
                title:`${this.props.t('CycleCountList.Delete')}`,
                dataIndex: '',
                textAlign: 'center',
                render: (text: any, record: any, index: any) =>
                    <span onClick={(event) => this.DeleteCycleCountItemShow(record.CCM_CNF_AccountCycleCount_ID)}>
                        <Tooltip placement="left" title={this.props.t('CycleCountList.Delete')}>
                            <DeleteOutlined />
                        </Tooltip>
                    </span>
            },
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
    async DeleteCycleCountItemShow(CCM_CNF_AccountCycleCount_ID: any) {
         
        this.setState({
            CCM_CNF_AccountCycleCount_ID: CCM_CNF_AccountCycleCount_ID,
            DeleteConfirmationShow: true,
            DeleteMessage: this.props.t('CycleCountList_StickyMsg.Are_you_sure_you_want_to_delete')
        })
    }
    DeleteCycleCountItem = async (deleteconfirmation: boolean) => {
        this.setState({ DeleteConfirmationShow: false })
        if (deleteconfirmation) {
            let DeleteCycleCountItemEntityObject: any = {
                ccid: this.state.CCM_CNF_AccountCycleCount_ID,
                userID: this.UserInfo.UserID,
            }
            const res: any = await this.CycleCountListServiceobj.DeleteCycleCountItemService(DeleteCycleCountItemEntityObject);
            if (res.status === 200) {
                var getData = [];
                getData = JSON.parse(res.data.result);
                if (getData === 2) {
                    this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountList_StickyMsg.Cannot_delete_this_Cycle_Count_as_it_is_already_Initiated'));   
                    setTimeout(() => {
                        this.componentDidMount();
                    }, 2000)
                }
                else if (getData === 1) {
                    this.stickyText(true, 'success', 'Success', this.props.t('CycleCountList_StickyMsg.Successfully_Deleted'));
                    setTimeout(() => {
                        this.componentDidMount();
                    }, 2000)
                }
            }
        }
    }
    componentDidMount = async () => {
        document.title = "FalconWMS - Cycle Count List";
        this.setState({ CycleCountListdata: [], FilterData: [] })
        this.CycleCountListEntityObject = {
            "AccountID": this.UserInfo.AccountID,
            "UserID": this.UserInfo.UserID,
            "AccountCycleCountID": 0,
        }
        const data: any = await CycleCountListStoreCreation.getCycleCountListStore(this.CycleCountListEntityObject)
        this.setState({ CycleCountListdata: data, FilterData: data,sticky_show: false })
    }

    public handleChange = (e: any) => {
        let searchInput = e.target.value;
        let { CycleCountListdata } = this.state;
        let filteredData = CycleCountListdata.filter((value: any) => {
            return (
                (value?.AccountCycleCountName?.toLowerCase() ?? '').includes(searchInput?.toLowerCase()) ||
                (value?.CycleCountName?.toLowerCase() ?? '').includes(searchInput?.toLowerCase()) ||
                (value?.WHCode?.toString().toLowerCase() ?? '').includes(searchInput?.toLowerCase()) ||
                (value?.FreequencyName?.toLowerCase() ?? '').includes(searchInput?.toLowerCase()) ||
                (value?.UserName?.toLowerCase() ?? '').includes(searchInput?.toLowerCase()) ||
                (value?.ValidThru?.toString().toLowerCase() ?? '').includes(searchInput?.toLowerCase()) ||
                (value?.ValidFrom?.toString().toLowerCase() ?? '').includes(searchInput?.toLowerCase())
            );
        });
        this.setState({ ...this.state, [e.target.name]: e.target.value, FilterData: filteredData, sticky_show: false});
        this.forceUpdate()
    }

    public render() {
        const { FilterData } = this.state;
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
                                        sendData={this.DeleteCycleCountItem}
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
                                <Col className="gutter-row" span={12}>
                                </Col>
                                <Col className="gutter-row " span={6}>
                                    <div className="divFlex">
                                        <input type="text" required
                                            name="searchText"
                                            onChange={this.handleChange}
                                            value={this.state.searchText}
                                            autoComplete="off"
                                        />
                                        <label>{this.props.t('CycleCountList.Search')}</label>
                                    </div>
                                </Col>
                                <Col className="gutter-row button-alignment" span={6}>
                                    <NavLink className="nav-link " exact to='/Orders/HouseKeeping/CycleCountDetails/0'>
                                        <Button>{this.props.t('CycleCountList.Add')}<PlusOutlined /></Button>
                                    </NavLink>
                                </Col>
                            </Row>
                            <Row>
                                <Col span={24}>
                                    <Table
                                        rowKey="UniqueID1"
                                        className="table-striped-rows"
                                        columns={this.columns}
                                        dataSource={FilterData}
                                        //className="Table_Scroll"
                                        pagination={{
                                            pageSizeOptions: pageSizeOptions,
                                            showSizeChanger: true,
                                            defaultPageSize: 25,
                                            hideOnSinglePage: FilterData !== undefined ? FilterData.length <= 25 ? true : false : true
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

export default withTranslation()(CycleCountList);
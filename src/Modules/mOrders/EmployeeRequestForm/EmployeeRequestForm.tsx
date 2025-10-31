import { withTranslation } from 'react-i18next';
import { IPOList } from './EmployeeRequestFormUtils';
import HeaderComponent from './HeaderComponent';
import MaterialDetailsComponent from './MaterialDetailsComponent';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import QualityVerificationComponent from './QualityVerificationComponent';
import { EmployeeRequestFormStoreCreation } from './EmployeeRequestFormStore.store';
import React from 'react';
import { Layout, Row, Col, Button, Collapse } from 'antd';
import { Link, NavLink } from 'react-router-dom';
import { observer } from 'mobx-react';
import { RollbackOutlined } from '@ant-design/icons';
import { Service } from '../../../common/axiosSetup';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';;
const { Content } = Layout;
const { Panel } = Collapse;

@observer
class EmployeeRequestForm extends React.Component<any, IPOList>{
  columns: any = [];
  data: any = [];
  CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
  Service: Service;
  POList_Columns: any = [];
  UserInfo: UserInfoEntity;
  constructor(props: any) {
    super(props);
    this.Service = new Service();
    this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
    const { jwtToken } = LoginStoreCreation;
    this.UserInfo = JSON.parse(jwtToken);
    this.state = {
      
    }
  }


 
  
  
  async componentDidMount() {
    document.title = "FalconWMS - Employee Return List";
  }
  public render() {
    const {Materialdata} = EmployeeRequestFormStoreCreation
    return (
     
        <div>
          <Content>
            <div className="site-layout-background layout_height" >
              
              <Row gutter={16}>
              <Col span={21}>
                <h2>{Materialdata?.length ? Materialdata[0]?.RequestStatus : ""}</h2>
              </Col>
                <Col className="gutter-row button-alignment" span={3} >
                  <NavLink className="nav-link" exact to='/Orders/EmployeeReturnList'>
                    <Button><RollbackOutlined />{this.props.t('EmployeeRequestForm.Back_To_List')}</Button>
                  </NavLink>
                </Col>
              </Row>
                <Collapse className='Outboundtracking'  defaultActiveKey={["1"]}>
                  <Panel header={`${this.props.t('EmployeeRequestForm.Header')}`} key="1">
                    <HeaderComponent Location ={this.props}/>
                  </Panel>
                  <Panel header={`${this.props.t('EmployeeRequestForm.Material_Details')}`} key="2">
                    <MaterialDetailsComponent Location ={this.props}/>
                  </Panel>
                  <Panel header={`${this.props.t('EmployeeRequestForm.Quality_Verification')}`} key="3">
                    <QualityVerificationComponent Location ={this.props}/>
                  </Panel>
                </Collapse>
            </div>
          </Content>
        </div>
      
    )
  }
}

export default withTranslation()(EmployeeRequestForm);
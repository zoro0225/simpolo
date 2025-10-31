import { Button } from 'antd';
import Customerfile from './../../Assets/Documents/CustomerExcel.xlsx';
import { DownloadOutlined } from '@ant-design/icons';
export const  CustomerExcelSampleTemplate =(props) => {
    // 
    return (
        <>
            <Button><a href={Customerfile} download="CustomerExcel">{props.text} <DownloadOutlined /></a></Button>
        </>
    );
}